**Request changes.** Sharing works and the link stays private while I'd expect it to, but the stranger's dialog names the loser as the winner.

**Bugs**
1. **Strangers are told the wrong winner.** It happened in both battles I watched to the result as a stranger. In the room battle, Alice won 66 soldiers to 0 and the header said "Alice won", but the dialog said **"Bob won"**. The title has the two names swapped (`apps/web/src/screens/battle/Result.tsx:97`).
2. **"Watch again" is cut off on phones.** At 390px, a player's own result dialog pushes the button off the left edge (from -42px to 88px, with the dialog starting at 19px). The new no-wrap rule in `apps/web/src/styles/controls.css:931` causes this.
3. **Result dialogs make a failing request.** `GET /api/rooms/null` returns 404 and logs a console error in arena battles and for strangers. `Result.tsx:118` now checks `round` instead of `roomCode`.
4. **Minor: "Copy link" appears before the link works.** A player who picks "Watch on my own" and skips ahead gets the button while a stranger still sees "This battle does not exist". The success message says anyone with the link can watch.

**Also worth knowing**
- **Compiled plans are visible:** strangers don't get `compileResult`, but the replay data includes both armies' compiled plans and their summaries. The replay needs the plans, so I haven't counted this as a bug.
- **Tests:** my first `pnpm check` had 3 test failures; the two I saw were a timeout and a timing assertion. A rerun with `--maxWorkers=1` passed (200 passed, 1 skipped).

I edited, committed and pushed nothing, and closed the pages I opened.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest opened an arena link and a room battle link after playback ended; the replay played and both sides' orders were shown." },
    { "claim": "A 'Copy link' button sits in the result dialog", "verdict": "works", "evidence": "Present in arena and room result dialogs. It shows 'Copied', and the text passed to the clipboard in the room battle was the battle URL. At 390px the added button row clips 'Watch again' (bug 2)." },
    { "claim": "Strangers get a neutral dialog naming the winner, both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Orders and button are shown, but the title names the loser: 'Bob won' when Alice won, 'Anonymous won' when The Siege Guild won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Stranger battle responses had roomCode null and compileResult null. Compiled plans are still in the replay inputs." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "Stranger got 'This battle does not exist' during the countdown and during live playback." },
    { "claim": "Room battle returns 404 to strangers until live playback has ended", "verdict": "works", "evidence": "404 during countdown and early in playback; accessible after playback ended. I did not test the exact end boundary in the game." },
    { "claim": "Spectators do not get the runId", "verdict": "works", "evidence": "Stranger response for the arena battle had runId null." },
    { "claim": "Updated the privacy test in identity.test.ts", "verdict": "works", "evidence": "The diff shows the updated test, and the single-worker test run passed." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "pnpm check got past lint and typecheck but had 3 test failures with default workers. 'vitest run --maxWorkers=1' gave 200 passed, 1 skipped." },
    { "claim": "Player A fought round 1, result dialog shows 'Copy link', clicking it shows 'Copied'", "verdict": "works", "evidence": "Observed in an arena round 1 battle." },
    { "claim": "A second browser sees the replay and the neutral dialog at desktop and 390px wide", "verdict": "broken", "evidence": "The replay plays and the stranger dialog fits at both widths, but it names the wrong winner." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 console error from GET /api/rooms/null when the result dialog opens, for arena players and strangers." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the diff, the participant filter was removed from the query and the status check is done in code, so the description of the query change does not match." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-engine battle was available in the game." }
  ],
  "bugs": [
    { "title": "Stranger result dialog names the loser as winner", "steps": "Finish a room battle that Alice wins. Open its link as a new guest and skip to the result.", "expected": "'Alice won', matching the header", "actual": "'Bob won' (Result.tsx:97 has the names swapped)" },
    { "title": "'Watch again' clipped in the player's result dialog at 390px", "steps": "Finish an arena battle, view it at 390px wide and skip to the result.", "expected": "All dialog buttons visible, wrapping if needed", "actual": "'Watch again' spans -42px to 88px, cut off at the dialog's left edge (flex-wrap: nowrap under 600px in controls.css)" },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Open the result of an arena battle, or any battle as a stranger, with the console open.", "expected": "No room request and no console error", "actual": "GET /api/rooms/null returns 404 (Result.tsx:118 checks round instead of roomCode)" },
    { "title": "Copy link offered before the link is public", "steps": "In a live room battle, choose 'Watch on my own', then 'Skip to result'. Open the same URL as a new guest before live playback would have ended.", "expected": "No Copy link button yet, or a note that the link works once the battle ends", "actual": "The button is offered while the stranger gets 'This battle does not exist'" }
  ],
  "verdict": "request changes"
}
```
