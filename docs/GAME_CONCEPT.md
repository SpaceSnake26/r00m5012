# Game Concept Brainstorm — "Sphinxed" (working title)

**Brief:** A mobile webapp (PWA for Android + iOS) that is fun, kind of unique,
competitive, and riddle-style.

**Constraint from this repo:** the stack is Next.js + Tailwind + shadcn/ui +
Zustand persisted to `localStorage` — no backend. That makes *asynchronous*
competition (challenge links, share codes, daily leaderboard rituals) the sweet
spot, and rules out live websocket multiplayer for the MVP.

---

## Concepts considered

### 1. Riddle Arena — real-time 1v1 speed duels
Both players see the same riddle and race to answer; wrong guesses lock your
keyboard for a few seconds. Ranked ladder.
- ✅ Instantly understandable, very competitive.
- ❌ Requires a hosted backend + websockets + enough concurrent players to
  matchmake. Dead-on-arrival with a small player base.

### 2. Stumper — write riddles to stump opponents
You *craft* riddles for a secret word. You score when opponents fail but a
neutral solver succeeds (impossible riddles score zero).
- ✅ The most unique idea on the table; player-generated content.
- ❌ The balancing mechanic ("neutral solver pool") needs a server and a
  community. Great **phase 2** mechanic, wrong MVP.

### 3. Riddle Royale — elimination rounds, last brain standing
10–20 players, riddle rounds fire in sequence, slowest/wrong players eliminated.
- ✅ Highest tension.
- ❌ Needs the most simultaneous players of any option. Not viable yet.

### 4. Daily Gauntlet — one shared riddle chain per day
Wordle-style ritual: everyone gets the same 5-riddle chain daily; compete on
time/accuracy via share results.
- ✅ Zero backend, viral-friendly, fits the repo stack as-is.
- ❌ On its own, competition is passive (comparing screenshots). Needs a
  sharper competitive hook.

---

## ✅ Decision: Daily Gauntlet + Ghost Duels ("Sphinxed")

Take concept 4 as the base and add the head-to-head hook from concept 1 —
**without a backend** — using *ghost races over challenge links*:

### Core loop (Daily Gauntlet)
- Every day, one shared **chain of 5 riddles**. The answer of each riddle is a
  key that unlocks (or feeds a word into) the next — solving feels like
  descending into a vault.
- Score = riddles solved + speed bonus − hint costs. Wrong guesses briefly
  lock the input (anti-mash, adds tension).
- **Hint economy:** each riddle has 2 tiered hints; using one costs score.
  Choosing between pride and progress is the fun tension.
- Finish → get a spoiler-free emoji result card to share (the Wordle trick).

### Competitive hook (Ghost Duels) — the "kind of unique" part
- After finishing, your per-riddle solve times are encoded into a compact
  **challenge link/code** (URL-encoded, no server).
- A friend opens the link and races your **ghost**: a progress bar shows
  exactly where you were at each moment while they solve the same chain.
  It feels live, but it's fully async and backend-free.
- Rematch by sending your new ghost back. Local win/loss records per friend,
  with streaks and taunt lines on the result screen.

### Extra mode (phase 1.5): Stump a Friend
- Write your own riddle + secret answer, encoded into a share link.
- Friend gets 3 guesses and the hint you optionally attached.
- Scoreboard per friendship: stumps vs. solves. This smuggles in the best of
  concept 2 with zero infrastructure.

### Vibe
**Mystic enigma** — dark theme, gold/amber accents, sphinx iconography, subtle
glow when a riddle cracks open. Distinct from the calm Wordle look, leans into
the riddle fantasy, and looks great in dark mode on phones.

---

## Tech plan (fits this repo)

| Piece | Approach |
|---|---|
| Platform | Next.js PWA (manifest + service worker), mobile-first layout |
| State | Zustand + `localStorage` (same pattern as the rest of the app) |
| Daily riddle selection | Deterministic pick from a bundled riddle bank, seeded by date — everyone gets the same chain with no server |
| Answer checking | Normalized client-side matching (case/accents/synonym list per riddle); answers stored lightly obfuscated (e.g. hashed) so the bundle doesn't spoil |
| Challenge links | Ghost times / custom riddles compressed + base64url-encoded in the URL fragment |
| Riddle content | Curated JSON bank (~150 riddles to start: classic, wordplay, lateral, math-lite), tagged by difficulty for chain construction (easy → hard) |

## MVP scope
1. Daily Gauntlet (5-riddle chain, scoring, hints, input lock, streak tracking).
2. Result card + emoji share text.
3. Ghost Duel challenge links.
4. PWA install support (add-to-home-screen on Android + iOS).

## Later phases
- Stump a Friend mode (custom riddle links).
- Riddle packs / themed weeks.
- Optional lightweight backend (e.g. Supabase — already anticipated in this
  repo's README) for global leaderboards, then Stumper-style community
  balancing, then real-time Arena/Royale if the player base supports it.
