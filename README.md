# Signal Lost

A cinematic global mystery. You receive a damaged transmission from a real place, walk around inside what is left of it, tune the world back into focus, collect evidence, argue from it on a deduction board, and put a pin on the globe.

## Play

**Mac or Linux:** double-click `start.command`. **Windows:** double-click `start.bat`.

The first run sets up a small Python server (needs Python 3.9 or newer, and the internet once, for about a minute). Your browser then opens the game. Use Chrome, Edge, Safari or Firefox with hardware acceleration on. Headphones help: some of the evidence is sound.

If macOS says the file can't be opened, right-click it and choose Open.

To play with someone on the same Wi-Fi, open Terminal in this folder and run `./start.command --lan`. It prints the address to send them.

| Key | Does |
| --- | --- |
| W A S D, mouse, Shift | walk, look, hurry |
| R | raise the receiver. Scroll to tune, Shift-scroll for phase, hold steady to lock |
| E or click | inspect |
| Q | ping: a short pulse that shows shapes in the noise |
| J, T, B, M | notebook, analyzer, board, map |
| C | talk to your partner (co-op) |
| Esc | close, or pause |

It also works on a phone or tablet, with a thumbstick and buttons.

## What's in it

- **A headquarters** you walk around: signal globe, case archive, evidence wall, radio, co-op table.
- **Three explorable places**, each a linked case: an Adriatic square at sunset, a neon street in the rain, an Arctic town at noon in polar night. Closing all three opens the finale.
- **Signal reconstruction.** Each place starts as a cloud of points and comes back in five layers: form, colour, language, distance and sound. You find the source of each by ear and by needle, then tune its frequency and phase until the beating stops.
- **A deduction board** that checks reasoning, not guesses. Some connections rule countries out on the map. Some feel right and are wrong.
- **Two-player co-op with different halves of the case.** One walks the street. The other has the coastline, the sun and the carrier frequencies, and never sees the street. If you both take the ground, it's a duel.
- **A daily signal**: one coastline, five credits.
- Replays of every case, shareable result cards, ranks, achievements, a Black Box difficulty, and comfort settings (no flicker, reduced motion, subtitles, graphics presets).

## For developers

```
web/      the game. TypeScript, three.js, custom WebGL 2 renderer, Vite
server/   the API and rooms. FastAPI, SQLAlchemy, WebSockets
tools/    how every texture, light map, sound and voice was made
docs/     ARCHITECTURE.md, SOURCES.md, CREDITS.md
```

```bash
# game, with hot reload (http://localhost:5173)
cd web && npm install && npm run dev

# server (http://localhost:8787); the dev game talks to it automatically
cd server && python3 -m venv .venv && .venv/bin/pip install -r requirements-dev.txt
.venv/bin/uvicorn app.main:app --port 8787 --reload

# checks
cd server && .venv/bin/python -m pytest
cd web && npm run typecheck && npm run build
```

`DATABASE_URL` switches the server from its local SQLite file to Postgres. Other settings are in `server/app/config.py`.

## What is real and what isn't

The three places are real, and the facts the game states about them were checked; see `docs/SOURCES.md`. The streets you walk are artistic reconstructions, not surveys. Station Six, the voice and the transmission are fiction. NOVA is scripted, not a language model: it reads your board and will never tell you the answer.
