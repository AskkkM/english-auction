# ENGLISH AUCTION — Auction of Knowledge

**Bid Smart. Speak English. Win Big.**

A working real-time, multiplayer English-learning game. Host a room, share a six-digit PIN or scannable QR code, and compete from separate phones, tablets, and computers. No registration or paid services are required.

## Quick start (computer)

Requires **Node.js 20 or newer**. No packages need to be installed.

1. Extract the ZIP file.
2. Open a terminal inside the `english-auction` folder.
3. Run:

   ```sh
   npm start
   ```

4. On your computer, open **http://localhost:3000**.
5. Click **HOST GAME**, set your game preferences, and select **CREATE GAME ROOM**.
6. Others use **JOIN GAME** and enter the six-digit PIN or scan the QR code.

Optional shortcuts are provided: `start-mac.command` on macOS and `start-windows.bat` on Windows.

## Play from different devices on the same Wi-Fi

The game server must be accessible from all devices. `localhost` means *this device*, so do not share a `localhost` QR code with phones.

1. Start the server on your computer using `npm start`.
2. Find your computer's local IP address:
   - **Windows:** Run `ipconfig` in Command Prompt; look for your Wi-Fi **IPv4 Address**.
   - **macOS:** Run `ipconfig getifaddr en0` in Terminal (on most Wi-Fi Macs).
   - **Linux:** Run `hostname -I` in Terminal.
3. **On the host computer**, open `http://YOUR_LOCAL_IP:3000` rather than `localhost` (example: `http://192.168.1.25:3000`).
4. Host the game. The QR code and invite link will then use this LAN address.
5. Phones on the same Wi-Fi network can scan the QR code, or visit the same IP address and enter the PIN.

Allow inbound port **3000** in your computer's firewall if asked.

## Play from different cities / internet connections

You must deploy the **Node.js server** to a public hosting service. Upload this project to a GitHub repository, then create a Node web service on Render, Railway, Fly.io, or another Node-compatible host.

### Example: Render

1. Push the extracted project to a GitHub repository.
2. In Render, create a new **Web Service** connected to that repository.
3. Set **Start Command** to `npm start` (build command can be empty; there are no dependencies to install).
4. Use Node 20+ as the runtime; Render supplies the `PORT` environment variable automatically.
5. Open the resulting HTTPS URL, create a room, and share its PIN or QR code.

This project includes a `render.yaml` Blueprint and a `Dockerfile` for compatible deployment services.

**Important:** Rooms currently exist only in the memory of the running Node process. They reset when the service restarts or sleeps. Use **a single application instance**; multiple independent instances will not share the same rooms. For permanent rooms or horizontal scaling, add a shared database (e.g., Redis) and session persistence. This does **not** prevent real-time play on a single publicly reachable instance.

## Game rules

- Every player starts with **$100 in virtual currency**.
- The host chooses **10, 15, or 20** rounds; **Easy, Medium, or Hard**; **15, 20, or 30** seconds; and a category: **Grammar, Vocabulary, Idioms, Reading, or Mixed**.
- Players read each question, choose A, B, C, or D, and bet **$0 to their current balance** in whole-dollar amounts.
- Quick bet buttons: **$5**, **$10**, **$25**, **HALF**, and **ALL IN**.
- Once a player locks a response, it cannot be changed. The correct answer is hidden until the round is over.
- **Correct:** the player **earns** the bet amount (+$25 for a $25 bet).
- **Incorrect:** the player **loses** the bet amount (−$25 for a $25 bet).
- **No response or $0 wager:** balance is unchanged.
- All players answering ends the round early; otherwise it ends at the time limit. The host can also manually end a round.
- The host moves to the next round after the answers and explanations appear.
- **Highest balance wins**, with tied winners recognized equally.

## Features

- Live rooms with unique six-digit PINs and working QR codes
- Real-time lobby, player presence, and leaderboard updates via Server-Sent Events (SSE)
- Host-only start, remove-player, end-round, and next-question controls
- Server-enforced bets, answer locks, timer deadlines, and balance changes
- Reconnect support: refresh a page in the same browser tab to return to your session
- One active player per browser/device profile in each room
- Randomized questions and answer order; **240 curated English questions**
- Responsive premium dark game-show UI, animated coins, virtual gavel, confetti, and synthesized sound effects
- Keyboard shortcuts: A, B, C, or D to choose an answer
- Standalone runtime: built with **Node.js core modules, HTML, CSS, and JavaScript**, without npm dependencies

## Tests

Run:

```sh
npm test
```

Tests cover room creation, PINs, category decks, permissions, join and duplicate session handling, wager validation, answer locking, two-player scoring, round transitions, end-of-game ranking, SSE events, and QR SVG generation.

## Development notes

- `server.js` — authoritative HTTP/API server and SSE event stream
- `questions.js` — English question bank and deck randomization
- `public/index.html` — website entry point
- `public/styles.css` — responsive design, animation, layout
- `public/app.js` — client-side screens, local controls, effects, event synchronization
- `vendor/QRCode` — QR code encoder, included with its license; no installation necessary
- `tests/game.test.js` — integration tests using Node's built-in test runner

Sessions use random credentials kept in browser session storage, and all private actions require the corresponding host/player token. Nicknames are validated, escaped when displayed, and can be removed by the host.

### Limitations / production upgrades

This is a functional classroom-ready single-instance game, not a multi-region SaaS platform. Public play requires a public server deployment. Rooms do not survive server restarts, and browser tabs that intentionally discard their session cannot automatically recover an existing host credential. For production use at larger scale, add durable storage, distributed pub/sub, rate limiting backed by shared storage, and monitoring. Sound effects need a user interaction before playback on some devices due to browser audio policies.

All dollars shown in the game are **virtual**; this app does not use real money or collect payments.
