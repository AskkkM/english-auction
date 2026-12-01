'use strict';
/** ENGLISH AUCTION: single-process, authoritative multiplayer game server. */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { URL } = require('node:url');
const QRCode = require('./vendor/QRCode');
const QRErrorCorrectLevel = require('./vendor/QRCode/QRErrorCorrectLevel');
const { createDeck } = require('./questions');

const rooms = new Map();
const rateBuckets = new Map();
const PORT = Number(process.env.PORT || 3000);
const PUBLIC_ROOT = path.join(__dirname, 'public');
const MAX_PLAYERS = 50;
const CATEGORIES = ['Grammar', 'Vocabulary', 'Idioms', 'Reading', 'Mixed'];
const LEVELS = ['Easy', 'Medium', 'Hard'];
const ALLOWED_COUNTS = [10, 15, 20];
const ALLOWED_TIMES = [15, 20, 30];
const TOKEN = () => crypto.randomBytes(24).toString('base64url');
const ID = () => crypto.randomBytes(9).toString('hex');
const HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Cache-Control': 'no-store',
};
function send(res, status, value) {
  if (res.headersSent) return;
  res.writeHead(status, { ...HEADERS, 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(value));
}
function fail(status, message) { const e = new Error(message); e.status = status; throw e; }
function isRateLimited(ip, key, limit) {
  const now = Date.now();
  const bucketKey = ip + ':' + key;
  const prev = rateBuckets.get(bucketKey) || [];
  const fresh = prev.filter(t => t > now - 60000);
  fresh.push(now);
  rateBuckets.set(bucketKey, fresh);
  return fresh.length > limit;
}
function configFrom(input) {
  const config = {
    count: Number(input.count ?? 10),
    difficulty: String(input.difficulty ?? 'Medium'),
    answerTime: Number(input.answerTime ?? 20),
    category: String(input.category ?? 'Mixed'),
    startingBalance: 100,
  };
  if (!ALLOWED_COUNTS.includes(config.count) || !LEVELS.includes(config.difficulty) ||
      !ALLOWED_TIMES.includes(config.answerTime) || !CATEGORIES.includes(config.category)) {
    fail(400, 'Invalid game configuration.');
  }
  return config;
}
function getPin() {
  for (let i = 0; i < 500; i++) {
    const pin = String(crypto.randomInt(100000, 1000000));
    if (!rooms.has(pin)) return pin;
  }
  fail(503, 'No room PINs available right now.');
}
function createRoom(config) {
  const pin = getPin();
  const hostToken = TOKEN();
  const room = {
    pin, hostToken, config,
    createdAt: Date.now(), updatedAt: Date.now(),
    phase: 'lobby', questionIndex: -1,
    deck: createDeck(config.category, config.difficulty, config.count),
    players: new Map(), clients: new Set(),
    answerTimer: null, quickRevealTimer: null, currentAnswers: new Map(),
    deadline: null, reveal: null, finalAt: null,
  };
  rooms.set(pin, room);
  return room;
}
function getRoom(pin) {
  const room = rooms.get(String(pin ?? ''));
  if (!room) fail(404, 'Room not found. Check the six-digit PIN.');
  return room;
}
function authenticate(room, token) {
  if (typeof token !== 'string' || !token) fail(401, 'This session is not authorized.');
  if (token === room.hostToken) return { role: 'host' };
  for (const p of room.players.values()) {
    if (p.token === token) return { role: 'player', player: p };
  }
  fail(401, 'Session expired or you were removed from this room.');
}
function ranking(room) {
  return [...room.players.values()]
    .sort((a,b) => b.balance-a.balance || b.correct-a.correct || a.joinedAt-b.joinedAt)
    .map((p, index) => ({
      id: p.id, nickname: p.nickname, balance: p.balance, correct: p.correct,
      submitted: room.currentAnswers.has(p.id),
      online: p.connections > 0, position: index + 1, avatar: p.avatar,
    }));
}
const avatarList = ['🦊','🐼','🐯','🐸','🦄','🐨','🐙','🦋','🐧','🐻','🦁','🐝','🦉','🦖'];
function snapshot(room, viewer) {
  const current = room.deck[room.questionIndex] || null;
  const revealed = room.phase === 'reveal' || room.phase === 'finished';
  const players = ranking(room);
  const player = viewer.player;
  return {
    pin: room.pin, phase: room.phase, config: room.config,
    serverNow: Date.now(), deadline: room.deadline,
    questionNumber: Math.max(0, room.questionIndex + 1), totalQuestions: room.deck.length,
    question: current ? {
      category: current.category, level: current.level,
      prompt: current.prompt, choices: current.choices,
      ...(revealed ? { correctIndex: current.answer, explanation: current.explanation } : {}),
    } : null,
    players,
    playerCount: players.length,
    submittedCount: room.currentAnswers.size,
    viewer: {
      role: viewer.role, ...(player ? {
        id: player.id, nickname: player.nickname, avatar: player.avatar,
        balance: player.balance, correct: player.correct,
        submitted: room.currentAnswers.has(player.id),
        ownChoice: room.currentAnswers.get(player.id)?.choice ?? null,
        ownBet: room.currentAnswers.get(player.id)?.bet ?? null,
        lastResult: revealed ? player.lastResult : null,
      } : {}),
    },
    winnerIds: room.phase === 'finished' && players.length
      ? players.filter(p => p.balance === players[0].balance).map(p => p.id)
      : [],
  };
}
function push(client) {
  try {
    const view = client.role === 'host' ? { role: 'host' } :
      { role: 'player', player: client.room.players.get(client.playerId) };
    if (view.role === 'player' && !view.player) {
      client.res.write('event: kicked\ndata: {}\n\n'); client.res.end();
      client.room.clients.delete(client);
      return;
    }
    client.res.write('data: ' + JSON.stringify(snapshot(client.room, view)) + '\n\n');
  } catch {
    client.room.clients.delete(client);
    try { client.res.end(); } catch {}
  }
}
function broadcast(room) {
  room.updatedAt = Date.now();
  for (const client of room.clients) push(client);
}
function stopRoundTimers(room) {
  clearTimeout(room.answerTimer);
  clearTimeout(room.quickRevealTimer);
  room.answerTimer = null; room.quickRevealTimer = null;
}
function revealRound(room) {
  if (room.phase !== 'question') return;
  stopRoundTimers(room);
  const current = room.deck[room.questionIndex];
  let totalWagered = 0;
  for (const player of room.players.values()) {
    const submission = room.currentAnswers.get(player.id);
    const before = player.balance;
    const correct = submission ? submission.choice === current.answer : false;
    const bet = submission ? submission.bet : 0;
    totalWagered += bet;
    const change = submission ? (correct ? bet : -bet) : 0;
    player.balance = Math.max(0, before + change);
    if (correct) player.correct++;
    player.lastResult = {
      submitted: !!submission, choice: submission ? submission.choice : null,
      correct, bet, change, previousBalance: before, balance: player.balance,
    };
  }
  room.phase = 'reveal';
  room.deadline = null;
  room.reveal = { totalWagered, at: Date.now() };
  broadcast(room);
}
function startNextRound(room) {
  if (!['lobby','reveal'].includes(room.phase)) fail(409, 'The next question is not available yet.');
  if (room.phase === 'lobby' && room.players.size === 0) fail(409, 'At least one player must join before starting.');
  stopRoundTimers(room);
  room.questionIndex++;
  if (room.questionIndex >= room.deck.length) {
    room.phase = 'finished'; room.deadline = null; room.finalAt = Date.now();
    broadcast(room);
    return;
  }
  room.phase = 'question';
  room.deadline = Date.now() + room.config.answerTime * 1000;
  room.currentAnswers = new Map();
  room.reveal = null;
  for (const p of room.players.values()) p.lastResult = null;
  room.answerTimer = setTimeout(() => revealRound(room), room.config.answerTime * 1000 + 25);
  room.answerTimer.unref?.();
  broadcast(room);
}
function maybeRevealEarly(room) {
  if (room.phase !== 'question' || room.players.size === 0 ||
      room.currentAnswers.size < room.players.size || room.quickRevealTimer) return;
  room.quickRevealTimer = setTimeout(() => revealRound(room), 650);
  room.quickRevealTimer.unref?.();
}
function svgQR(text) {
  const qr = new QRCode(-1, QRErrorCorrectLevel.M);
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  const pad = 4;
  let pathData = '';
  for (let y=0; y<n; y++) {
    for (let x=0; x<n; x++) {
      if (qr.isDark(y,x)) pathData += `M${x+pad} ${y+pad}h1v1h-1z`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n+pad*2} ${n+pad*2}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${pathData}" fill="#14142f"/></svg>`;
}
async function bodyJSON(req) {
  if (!String(req.headers['content-type'] || '').startsWith('application/json')) fail(415,'Use application/json.');
  let data = '';
  for await (const chunk of req) {
    data += chunk.toString();
    if (data.length > 8192) fail(413, 'Request too large.');
  }
  try { const parsed = JSON.parse(data || '{}'); return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}; }
  catch { fail(400, 'Invalid JSON request.'); }
}
function createGameServer() {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const route = url.pathname;
      if (req.method === 'GET' && route === '/health') return send(res,200,{ok:true, service:'english-auction'});
      if (req.method === 'POST' && route.startsWith('/api/')) {
        const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
        if (isRateLimited(ip,route,90)) fail(429, 'Too many requests. Try again in a minute.');
        const data = await bodyJSON(req);
        if (route === '/api/host') {
          if (isRateLimited(ip, 'host-create', 14)) fail(429, 'Too many rooms created. Try later.');
          const room = createRoom(configFrom(data));
          return send(res,201,{ pin:room.pin, token:room.hostToken, state:snapshot(room,{role:'host'}) });
        }
        if (route === '/api/join') {
          const room = getRoom(data.pin);
          if (room.phase !== 'lobby') fail(409, 'This game has already started.');
          const nickname = String(data.nickname ?? '').trim().replace(/\s+/g,' ');
          if (!/^[\p{L}\p{N} _.-]{2,18}$/u.test(nickname))
            fail(400, 'Nickname must be 2–18 characters (letters, numbers, spaces, _ . -).');
          const deviceId = String(data.deviceId || '');
          if (!/^[a-zA-Z0-9_-]{12,90}$/.test(deviceId)) fail(400,'Invalid device session.');
          const existing = [...room.players.values()].find(p => p.deviceId === deviceId);
          if (existing) {
            if (existing.token === data.resumeToken) {
              return send(res,200,{pin:room.pin,token:existing.token,id:existing.id,state:snapshot(room,{role:'player',player:existing})});
            }
            fail(409, 'This device already has a player in this room. Return to the original tab.');
          }
          if ([...room.players.values()].some(p => p.nickname.toLowerCase() === nickname.toLowerCase()))
            fail(409, 'That nickname is taken. Choose another.');
          if (room.players.size >= MAX_PLAYERS) fail(409,'Room is full (50 players maximum).');
          const player = {
            id: ID(), token: TOKEN(), deviceId, nickname,
            balance: 100, correct: 0, connections: 0,
            joinedAt: Date.now(), lastResult: null,
            avatar: avatarList[crypto.randomInt(avatarList.length)],
          };
          room.players.set(player.id,player);
          broadcast(room);
          return send(res,201,{pin:room.pin,token:player.token,id:player.id,state:snapshot(room,{role:'player',player})});
        }
        const room = getRoom(data.pin);
        const viewer = authenticate(room, data.token);
        if (route === '/api/start' || route === '/api/next') {
          if (viewer.role !== 'host') fail(403,'Only the host can control the game.');
          if (route === '/api/start' && room.phase !== 'lobby') fail(409,'Game already started.');
          if (route === '/api/next' && room.phase !== 'reveal') fail(409,'Wait until the round is complete.');
          startNextRound(room);
          return send(res,200,{ok:true,state:snapshot(room,viewer)});
        }
        if (route === '/api/answer') {
          if (viewer.role !== 'player') fail(403,'The host cannot submit player answers.');
          if (room.phase !== 'question' || Date.now() >= room.deadline) fail(409,'This round is closed.');
          const player = viewer.player;
          if (room.currentAnswers.has(player.id)) fail(409,'Your answer is already locked.');
          const choice = data.choice, bet = data.bet;
          if (!Number.isInteger(choice) || choice < 0 || choice > 3) fail(400,'Select one answer.');
          if (!Number.isInteger(bet) || bet < 0 || bet > player.balance) fail(400,'Your bet must be a whole-dollar amount within your balance.');
          room.currentAnswers.set(player.id,{ choice, bet, submittedAt:Date.now() });
          broadcast(room);
          maybeRevealEarly(room);
          return send(res,200,{ok:true,state:snapshot(room,viewer)});
        }
        if (route === '/api/kick') {
          if (viewer.role !== 'host') fail(403,'Only the host can remove players.');
          const target = room.players.get(String(data.playerId || ''));
          if (!target) fail(404, 'Player not found.');
          room.players.delete(target.id);
          room.currentAnswers.delete(target.id);
          broadcast(room);
          maybeRevealEarly(room);
          return send(res,200,{ok:true});
        }
        if (route === '/api/end-round') {
          if (viewer.role !== 'host') fail(403,'Only the host can end a round.');
          if (room.phase !== 'question') fail(409,'No live question to end.');
          revealRound(room);
          return send(res,200,{ok:true});
        }
        fail(404,'Unknown API action.');
      }
      if (req.method === 'GET' && route === '/api/state') {
        const room = getRoom(url.searchParams.get('pin'));
        const viewer = authenticate(room,url.searchParams.get('token'));
        return send(res,200,snapshot(room,viewer));
      }
      if (req.method === 'GET' && route === '/api/events') {
        const room = getRoom(url.searchParams.get('pin'));
        const viewer = authenticate(room,url.searchParams.get('token'));
        res.writeHead(200,{
          ...HEADERS,
          'Content-Type':'text/event-stream; charset=utf-8',
          'Connection':'keep-alive',
          'X-Accel-Buffering':'no',
        });
        res.write('retry: 1800\n\n');
        const client = {room,res,role:viewer.role,playerId:viewer.player?.id};
        room.clients.add(client);
        if (viewer.player) viewer.player.connections++;
        push(client);
        broadcast(room);
        const heartbeat = setInterval(() => {try {res.write(': keepalive\n\n');} catch {}},22000);
        heartbeat.unref?.();
        let closed = false;
        res.on('close',() => {
          if (closed) return;
          closed = true;
          clearInterval(heartbeat);
          room.clients.delete(client);
          if (viewer.player && viewer.player.connections > 0) viewer.player.connections--;
          broadcast(room);
        });
        return;
      }
      if (req.method === 'GET' && route === '/api/qr') {
        const data = String(url.searchParams.get('data') || '');
        if (data.length > 180 || !/^https?:\/\//.test(data)) fail(400,'Invalid join URL.');
        const svg = svgQR(data);
        res.writeHead(200,{...HEADERS,'Content-Type':'image/svg+xml; charset=utf-8'});
        return res.end(svg);
      }
      if (req.method === 'GET' || req.method === 'HEAD') {
        const available = {
          '/':'index.html', '/index.html':'index.html', '/styles.css':'styles.css',
          '/app.js':'app.js', '/favicon.svg':'favicon.svg',
        };
        const file = available[route];
        if (!file) return send(res,404,{error:'Page not found.'});
        const mime = file.endsWith('.html') ? 'text/html; charset=utf-8' :
          file.endsWith('.css') ? 'text/css; charset=utf-8' :
          file.endsWith('.js') ? 'text/javascript; charset=utf-8' : 'image/svg+xml';
        res.writeHead(200,{
          'Content-Type':mime, 'X-Content-Type-Options':'nosniff',
          'Cache-Control':process.env.NODE_ENV === 'production' ? 'public, max-age=1800' : 'no-cache',
        });
        if (req.method === 'HEAD') return res.end();
        return fs.createReadStream(path.join(PUBLIC_ROOT,file)).pipe(res);
      }
      fail(405,'Method not allowed.');
    } catch (error) {
      send(res,error.status || 500,{error: error.status ? error.message : 'Unexpected server error.'});
      if (!error.status) console.error(error);
    }
  });
}
function sweepStaleRooms() {
  const now = Date.now();
  for (const [pin,room] of rooms) {
    const ttl = room.phase === 'finished' ? 4*3600000 : 8*3600000;
    if (now-room.updatedAt > ttl) {
      stopRoundTimers(room);
      for (const client of room.clients) client.res.end();
      rooms.delete(pin);
    }
  }
  for (const [key, arr] of rateBuckets) {
    if (!arr.some(t => t > now-60000)) rateBuckets.delete(key);
  }
}
const sweepTimer = setInterval(sweepStaleRooms, 15*60000);
sweepTimer.unref?.();
if (require.main === module) {
  const server = createGameServer();
  server.listen(PORT, '0.0.0.0',() => console.log(`ENGLISH AUCTION ready at http://localhost:${PORT}`));
}
module.exports = { createGameServer, rooms };
