# Architecture

## The shape of it

```
 browser                                             server
 ┌──────────────────────────────┐                    ┌───────────────────────────┐
 │ Game: one state at a time    │   POST events      │ FastAPI                   │
 │ title, HQ, field, reveal     │ ─────────────────▶ │  runs + run_events        │
 │                              │   POST submit      │  replay(log) → score      │
 │ Session: append-only log     │ ◀───────────────── │  answers live here        │
 │ Field: walking, tuning       │                    │                           │
 │ Casebook: notes, board, map  │   WebSocket        │ RoomHub                   │
 │ View: renderer               │ ◀────────────────▶ │  one lock, one order,     │
 └──────────────────────────────┘                    │  room_events              │
                                                     └───────────────────────────┘
```

The game runs without the server too: the same rules run in the browser, results stay in local storage, and co-op works between two tabs.

## Decisions worth explaining

**A run is a log, not a record.** `Session` (`web/src/game/session.ts`) and `replay()` (`server/app/scoring.py`) both fold the same append-only list of events into a state. That one choice gives four features: scoring, the replay timeline, co-op sync, and recovery after a reload.

**The server scores; the browser suggests.** At submission the server ignores what the client claims about its board. It recomputes deductions from the log, drops connections whose cards were never logged, drops arguments that cite evidence the player never found, and bounds the clock between the last event and wall time. The answer's coordinates sit in a separate chunk (`vault.ts`) that the browser only requests when there is no server.

What this does not do is keep the place secret from someone who reads the JavaScript: the case text, including the report, ships with the game. Fixing that means serving each report after submission. For a game among friends that trade seemed fair.

**Two languages, one set of rules.** Offline play means the arithmetic exists in TypeScript and in Python. `tools/export.mts` plays 90 random games in TypeScript and writes them, with their scores, to `server/tests/score_fixture.json`. The Python tests must reproduce every one exactly. The easy one to miss: JavaScript rounds halves up and Python rounds them to even.

**Idempotent by construction.** Every event carries a client-chosen key with a unique constraint, so a retry after a timeout is harmless. A second submission returns the first result. A repeated room message is acknowledged and not repeated.

**Rooms have one order.** `RoomHub` gives each message a sequence number under a lock, writes it down, then fans it out to everyone including the sender. If both players tie the same two cards at once, both see the same outcome. A client that drops reconnects with the last number it saw and receives exactly what it missed. The client keeps each message until it hears it back, so nothing sent into a dying socket is lost. Each socket drains its own queue, so a slow phone cannot stall the room; if it falls too far behind it is disconnected and catches up on return.

**One process, on purpose.** Live rooms and rate limits are in memory, so run a single worker. The log is already in the database, so moving to several workers means replacing the fan-out in `RoomHub._fan` with Redis pub/sub and taking the sequence number from the database. Nothing else would change.

## The renderer

`web/src/engine` is a small HDR pipeline on WebGL 2; three.js supplies the scene graph and maths, and the shading is custom.

1. **Light is baked.** `tools/bake/bake.c` is a path tracer that writes indirect light and its main direction into each vertex, eight bytes each. That is why a lamp warms the wall beside it at no cost per frame.
2. **Per frame:** sun shadows with soft edges, planar reflections blurred by roughness for wet ground, ambient occlusion, light shafts, rain, snow, dust.
3. **Reconstruction** is a full-screen pass over depth, normals and colour. Each recovered layer is a sphere growing from its source, so the street heals outward from where you stood. Before that you see points, scan lines and noise built from the real geometry behind them.
4. **Finish:** six-level bloom, automatic exposure, filmic tone curve, grain, lens fringing, drops on the lens in the rain.

If the frame rate falls, `Game.govern` lowers resolution first and features second. The presets in Settings pin it instead.

## Sound

A location's sound starts filtered and broken up, and clears as layers lock. Tuning is judged by ear: two tones beat against each other, more slowly as they converge. Sounds are placed in 3D, so you can walk towards them. Music, effects and voices were synthesised by the scripts in `tools/audio`.

## Verified how

- 128 server tests: scoring parity, a published geodesic, retries, races, reconnects, a restart in mid-game, seat takeover, malformed and oversized input, rate limits, and a partner's work counting towards the score.
- `tools/reach.mts` flood-fills each place from the start point: every carrier and every clue can be reached on foot.
- Shaders were run on two software drivers, SwiftShader and Mesa llvmpipe. Frame rate on real graphics hardware has not been measured.
- The game was driven through scripted browser sessions: every piece of evidence, the board, submission, reveal, report, the daily signal, the finale, co-op with a page reload in the middle, a duel, and phone layouts.

## Changed from the plan, and why

| Plan | Here | Why |
| --- | --- | --- |
| Next.js, React Three Fiber | Vite, TypeScript, three.js | No pages to route or render on a server, and the renderer is custom |
| 30 to 50 cases | 3 deep ones, plus a daily signal from 36 coastlines | The plan asks for places worth walking. Three real ones beat fifty thin ones |
| Reconstruct a photo | Reconstruct the world around you | Stronger, and it makes exploring and solving the same act |

**Not built:** voice chat, a case creator, historical mode, community events, teams of more than two, photographs of the places, and a language model behind NOVA. Accounts are a name and a browser, not a login.
