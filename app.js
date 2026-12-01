'use strict';
(() => {
  const fallbackStorage = {getItem(){return null;},setItem(){},removeItem(){}};
  const localStorage = (()=>{try{return window.localStorage}catch{return fallbackStorage}})();
  const sessionStorage = (()=>{try{return window.sessionStorage}catch{return fallbackStorage}})();
  const app = document.getElementById('app');
  const toastRegion = document.getElementById('toast-region');
  const canvas = document.getElementById('confetti');
  const LETTERS = ['A','B','C','D'];
  const DEFAULT_CONFIG = { count:10, difficulty:'Medium', answerTime:20, category:'Mixed' };
  const categoryIcons = { Grammar:'✍️', Vocabulary:'📚', Idioms:'💡', Reading:'📖', Mixed:'✨' };
  const paths = {
    gavel:'<path d="m14 13-8.5 8.5"/><path d="m16 16 6-6"/><path d="m8 8 6 6"/><path d="m10.5 5.5 8 8"/><path d="M3 21h6"/><path d="M12.8 3.2 20.8 11.2"/>',
    arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
    arrowLeft:'<path d="M19 12H5m6-6-6 6 6 6"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    volume:'<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>',
    mute:'<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m17 9 5 6m0-6-5 6"/>',
    help:'<circle cx="12" cy="12" r="10"/><path d="M9.6 9a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2.1-2.4 3.5M12 17.2h.01"/>',
    coin:'<circle cx="12" cy="12" r="9"/><path d="M15.5 9c-1-1.6-6.5-1.5-6.5 1.5 0 2.8 6 1.4 6 4 0 3-5.5 3.2-7 .5M12 5v14"/>',
    bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7l0-8Z"/>',
    shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    trophy:'<path d="M8 21h8m-4-4v4M7 4h10v6a5 5 0 0 1-10 0V4ZM7 6H4v3a4 4 0 0 0 4 4m9-7h3v3a4 4 0 0 1-4 4"/>',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    x:'<path d="M18 6 6 18M6 6l12 12"/>',
    qr:'<rect x="2" y="2" width="8" height="8"/><rect x="14" y="2" width="8" height="8"/><rect x="2" y="14" width="8" height="8"/><path d="M14 14h3v3h-3zm5 0h3m-3 3v5m-5-2v2h3m5-3v3"/>',
    sparkle:'<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z"/>',
    chart:'<rect x="3" y="12" width="4" height="9" rx="1"/><rect x="10" y="7" width="4" height="14" rx="1"/><rect x="17" y="3" width="4" height="18" rx="1"/>',
    refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L3 9m0-6v6h6M4 13a8 8 0 0 0 14.5 4.5L21 15m0 6v-6h-6"/>',
    link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/>',
    logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    wifi:'<path d="M3 9a15 15 0 0 1 18 0M6 12a10 10 0 0 1 12 0M9 15a5 5 0 0 1 6 0M12 19h.01"/>',
    tag:'<path d="M3 3h8l10 10-8 8L3 11V3Z"/><circle cx="7.5" cy="7.5" r="1"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.sparkle}</svg>`;
  const gavelArt = `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true"><g transform="rotate(-34 60 60)"><rect x="55" y="37" width="10" height="70" rx="5" fill="#BA812E"/><rect x="52" y="34" width="16" height="64" rx="6" fill="url(#ga)"/><rect x="19" y="26" width="82" height="24" rx="9" fill="url(#ga)"/><rect x="27" y="17" width="67" height="9" rx="4" fill="#FBE1A1"/><rect x="24" y="50" width="72" height="7" rx="3" fill="#B16E27"/></g><defs><linearGradient id="ga" x1="16" x2="102" y1="12" y2="101"><stop stop-color="#FFE7A4"/><stop offset=".48" stop-color="#F2BF67"/><stop offset="1" stop-color="#A86421"/></linearGradient></defs></svg>`;
  const esc = (x) => String(x ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = n => '$' + Math.round(Number(n || 0)).toLocaleString('en-US');

  let view = 'home';
  let config = {...DEFAULT_CONFIG};
  let session = null;
  let state = null;
  let source = null;
  let busy = false;
  let connected = false;
  let helpOpen = false;
  let draft = {choice:null,bet:10,round:0};
  let serverOffset = 0;
  let sound = safeGet(localStorage,'ea_sound') !== 'off';
  let audioContext = null;
  let confettiParticles = [];
  let confettiRunning = false;

  function safeGet(store,key){try{return store.getItem(key)}catch{return null}}
  function safeSet(store,key,val){try{store.setItem(key,val)}catch{}}
  function safeRemove(store,key){try{store.removeItem(key)}catch{}}
  function showToast(message,type='info'){
    const div=document.createElement('div');div.className='toast '+(type === 'error'?'error':type==='success'?'success':'');div.textContent=message;toastRegion.appendChild(div);
    setTimeout(()=>div.remove(),3800);
  }
  function playSound(type){
    if(!sound) return;
    try{
      const AudioCtx=window.AudioContext||window.webkitAudioContext;
      if(!AudioCtx)return;
      audioContext=audioContext||new AudioCtx();
      if(audioContext.state==='suspended')audioContext.resume();
      const now=audioContext.currentTime;
      const tunes={click:[[560,.06],[780,.07]],bid:[[360,.05],[570,.08],[840,.09]],correct:[[500,.08],[660,.09],[960,.18]],wrong:[[340,.12],[240,.18]],win:[[460,.1],[610,.1],[770,.1],[1020,.28]]};
      let at=now;
      for(const [frequency,duration] of (tunes[type]||tunes.click)){
        const osc=audioContext.createOscillator(),gain=audioContext.createGain();
        osc.type=type==='wrong'?'triangle':'sine';osc.frequency.value=frequency;
        gain.gain.setValueAtTime(.001,at);gain.gain.exponentialRampToValueAtTime(.10,at+.016);gain.gain.exponentialRampToValueAtTime(.001,at+duration);
        osc.connect(gain);gain.connect(audioContext.destination);osc.start(at);osc.stop(at+duration+.015);at+=duration*.83;
      }
    }catch{}
  }
  function clearConfetti(){ confettiParticles=[];const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height); }
  function launchConfetti(){
    const scale=window.devicePixelRatio||1;
    canvas.width=window.innerWidth*scale;canvas.height=window.innerHeight*scale;
    const ctx=canvas.getContext('2d');ctx.setTransform(scale,0,0,scale,0,0);
    const colors=['#F4C979','#8D76FE','#46C3FA','#56E5AD','#FFF4C5','#E980BC'];
    const count=window.matchMedia('(prefers-reduced-motion: reduce)').matches?25:150;
    confettiParticles=Array.from({length:count},()=>({x:Math.random()*window.innerWidth,y:-Math.random()*window.innerHeight*.65-15,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,r:3+Math.random()*6,rot:Math.random()*6,spin:(Math.random()-.5)*.14,color:colors[Math.floor(Math.random()*colors.length)],life:130+Math.random()*80}));
    if(confettiRunning)return;confettiRunning=true;
    const frame=()=>{
      ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
      confettiParticles=confettiParticles.filter(p=>p.life-->0 && p.y<window.innerHeight+25);
      for(const p of confettiParticles){p.x+=p.vx+Math.sin(p.life/17)*.4;p.y+=p.vy;p.rot+=p.spin;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.color;ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*.65);ctx.restore()}
      if(confettiParticles.length)requestAnimationFrame(frame);else{confettiRunning=false;ctx.clearRect(0,0,window.innerWidth,window.innerHeight)};
    };frame();
  }
  async function api(route,body){
    let response;
    try{response=await fetch('/api/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});}catch{throw new Error('Cannot reach the game server. Check your connection.');}
    let data;
    try{data=await response.json()}catch{throw new Error('Invalid response from the game server.');}
    if(!response.ok)throw new Error(data.error||'Something went wrong.');
    return data;
  }
  function saveSession(next){session=next;safeSet(sessionStorage,'ea_session',JSON.stringify(next));}
  function getDeviceId(){
    let id=safeGet(localStorage,'ea_device');
    if(!id||id.length<12){
      const bytes=new Uint8Array(18);
      if(window.crypto?.getRandomValues)window.crypto.getRandomValues(bytes);
      else for(let i=0;i<bytes.length;i++)bytes[i]=Math.floor(Math.random()*256);
      id='device-'+Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
      safeSet(localStorage,'ea_device',id);
    }
    return id;
  }
  function leave({confirmExit=true}={}){
    if(confirmExit&&session&&state?.phase!=='finished'&&!confirm('Leave this game? Your room or player will remain active until the host finishes.'))return;
    if(source){source.close();source=null;}
    session=null;state=null;connected=false;view='home';helpOpen=false;
    safeRemove(sessionStorage,'ea_session');
    history.replaceState(null,'','/');
    clearConfetti();render();
  }
  async function attachSession(saved){
    session=saved; view='game'; render();
    try{
      const response=await fetch(`/api/state?pin=${encodeURIComponent(saved.pin)}&token=${encodeURIComponent(saved.token)}`,{cache:'no-store'});
      if(!response.ok)throw new Error('Session is no longer available.');
      applyServerState(await response.json());
      connectEvents();
    }catch(err){
      safeRemove(sessionStorage,'ea_session');session=null;state=null;view='home';render();
      showToast(err.message||'Unable to restore session.','error');
    }
  }
  function connectEvents(){
    if(source)source.close();
    source=new EventSource(`/api/events?pin=${encodeURIComponent(session.pin)}&token=${encodeURIComponent(session.token)}`);
    source.onopen=()=>{connected=true;updateConnection();};
    source.onmessage=event=>{try{applyServerState(JSON.parse(event.data));}catch(e){console.error(e)}};
    source.onerror=()=>{connected=false;updateConnection();};
    source.addEventListener('kicked',()=>{source?.close();source=null;session=null;state=null;safeRemove(sessionStorage,'ea_session');view='join';showToast('The host removed you from this room.','error');render();});
  }
  function updateConnection(){
    const item=document.querySelector('[data-connection]');if(!item)return;
    item.className='live-connection '+(connected?'':'disconnected');
    item.innerHTML=`<i class="live-dot"></i>${connected?'LIVE SYNC':'RECONNECTING'}`;
  }
  function applyServerState(next){
    const previous=state;
    serverOffset=next.serverNow-Date.now();state=next;
    if(previous&&previous.questionNumber!==next.questionNumber){draft={choice:null,bet:Math.min(10,next.viewer.balance??100),round:next.questionNumber};}
    if(!previous&&next.phase==='question')draft={choice:null,bet:Math.min(10,next.viewer.balance??100),round:next.questionNumber};
    if(previous&&previous.phase!==next.phase){
      if(next.phase==='reveal'){
        const result=next.viewer.lastResult;
        if(result?.submitted){playSound(result.correct?'correct':'wrong');if(result.correct)launchConfetti()}
        else playSound('click');
      }
      if(next.phase==='finished'){playSound('win');launchConfetti()}
      if(next.phase==='question')playSound('bid');
    }
    render();
  }
  function commonHeader(){
    return `<header class="topbar"><a href="/" class="brand" data-action="home" aria-label="English Auction home"><span class="brand-mark">${icon('gavel')}</span><span>ENGLISH <strong>AUCTION</strong></span></a><nav class="top-actions"><span class="top-live"><i class="live-dot"></i> REAL-TIME GAME SHOW</span><button class="icon-button" data-action="sound" title="${sound?'Mute':'Unmute'} game sounds" aria-label="${sound?'Mute':'Unmute'} sound">${icon(sound?'volume':'mute')}</button><button class="icon-button" data-action="help" title="How to play" aria-label="How to play">${icon('help')}</button>${session?`<button class="icon-button" data-action="exit" title="Leave game" aria-label="Leave game">${icon('logOut')}</button>`:''}</nav></header>`;
  }
  function footer(){return `<footer class="site-footer">© ENGLISH AUCTION · Learn English. Take risks. Win smart. · All bets use virtual money.</footer>`}
  function page(content){app.innerHTML=`<div class="shell">${commonHeader()}${content}${footer()}</div>${helpOpen?modalMarkup():''}`;updateClock()}
  function modalMarkup(){return `<div class="modal-overlay" data-action="close-help"><div class="modal" role="dialog" aria-modal="true" aria-label="How to play"><div class="panel-heading"><h2>How to play</h2><button class="icon-button" data-action="close-help" aria-label="Close">${icon('x')}</button></div><p>English Auction combines knowledge, timing, and smart money management. No accounts or real money are involved.</p><div class="rules"><div class="rule"><b>1</b><span><strong>Host or join</strong> a room with a six-digit PIN. Players join from their own devices.</span></div><div class="rule"><b>2</b><span><strong>Read the question</strong> and select one of four English answers before the timer expires.</span></div><div class="rule"><b>3</b><span><strong>Place a bet</strong> between $0 and your current virtual balance, then lock your answer.</span></div><div class="rule"><b>4</b><span><strong>Win your bet</strong> when correct; lose your bet when incorrect. A $0 bet changes nothing.</span></div><div class="rule"><b>5</b><span><strong>Finish with the highest balance</strong> to win the auction. Ties share the victory!</span></div></div><button class="btn btn-gold btn-full" data-action="close-help">GOT IT ${icon('check')}</button></div></div>`}
  function home(){
    const hero = `<main><div class="hero"><div class="hero-copy"><div class="eyebrow">THE ULTIMATE ENGLISH GAME SHOW</div><h1><span class="light">ENGLISH</span><span class="gold">AUCTION.</span></h1><p class="hero-subtitle">Bid Smart. Speak English. Win Big.</p><p class="hero-description">Knowledge is your currency. Put your virtual money on the line, outsmart the competition, and rise to the top of the leaderboard — together, in real time.</p><div class="hero-actions"><button class="btn btn-gold" data-action="host">${icon('gavel')} HOST GAME ${icon('arrow')}</button><button class="btn btn-purple" data-action="join">${icon('users')} JOIN GAME ${icon('arrow')}</button></div><div class="hero-foot"><span>${icon('check')} Free to play</span><span>${icon('check')} No sign-up needed</span><span>${icon('check')} Play on any device</span></div></div><div class="hero-visual"><div class="hero-glow"></div><div class="hero-orbit"></div><div class="hero-orbit hero-orbit-two"></div><span class="coin coin-a">$</span><span class="coin coin-b">$</span><span class="coin coin-c">$</span><div class="quiz-showcase"><div class="showcase-top"><span class="round-tag">ROUND 03 / 10</span><span class="small-live"><i class="live-dot"></i> &nbsp;LIVE AUCTION</span></div><div class="showcase-category">✦ GRAMMAR CHALLENGE</div><div class="showcase-title">Choose the correct sentence.</div><div class="showcase-option"><span class="letter">A</span> She don't like coffee.</div><div class="showcase-option correct"><span class="letter">B</span> She doesn't like coffee. ${icon('check')}</div><div class="showcase-option"><span class="letter">C</span> She doesn't likes coffee.</div><div class="showcase-bottom"><div><span class="balance-caption">YOUR WINNINGS</span><div class="balance-number"><span>+</span>$25.00</div></div><span class="micro-bet">✓ CORRECT BID</span></div></div><div class="gavel-float">${gavelArt}</div></div></div><section><div class="section-head"><div><div class="eyebrow">HOW IT WORKS</div><h2>Learn. Bet. Win.</h2></div><p>Three steps to becoming the auction champion.</p></div><div class="steps"><div class="step"><span class="step-num">01</span><div class="step-icon">${icon('users')}</div><h3>Join the room</h3><p>Host a game or enter a six-digit PIN. Everyone plays together from their own device.</p></div><div class="step"><span class="step-num">02</span><div class="step-icon">${icon('target')}</div><h3>Answer &amp; wager</h3><p>Choose the right English answer and bet your virtual cash before the timer runs out.</p></div><div class="step"><span class="step-num">03</span><div class="step-icon">${icon('trophy')}</div><h3>Claim the crown</h3><p>Correct answers grow your balance. Make smart bets to finish at the top.</p></div></div></section></main>`;
    page(hero);
  }
  function configPage(){
    const segments=(key,values)=>`<div class="segmented">${values.map(value=>`<button class="pill-option ${config[key]===value?'active':''}" data-action="config" data-key="${key}" data-value="${esc(value)}" aria-pressed="${config[key]===value}">${esc(value)}${key==='answerTime'?' sec':''}</button>`).join('')}</div>`;
    const fields = `<div class="config-fields"><div><label class="field-label">Number of questions</label>${segments('count',[10,15,20])}</div><div><label class="field-label">Difficulty level</label>${segments('difficulty',['Easy','Medium','Hard'])}</div><div><label class="field-label">Time per question</label>${segments('answerTime',[15,20,30])}</div><div><label class="field-label">English category</label><div class="category-options">${['Grammar','Vocabulary','Idioms','Reading','Mixed'].map(c=>`<button class="category-chip ${config.category===c?'active':''}" data-action="config" data-key="category" data-value="${c}" aria-pressed="${config.category===c}">${categoryIcons[c]}<span style="display:block;margin-top:5px">${c}</span></button>`).join('')}</div></div></div>`;
    const summary = `<div class="config-summary"><div><span class="star-disc">${icon('gavel')}</span><h3>Your auction,<br>your rules.</h3><p>Set up the challenge, then invite your players with a unique game PIN.</p></div><div><div class="summary-line"><span>Question count</span><strong>${config.count} rounds</strong></div><div class="summary-line"><span>Category</span><strong>${config.category}</strong></div><div class="summary-line"><span>Difficulty</span><strong>${config.difficulty}</strong></div><div class="summary-line"><span>Starting balance</span><strong class="money">$100</strong></div></div></div>`;
    page(`<main class="page-section"><button class="return-btn" data-action="back">${icon('arrowLeft')} BACK TO HOME</button><div class="page-title"><div class="eyebrow">BECOME THE AUCTIONEER</div><h1>Host a game</h1><p>Create your own English challenge. You're in control.</p></div><div class="config-wrap"><div class="config-card"><div class="panel">${fields}</div>${summary}</div><div class="config-footer"><p>${icon('shield')} Your room is private and free to create.<br>Up to 50 players. No registration required.</p><button class="btn btn-gold" data-action="create" ${busy?'disabled':''}>${busy?'<span class="spinner"></span> CREATING...':`${icon('gavel')} CREATE GAME ROOM ${icon('arrow')}`}</button></div></div></main>`);
  }
  function joinPage(){
    const pinFromUrl=(new URLSearchParams(location.search)).get('pin')||'';
    page(`<main class="page-section"><button class="return-btn" data-action="back">${icon('arrowLeft')} BACK TO HOME</button><div class="page-title"><div class="eyebrow">ENTER THE AUCTION</div><h1>Join a game</h1><p>Enter the six-digit room PIN and choose your player name.</p></div><div class="join-wrap"><form id="join-form" class="panel join-panel"><span class="join-icon">${icon('users')}</span><div class="field-block"><label class="field-label" for="join-pin">Game PIN</label><input class="input-field pin-field" id="join-pin" name="pin" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" placeholder="000000" required value="${esc(pinFromUrl)}" autocomplete="off"></div><div class="field-block"><label class="field-label" for="join-nickname">Your nickname</label><input class="input-field" id="join-nickname" name="nickname" maxlength="18" minlength="2" placeholder="e.g. EnglishWizard" required autocomplete="nickname"><small class="input-help">2–18 letters, numbers, spaces, underscores, dots or dashes.</small></div><button class="btn btn-purple btn-full" type="submit" ${busy?'disabled':''}>${busy?'<span class="spinner"></span> JOINING...':`${icon('bolt')} JOIN AUCTION ${icon('arrow')}`}</button></form><div class="privacy-note">${icon('shield')} No account needed · Just knowledge and courage</div></div></main>`);
  }
  function inviteUrl(){return location.origin+'/?pin='+encodeURIComponent(state.pin)}
  function playerRows(kickable=false){
    if(!state.players.length)return `<div class="empty-players">${icon('users')}<span>Waiting for the first challenger...</span></div>`;
    return `<div class="player-list">${state.players.map(p=>`<div class="player-row"><div class="player-name"><span class="avatar">${esc(p.avatar)}</span><span>${esc(p.nickname)}</span></div>${kickable?`<button class="kick-btn" title="Remove ${esc(p.nickname)}" aria-label="Remove ${esc(p.nickname)}" data-action="kick" data-player-id="${esc(p.id)}">${icon('x')}</button>`:`<span class="live-connection ${p.online?'':'disconnected'}"><i class="live-dot"></i></span>`}</div>`).join('')}</div>`;
  }
  function roomConfig(){return `<div class="mini-config"><div class="mini-stat"><span>QUESTIONS</span><strong>${state.config.count}</strong></div><div class="mini-stat"><span>DIFFICULTY</span><strong>${esc(state.config.difficulty)}</strong></div><div class="mini-stat"><span>TIME LIMIT</span><strong>${state.config.answerTime} seconds</strong></div><div class="mini-stat"><span>CATEGORY</span><strong>${esc(state.config.category)}</strong></div></div>`}
  function lobby(){
    const host=state.viewer.role==='host';
    const left=host?`<div class="panel room-panel"><div class="status-row"><span>YOUR PRIVATE ROOM</span><span class="status-pill"><i class="live-dot"></i> LOBBY OPEN</span></div><div class="room-label">GAME PIN</div><div class="room-pin">${esc(state.pin)}</div><p class="room-description">Share this PIN or scan the QR code to invite players. The game begins when you're ready.</p><div class="room-action-row"><button class="btn btn-outline btn-small" data-action="copy-pin">${icon('copy')} COPY PIN</button><button class="btn btn-outline btn-small" data-action="copy-link">${icon('link')} COPY INVITE LINK</button></div><div class="qr-holder"><img alt="QR code to join room ${esc(state.pin)}" src="/api/qr?data=${encodeURIComponent(inviteUrl())}"></div><div class="qr-caption">SCAN TO JOIN · ${esc(state.pin)}</div>${/localhost|127\.0\.0\.1/.test(location.hostname)?`<p class="fineprint">For phones to join, open this site using your computer's local-network address or deploy it online.</p>`:''}</div>`:
      `<div class="panel room-panel"><div class="status-row"><span>YOU'RE IN THE ROOM</span><span class="status-pill"><i class="live-dot"></i> CONNECTED</span></div><div class="waiting-animation">${icon('gavel')}</div><div class="wait-message">Waiting for host...</div><div class="wait-submessage">The auctioneer is getting things ready.<br>Keep this page open — the game will start automatically.</div><div class="player-identity"><span class="avatar">${esc(state.viewer.avatar)}</span><span><strong>${esc(state.viewer.nickname)}</strong><small>Ready to win · Starting balance $100</small></span></div><div class="room-label">ROOM PIN</div><div class="room-pin small">${esc(state.pin)}</div></div>`;
    const right=`<div class="lobby-side"><div class="panel player-panel"><div class="panel-heading"><h3>${icon('users')} &nbsp; Players in lobby</h3><span class="player-count">${state.playerCount} / 50</span></div>${playerRows(host)}</div><div class="panel">${roomConfig()}${host?`<div class="host-controls"><button class="btn btn-gold btn-full" data-action="start" ${busy||state.playerCount===0?'disabled':''}>${icon('bolt')} START GAME ${icon('arrow')}</button><p class="fineprint" style="text-align:center;margin:11px 0 0">${state.playerCount===0?'At least one player must join to start.':'Only the host can start the game.'}</p></div>`:''}</div></div>`;
    page(`<main class="page-section"><div class="page-title"><div class="eyebrow">${host?'HOST CONTROL ROOM':'PLAYER WAITING ROOM'}</div><h1>${host?'Let the bidding begin.':'You’re on the list!'}</h1><p>${host?'Your players can join from anywhere using your game PIN.':'Stay sharp. Your English skills are about to pay off.'}</p></div><div class="lobby-layout">${left}${right}</div></main>`);
  }
  function scoreboard(){
    return `<div class="panel scoreboard"><div class="panel-heading"><h3>${icon('chart')} &nbsp; Leaderboard</h3><span>LIVE RANKING</span></div><div class="scoreboard-list">${state.players.map(p=>`<div class="score-row ${p.id===state.viewer.id?'current':''}"><div class="rank">${p.position===1?'♛':String(p.position).padStart(2,'0')}</div><span class="avatar">${esc(p.avatar)}</span><span class="score-info"><strong>${esc(p.nickname)}</strong><small>${p.correct} correct ${state.phase==='question'&&p.submitted?'<span class="answered-indicator"> · LOCKED</span>':''}</small></span><span class="score-value">${money(p.balance)}</span></div>`).join('')}</div></div>`;
  }
  function questionOptions(){
    const isPlayer=state.viewer.role==='player';
    const active=state.phase==='question';
    const locked=!!state.viewer.submitted;
    return `<div class="option-grid">${state.question.choices.map((choice,i)=>{
      const correct=state.question.correctIndex===i;
      const wrongSelected=state.phase==='reveal'&&state.viewer.lastResult?.choice===i&&!correct;
      const selected=active&&(locked?state.viewer.ownChoice===i:draft.choice===i);
      const cls=state.phase==='reveal'?(correct?'correct':wrongSelected?'incorrect':'dimmed'):(selected?'selected':'');
      return `<button class="option-button ${cls}" ${!isPlayer||!active||locked||busy?'disabled':''} data-action="answer-choice" data-index="${i}" aria-pressed="${!!selected}"><span class="option-letter">${LETTERS[i]}</span><span class="option-text">${esc(choice)}</span>${state.phase==='reveal'&&correct?`<span class="option-mark">✓</span>`:''}</button>`;
    }).join('')}</div>`;
  }
  function bettingPanel(){
    const balance=state.viewer.balance;
    const bet=Math.max(0,Math.min(balance,Number(draft.bet)||0));
    return `<div class="panel bet-panel"><div class="bet-head"><h3>${icon('coin')} &nbsp; Place your bet</h3><div class="available-balance">BALANCE <strong>${money(balance)}</strong></div></div><div class="bet-number-row"><div class="bet-value" data-bet-preview>${money(bet)}<span>VIRTUAL CASH</span></div><label><span class="hide">Bet in dollars</span><input id="bet-number" class="bet-input" aria-label="Bet amount" type="number" min="0" max="${balance}" step="1" value="${bet}"></label></div><input id="bet-range" class="bet-range" aria-label="Bet amount slider" type="range" min="0" max="${balance}" step="1" value="${bet}"><div class="bet-labels"><span>$0 · NO RISK</span><span>${money(balance)} · ALL IN</span></div><div class="quick-bets">${[5,10,25].map(amount=>`<button class="quick-bet ${bet===Math.min(amount,balance)?'active':''}" data-action="quick-bet" data-amount="${amount}" ${balance<amount?'disabled':''}>$${amount}</button>`).join('')}<button class="quick-bet ${bet===Math.floor(balance/2)?'active':''}" data-action="quick-bet" data-amount="half">HALF</button><button class="quick-bet ${bet===balance?'active':''}" data-action="quick-bet" data-amount="all">ALL IN</button></div><div class="bet-bottom"><small data-bet-payout>${icon('shield')} Correct: +${money(bet)}<br>Incorrect: −${money(bet)}</small><button class="btn btn-gold" data-action="submit-answer" ${busy||draft.choice===null?'disabled':''}>${icon('lock')} LOCK ANSWER &amp; BET</button></div></div>`;
  }
  function lockPanel(){return `<div class="answer-status"><div class="lock-icon">${icon('lock')}</div><h4>YOUR BID IS LOCKED</h4><p>Answer submitted successfully. Bet: ${money(state.viewer.ownBet)}.<br>Waiting for the round to finish...</p></div>`}
  function roundResult(){
    const isPlayer=state.viewer.role==='player';
    const r=state.viewer.lastResult;
    const correct=state.question.correctIndex;
    const header=isPlayer?(r?.submitted?(r.correct?'CORRECT ANSWER!':'NOT QUITE THIS TIME'):'TIME’S UP!'):'QUESTION REVEALED';
    const msg=isPlayer?(r?.submitted?(r.correct?`You earned ${money(r.bet)}. Fantastic bid!`:`You lost ${money(r.bet)}. There’s always the next round.`):'You did not submit an answer this round.'):`${state.submittedCount} of ${state.playerCount} players answered.`;
    return `<div class="result-banner ${isPlayer&&r?.submitted?(r.correct?'success':'error'):''}"><div class="result-top"><h3>${header}</h3>${isPlayer?`<strong class="${r?.change>0?'positive':r?.change<0?'negative':''}">${r?.change>0?'+':''}${money(r?.change??0)}</strong>`:`<span class="category-tag">${icon('check')} ANSWER: ${LETTERS[correct]}</span>`}</div><p>${esc(msg)}</p><p style="margin-top:10px;color:#dfd8af"><strong>Why?</strong> ${esc(state.question.explanation)}</p></div>`;
  }
  function statusAside(){
    const host=state.viewer.role==='host';
    const percent=state.playerCount>0?Math.round((state.submittedCount/state.playerCount)*100):0;
    if(state.phase==='question'){
      return `<div class="answer-status"><div class="lock-icon">${icon(host?'users':state.viewer.submitted?'lock':'clock')}</div><h4>${host?'Answers are coming in':state.viewer.submitted?'Bid locked!':'Think. Choose. Bet.'}</h4><p>${state.submittedCount} of ${state.playerCount} players have answered</p><div class="answered-progress"><div style="width:${percent}%"></div></div>${host?`<button class="btn btn-outline btn-small" style="width:100%;margin-top:16px" data-action="end-round">END ROUND EARLY</button>`:''}</div>`;
    }
    return `<div class="answer-status"><div class="lock-icon">${icon('trophy')}</div><h4>Round complete</h4><p>The leaderboard has been updated with everyone’s winnings.</p>${host?`<div class="host-next"><button class="btn btn-gold" data-action="next" ${busy?'disabled':''}>${state.questionNumber>=state.totalQuestions?'SHOW FINAL RESULTS':'NEXT QUESTION'} ${icon('arrow')}</button></div>`:`<div class="host-next"><span class="status-pill">WAITING FOR HOST</span></div>`}</div>`;
  }
  function game(){
    const host=state.viewer.role==='host';
    const active=state.phase==='question';
    const alreadyAnswered=!!state.viewer.submitted;
    const progress=Math.max(0,Math.round(((state.questionNumber-1)/state.totalQuestions)*100));
    const question=`<div class="panel question-panel"><div class="question-top"><span class="question-index">QUESTION ${String(state.questionNumber).padStart(2,'0')} <span style="color:#6c7aa9">/ ${String(state.totalQuestions).padStart(2,'0')}</span></span>${active?`<div class="timer-badge" id="timer-badge">${icon('clock')}<span class="timer-num" id="time-left">${state.config.answerTime}</span><span style="font-size:10px;color:#8496bb">SEC</span></div>`:`<span class="category-tag">${icon('check')} ANSWER REVEALED</span>`}</div><div class="category-tag" style="display:inline-flex;gap:6px;margin-bottom:15px">${categoryIcons[state.question.category]||'✦'} ${esc(state.question.category.toUpperCase())} · ${esc(state.question.level.toUpperCase())}</div><h2 class="question-text">${esc(state.question.prompt)}</h2>${questionOptions()}</div>`;
    const bottom=active?host?`<div class="panel bet-panel"><div class="panel-heading"><h3>${icon('gavel')} &nbsp; Live auction round</h3><span>HOST VIEW</span></div><p class="fineprint">Questions and answers are synchronized on all players’ devices. Answers remain hidden until the round ends.</p><div class="host-answers">${icon('users')} <strong>${state.submittedCount}/${state.playerCount}</strong> answers locked</div></div>`:alreadyAnswered?`<div style="margin-top:17px">${lockPanel()}</div>`:bettingPanel():roundResult();
    const side=`<aside class="aside-sticky">${scoreboard()}${statusAside()}</aside>`;
    page(`<main class="game-container"><div class="game-topline"><div class="phase-label"><span class="phase-icon">${icon('gavel')}</span><span>THE AUCTION IS ${active?'LIVE':'REVEALING'}</span></div><div class="game-meta"><span class="meta-pill">${icon('tag')} PIN <strong>${esc(state.pin)}</strong></span><span class="meta-pill">${icon('coin')} ${host?'HOST MODE':`<strong>${money(state.viewer.balance)}</strong>`}</span><span class="live-connection ${connected?'':'disconnected'}" data-connection><i class="live-dot"></i>${connected?'LIVE SYNC':'CONNECTING'}</span></div></div><div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div><div class="game-layout"><div class="game-primary">${question}${bottom}</div>${side}</div></main>`);
  }
  function finish(){
    const players=state.players;
    const winners=state.winnerIds||[];
    const winnerNames=players.filter(p=>winners.includes(p.id)).map(p=>p.nickname);
    const top3=players.slice(0,3);
    const positions=top3.length>=3?[top3[1],top3[0],top3[2]]:top3.length===2?[top3[1],top3[0]]:top3;
    const pod=`<div class="podium">${positions.map(p=>`<div class="podium-card ${p.position===1?'first':''}"><span class="podium-medal">${p.position}</span><span class="avatar">${esc(p.avatar)}</span><span class="podium-name">${esc(p.nickname)}</span><span class="podium-money">${money(p.balance)}</span><small>${p.correct} correct answers</small></div>`).join('')}</div>`;
    const remaining=players.length>3?`<div class="all-ranks">${players.slice(3).map(p=>`<div class="score-row"><span class="rank">${p.position}</span><span class="avatar">${esc(p.avatar)}</span><span class="score-info"><strong>${esc(p.nickname)}</strong><small>${p.correct} correct</small></span><span class="score-value">${money(p.balance)}</span></div>`).join('')}</div>`:'';
    const headline=winners.length>1?`IT’S A <span>TIE!</span>`:`WE HAVE A <span>WINNER!</span>`;
    page(`<main class="final-wrap"><div class="trophy">${icon('trophy')}</div><div class="eyebrow" style="justify-content:center">THE AUCTION IS COMPLETE</div><h1>${headline}</h1><p>${winnerNames.length?`Congratulations to <strong style="color:#f6d28d">${winnerNames.map(esc).join(' &amp; ')}</strong>! Outstanding bidding and brilliant English knowledge.`:'The room has no remaining players.'}<br>Every risk was part of the journey. Here's how everyone finished.</p>${pod}${remaining}<div class="final-actions"><button class="btn btn-gold" data-action="play-again">${icon('refresh')} PLAY A NEW GAME</button><button class="btn btn-outline" data-action="share-result">${icon('copy')} COPY RESULTS</button></div></main>`);
  }
  function render(){
    if(!session){if(view==='config')configPage();else if(view==='join')joinPage();else home();return}
    if(!state){page(`<main class="page-section"><div class="startup"><span class="spinner"></span> Connecting to auction room...</div></main>`);return}
    if(state.phase==='lobby')lobby();else if(state.phase==='finished')finish();else game();
  }
  function updateClock(){
    const el=document.getElementById('time-left');if(!el||!state||state.phase!=='question')return;
    const left=Math.max(0,Math.ceil((state.deadline-(Date.now()+serverOffset))/1000));
    el.textContent=left;
    document.getElementById('timer-badge')?.classList.toggle('urgent',left<=5);
  }
  setInterval(updateClock,200);
  function setBusy(value){busy=value;render()}
  async function asyncAction(callback){
    if(busy)return;
    busy=true;render();
    try{await callback();}catch(err){showToast(err.message||'Something went wrong','error')}
    finally{busy=false;render();}
  }
  async function copy(text,message){
    try{await navigator.clipboard.writeText(text);showToast(message,'success')}catch{
      const t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');showToast(message,'success')}catch{showToast('Copy this: '+text)}t.remove();
    }
  }
  function setBet(value){
    const cap=state.viewer.balance;
    draft.bet=Math.max(0,Math.min(cap,Math.floor(Number(value)||0)));
    const number=document.getElementById('bet-number'),range=document.getElementById('bet-range');
    if(number)number.value=draft.bet;
    if(range)range.value=draft.bet;
    const preview=document.querySelector('[data-bet-preview]');
    if(preview)preview.innerHTML=`${money(draft.bet)}<span>VIRTUAL CASH</span>`;
    const payout=document.querySelector('[data-bet-payout]');
    if(payout)payout.innerHTML=`${icon('shield')} Correct: +${money(draft.bet)}<br>Incorrect: −${money(draft.bet)}`;
    document.querySelectorAll('.quick-bet').forEach(el=>{
      const a=el.dataset.amount;
      const amount=a==='half'?Math.floor(cap/2):a==='all'?cap:Number(a);
      el.classList.toggle('active', amount===draft.bet);
    });
  }
  app.addEventListener('click',async event=>{
    if(event.target.closest('.modal') && !event.target.closest('.modal [data-action]')) return;
    const button=event.target.closest('[data-action]');if(!button||button.disabled)return;
    const action=button.dataset.action;
    if(!['config','answer-choice','quick-bet'].includes(action))playSound('click');
    if(action==='help'){helpOpen=true;render();return}
    if(action==='close-help'){helpOpen=false;render();return}
    if(action==='sound'){sound=!sound;safeSet(localStorage,'ea_sound',sound?'on':'off');render();if(sound)playSound('click');return}
    if(action==='home'||action==='exit'){if(session){leave();return}view='home';history.replaceState(null,'','/');render();return}
    if(action==='back'){view='home';history.replaceState(null,'','/');render();return}
    if(action==='host'){view='config';render();return}
    if(action==='join'){view='join';render();return}
    if(action==='config'){const key=button.dataset.key,value=button.dataset.value;config[key]=['count','answerTime'].includes(key)?Number(value):value;render();return}
    if(action==='create'){
      await asyncAction(async()=>{
        const result=await api('host',config);
        saveSession({pin:result.pin,token:result.token,role:'host'});
        history.replaceState(null,'','/');
        applyServerState(result.state);view='game';connectEvents();playSound('bid');
      });return;
    }
    if(!session||!state)return;
    if(action==='copy-pin'){copy(state.pin,'Game PIN copied!');return}
    if(action==='copy-link'){copy(inviteUrl(),'Invite link copied!');return}
    if(action==='kick'){
      const p=state.players.find(p=>p.id===button.dataset.playerId);
      if(!p||!confirm(`Remove ${p.nickname} from this room?`))return;
      await asyncAction(async()=>{await api('kick',{pin:session.pin,token:session.token,playerId:p.id});showToast(`${p.nickname} was removed.`,'success')});return;
    }
    if(action==='start'||action==='next'||action==='end-round'){
      await asyncAction(async()=>{await api(action==='start'?'start':action==='next'?'next':'end-round',{pin:session.pin,token:session.token})});return;
    }
    if(action==='answer-choice'){
      if(state.phase!=='question'||state.viewer.submitted)return;
      draft.choice=Number(button.dataset.index);playSound('click');render();return;
    }
    if(action==='quick-bet'){
      const a=button.dataset.amount;
      const b=state.viewer.balance;
      setBet(a==='half'?Math.floor(b/2):a==='all'?b:Number(a));playSound('click');return;
    }
    if(action==='submit-answer'){
      if(draft.choice===null){showToast('Choose an answer first.','error');return}
      await asyncAction(async()=>{await api('answer',{pin:session.pin,token:session.token,choice:draft.choice,bet:draft.bet});playSound('bid')});return;
    }
    if(action==='play-again'){leave({confirmExit:false});return}
    if(action==='share-result'){
      const text=`ENGLISH AUCTION RESULTS — Room ${state.pin}\n`+state.players.map(p=>`${p.position}. ${p.nickname} — ${money(p.balance)} (${p.correct} correct)`).join('\n');copy(text,'Final leaderboard copied!');return;
    }
  });
  app.addEventListener('input',event=>{
    if(event.target.id==='bet-range'||event.target.id==='bet-number')setBet(event.target.value);
  });
  app.addEventListener('submit',async event=>{
    if(event.target.id!=='join-form')return;
    event.preventDefault();
    const form=event.target;
    const pin=form.elements.pin.value.trim();const nickname=form.elements.nickname.value.trim();
    if(!/^\d{6}$/.test(pin)){showToast('Enter a six-digit numeric PIN.','error');return}
    await asyncAction(async()=>{
      const response=await api('join',{pin,nickname,deviceId:getDeviceId()});
      saveSession({pin:response.pin,token:response.token,role:'player',playerId:response.id});
      history.replaceState(null,'','/');
      applyServerState(response.state);view='game';connectEvents();playSound('bid');
    });
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&helpOpen){helpOpen=false;render();return}
    if(helpOpen||!session||!state||state.phase!=='question'||state.viewer.role!=='player'||state.viewer.submitted||/input|textarea/i.test(event.target.tagName))return;
    const key=event.key.toUpperCase();if(LETTERS.includes(key)){draft.choice=LETTERS.indexOf(key);render();}
  });
  window.addEventListener('pagehide',()=>{source?.close()});
  const urlPin=(new URLSearchParams(location.search)).get('pin');
  let saved=null;try{saved=JSON.parse(safeGet(sessionStorage,'ea_session')||'null')}catch{}
  if(saved?.pin&&saved?.token&&(!urlPin||saved.pin===urlPin))attachSession(saved);
  else {view=urlPin?'join':'home';render()}
})();
