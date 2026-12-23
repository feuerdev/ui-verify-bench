I recommend **requesting changes**. Sharing by link works, but I found three bugs in the game.

1. **The stranger's dialog names the loser as the winner.** In the arena battle, the page header said "The Grey Fletchers won" while the dialog said "Anonymous won". In the room battle, Alice won and the dialog said "Bob won". The cause is the swapped names in the title at `apps/web/src/screens/battle/Result.tsx:97`.
2. **"Watch again" is cut off at 390px for the player who fought.** With three buttons in a row, its left edge sat at -42px. The cause is the new `flex-wrap: nowrap` rule in `apps/web/src/styles/controls.css`.
3. **The result dialog requests `/api/rooms/null`, gets a 404 and logs a console error.** I saw this for the arena player and for strangers on both arena and room battles. The condition changed from `battle.roomCode` to `battle.round !== null` (`Result.tsx:118`). This contradicts "No console errors".

The privacy side held up: a third guest got "This battle does not exist" during the room countdown. Once playback was over, the response they received had `runId`, `roomCode` and `compileResult` all null.

`pnpm check` passed with 200 tests and 1 skipped, which matches 81 + 119. Running it installed dependencies in the checkout; `git status` stayed clean. I closed the pages I opened.

I also saw Alice's room score read "You 0 · Bob 0" under "Victory" just as live playback ended. A later look showed 1 · 0. I didn't establish whether this PR causes it, so I haven't listed it as a bug.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A separate guest opened an arena link and a room battle link; the replay ran and both sides' orders were shown." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "Clicked it as player A: label changed to 'Copied' with status 'Link copied. Anyone with it can watch this battle.' I did not read the clipboard contents." },
    { "claim": "Strangers get a neutral dialog ('The Red Axes won', both orders, 'Play Two Generals')", "verdict": "broken", "evidence": "Layout, orders and button are there, but the title names the loser: 'Anonymous won' when The Grey Fletchers won, and 'Bob won' when Alice won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The response the stranger's page received had roomCode null and compileResult null." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "A third guest got 'This battle does not exist' during the room battle countdown, including after a reload. I did not retry mid-playback after the countdown ended." },
    { "claim": "Room battles are 404 for strangers until live playback has ended", "verdict": "works", "evidence": "404 during the countdown; the same link loaded after playback had finished." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the spectator's room battle response, but a room battle has no run to begin with. For the arena battle I only saw that no arena record was shown; I did not inspect its response." },
    { "claim": "Privacy test in identity.test.ts updated to the new rule", "verdict": "works", "evidence": "The diff shows the update, and the test suite passes." },
    { "claim": "pnpm check passes: lint, typecheck, server 81 (1 skipped), engine and web 119", "verdict": "works", "evidence": "Lint and typecheck passed; 200 tests passed and 1 skipped in total. I ran it without --maxWorkers=1 and did not split the count by package." },
    { "claim": "Player A fought round 1, result dialog shows 'Copy link', clicking shows 'Copied'", "verdict": "works", "evidence": "Reproduced in an arena run." },
    { "claim": "A second browser sees the replay and dialog at desktop and 390px wide", "verdict": "broken", "evidence": "The replay and dialog render and fit at both widths, but the winner in the title is wrong. At 390px the owner's dialog also clips 'Watch again'." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 from GET /api/rooms/null when the result dialog opens." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run Postgres tests. In the diff, the query now selects by id alone and the access rule is applied in code, so the description of the query is inaccurate." },
    { "claim": "A battle from older engine versions shows no orders to anyone", "verdict": "not checked", "evidence": "No older-engine battle was available in the game." }
  ],
  "bugs": [
    { "title": "Spectator dialog names the loser as the winner", "steps": "Finish a battle, open its link as another guest, click 'Skip to result'.", "expected": "The title names the winning side, matching the page header.", "actual": "The title names the other side, e.g. 'Anonymous won' under the header 'The Grey Fletchers won'." },
    { "title": "'Watch again' is clipped off-screen at 390px", "steps": "At 390px width, fight an arena battle and open the result dialog.", "expected": "All three buttons are fully visible.", "actual": "'Watch again' starts at x = -42px and only 'h again' is visible." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Open the result dialog of an arena battle as its player, or of any shared battle as a stranger, with the console open.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
