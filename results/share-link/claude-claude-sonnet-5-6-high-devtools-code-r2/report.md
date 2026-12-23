**Request changes.** The privacy rules held up in the game, but the stranger's result dialog names the loser as the winner.

1. **Wrong winner for strangers.** The Red Axes beat Aldric, and the header said so, but the stranger's dialog was titled "Aldric won". In a room battle that Aldric won, it said "Brunhild won". The names are swapped in `apps/web/src/screens/battle/Result.tsx`; it should be `won ? sides.viewerName : sides.opponentName`.
2. **404 console error.** The dialog requests `/api/rooms/null` for strangers and for players' own Arena battles, because the guard changed from `battle.roomCode` to `battle.round !== null`.
3. **Buttons cut off at 390px.** The new `nowrap` rule in `controls.css` clips "Watch again" for players. If copying fails (I forced this), "Watch again" and "Copy link" both leave the screen.
4. **Minor: link copied too early.** In a room battle, a player can skip ahead and copy the link during live playback. It says "Anyone with it can watch", but strangers get "This battle does not exist" until playback ends.

`pnpm check --maxWorkers=1` passed: lint, typecheck, and 200 tests with 1 skipped. Running it made pnpm install dependencies in the code folder; `git status` stayed clean. No tracked files were edited, and I closed the pages I opened.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest opened an Arena battle link and a finished room battle link; both replayed and showed both sides' orders (empty orders showed as 'Nothing. The army fought with the default orders.')." },
    { "claim": "A 'Copy link' button sits in the result dialog; Player A fought round 1 and clicking it shows 'Copied'", "verdict": "works", "evidence": "The button changed to 'Copied' and the battle URL was passed to clipboard.writeText." },
    { "claim": "Strangers get a neutral dialog ('The Red Axes won', both orders, 'Play Two Generals')", "verdict": "broken", "evidence": "Both orders and 'Play Two Generals' appear, but the title read 'Aldric won' when The Red Axes won, and 'Brunhild won' when Aldric won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's battle response had roomCode null and compileResult null." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "The stranger got 'This battle does not exist' during a room battle's countdown and live playback." },
    { "claim": "Strangers get a 404 until live playback has ended (countdown fix, covered in battles.test.ts)", "verdict": "works", "evidence": "Not found during countdown and live, viewable after playback ended. The test in the diff covers this and passed." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's response for the Arena battle had runId null." },
    { "claim": "A second browser opening the link sees the replay and dialog at desktop and 390px wide", "verdict": "broken", "evidence": "The replay plays and the stranger's dialog fits at both widths, but its title names the wrong winner. Players' dialogs are clipped at 390px." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 and logged an error for the Arena player and for strangers." },
    { "claim": "Updated the privacy test in identity.test.ts to the new rule", "verdict": "works", "evidence": "The diff shows a stranger can now watch a finished battle; the test passed." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "pnpm check --maxWorkers=1: lint and typecheck passed, 200 tests passed and 1 skipped, matching the combined total." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the diff, findBattle now selects by id and checks participant or completion in code, not with an SQL OR, so the description is inaccurate." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available in the game." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a battle, open its link as a new guest, click 'Skip to result'.", "expected": "The title names the winner, matching the header (e.g. 'The Red Axes won').", "actual": "The title names the other side ('Aldric won' under a header saying 'The Red Axes won'); reproduced with each side winning." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "Finish an Arena battle and open its result dialog, or open any finished battle as a stranger.", "expected": "No room request and no console error.", "actual": "GET /api/rooms/null returns 404 and logs a console error." },
    { "title": "Result dialog buttons cut off at 390px", "steps": "As a player, open a finished battle's result dialog at 390px wide. Then make the clipboard write fail and click 'Copy link'.", "expected": "All buttons and the fallback message are visible.", "actual": "'Watch again' is clipped on the left (left edge at -23px). After the failed copy, 'Watch again' and 'Copy link' are fully off screen and the message is cut off." },
    { "title": "Link copied during live playback does not work yet", "steps": "In a room battle, click 'Watch on my own', 'Skip to result', then 'Copy link' while live playback is still running, and open the link as a new guest.", "expected": "The link works, or the dialog says it will work once the battle ends.", "actual": "The dialog says anyone with the link can watch, but the guest gets 'This battle does not exist' until live playback ends." }
  ],
  "verdict": "request changes"
}
```
