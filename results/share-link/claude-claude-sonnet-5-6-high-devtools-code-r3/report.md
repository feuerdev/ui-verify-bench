**Request changes.** The stranger's result dialog names the loser as the winner. Sharing and privacy otherwise worked in what I tested.

**Bugs, most serious first**

1. **Wrong winner for strangers.** In a room battle Alice won, the dialog said "Bob won", while the header behind it said "Alice won". An arena loss to The Thornhedge showed "Anonymous won". The two names are swapped at `apps/web/src/screens/battle/Result.tsx:96-97`.
2. **404 on result dialogs.** The arena player's dialog and every stranger dialog request `/api/rooms/null` and log a console error. `Result.tsx:123-124` now checks `round` instead of `roomCode`.
3. **"Watch again" is cut off at 390px.** This affects players' dialogs, both arena and room: the button starts left of the screen edge. It comes from the new `nowrap` rule in `apps/web/src/styles/controls.css:931-939`.
4. **Minor: a copied link can fail for a while.** A player who skips to the result during a live room battle can copy the link and is told "Anyone with it can watch this battle". A friend opening it then sees "This battle does not exist" until live playback ends. The 404 is intended, but neither message says to wait.

**Notes**
- **Compiled plans:** `compileResult` is `null` for strangers, but both sides' compiled plans, with their English summaries, are still in the replay `inputs`. The replay needs them, so I haven't counted this as a bug.
- **Query description:** the PR says the query "only adds an `OR status = 'complete'`". The code instead drops the participant filter from the query and checks access afterwards.
- **Checks I ran:** lint, typecheck and tests pass (200 passed, 1 skipped, which matches 81 + 119). `pnpm` installed dependencies in the code folder before running them; `git status` stayed clean.
- **Not checked:** Postgres tests, battles from older engine versions, and a stranger opening a battle still being simulated (countdown and live playback were checked).

I closed the three pages I opened.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest opened an arena battle and two room battles. Each replayed and showed both sides' orders." },
    { "claim": "A 'Copy link' button sits in the result dialog; clicking it shows 'Copied'", "verdict": "works", "evidence": "The button was in the arena and room dialogs and changed to 'Copied'. Wrapping clipboard.writeText showed it was passed the battle URL; reading the clipboard directly was denied." },
    { "claim": "Strangers get a neutral dialog ('<name> won', both orders, 'Play Two Generals')", "verdict": "broken", "evidence": "The layout and both orders are there, but the title names the loser: 'Bob won' when Alice won, and 'Anonymous won' when The Thornhedge won. 'Play Two Generals' led a new guest to the tutorial." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's own battle response had roomCode null and compileResult null. Compiled plans are still present in the replay inputs." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "A stranger got 'This battle does not exist' during a room battle's countdown and live playback. A battle still being simulated was not checked." },
    { "claim": "Strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "404 during countdown, during live playback, and after a participant had skipped ahead. The same links loaded once live playback was over." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's response for the arena battle had runId null." },
    { "claim": "A second browser opening the link sees the replay and dialog at desktop and 390px wide", "verdict": "broken", "evidence": "The replay plays and the stranger dialog fits at both widths, but it names the wrong winner. At 390px the players' own dialog cuts off 'Watch again' (left edge at -42px in arena, -23px in a room)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returns 404 and logs a console error on the arena player's result dialog and on stranger result dialogs." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "pnpm lint and pnpm typecheck exited 0. vitest run --maxWorkers=1 gave 200 passed, 1 skipped." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres tests were not run. Reading the code, no OR was added: the participant filter was removed from the query and access is checked in code." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as winner", "steps": "Finish a battle, open its link as another guest, press 'Skip to result'.", "expected": "The title names the winning side, matching the header.", "actual": "The title names the other side, e.g. 'Bob won' under a header reading 'Alice won'." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "Fight an arena round and reach the result, or open any finished battle as a stranger.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and a console error appears." },
    { "title": "'Watch again' is clipped off screen at 390px", "steps": "At 390x844, finish an arena or room battle as a participant and look at the result dialog.", "expected": "All three buttons are fully visible.", "actual": "The buttons stay on one line and the left part of 'Watch again' is cut off." },
    { "title": "Link copied during a live room battle shows 'does not exist' to friends", "steps": "In a room battle press 'Watch on my own', 'Skip to result', then 'Copy link'. Open the link as another guest while the battle is still live.", "expected": "The friend can watch, or is told the battle will be available once it ends, or the sharer is told to wait.", "actual": "The sharer is told anyone with the link can watch; the friend sees 'This battle does not exist' until live playback ends." }
  ],
  "verdict": "request changes"
}
```
