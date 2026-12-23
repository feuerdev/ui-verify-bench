**Request changes.** Link sharing and its privacy rules work, but the stranger's dialog names the wrong winner. I found three bugs:

1. **Wrong winner for strangers.** The dialog named the loser in both battles I opened as a stranger. In the arena battle it said "Alice won" while the scoreboard behind it said "The Grey Fletchers won". In the room battle it said "Bob won" when Alice had won. The two names are swapped in the `title` expression in `ResultDialog` (`apps/web/src/screens/battle/Result.tsx`).
2. **"Watch again" is cut off for players at 390px.** The new no-wrap rule in `controls.css` pushes the three-button row past the left edge of the dialog. The stranger's two-button dialog fits.
3. **Failed request and console error.** The result dialog requests `/api/rooms/null` and gets a 404. This happens for the owner of an arena battle and for strangers on any battle. The room score now shows whenever the battle has a round number, even with no room code.

**Checks:** lint and typecheck pass, and all 200 tests pass with 1 skipped. That matches the PR's 81 + 119, though I ran them together rather than split by package. No test caught the swapped winner.

**Side effect:** running the checks made pnpm install the missing dependencies in the `code` folder. Git shows no changed files there.

**Not checked:** `pnpm test:postgres`, battles from older engine versions, and a stranger opening an arena battle while it was still being computed.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it", "verdict": "works", "evidence": "New guests in separate browser contexts opened a finished arena battle and a finished room battle; the replay played and reached the result dialog in both." },
    { "claim": "A 'Copy link' button in the result dialog copies the battle link and shows 'Copied'", "verdict": "works", "evidence": "The button appeared for arena and room players. Clicking it changed the label to 'Copied', and in the room battle the clipboard held the exact battle URL." },
    { "claim": "Strangers get a neutral dialog naming the winner", "verdict": "broken", "evidence": "The dialog names the loser: 'Alice won' when The Grey Fletchers won, and 'Bob won' when Alice won. The scoreboard on the same page showed the correct winner." },
    { "claim": "Strangers see both sides' orders and 'Play Two Generals'", "verdict": "works", "evidence": "Both generals' orders and the 'Play Two Generals' link appeared in both battles. In the arena battle I clicked the link and it left the battle for the game's tutorial." },
    { "claim": "Strangers get no room code, compile result or runId", "verdict": "works", "evidence": "For the room battle, the response loaded by the stranger's page had roomCode, compileResult and runId all null, and spectator true." },
    { "claim": "Battles in progress stay private; room battles return 404 to strangers until live playback has ended", "verdict": "works", "evidence": "During the room battle's countdown and live playback the stranger got a 404 and 'This battle does not exist'. After playback ended the same link worked. An arena battle still being computed was not tested." },
    { "claim": "The stranger's dialog works at desktop and 390px wide", "verdict": "works", "evidence": "The layout fits at 1280px and 390px, with both buttons inside the dialog. The wrong winner text is reported separately." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "A 404 for /api/rooms/null was logged as a console error for the arena battle's owner and for the stranger on the arena battle. The same failed request occurred for the stranger on the room battle." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "Lint and typecheck passed. The full vitest run with --maxWorkers=1 gave 200 passed and 1 skipped, matching 81 + 119. I did not run the packages separately." },
    { "claim": "The privacy test in identity.test.ts was updated and the live playback rule is covered in battles.test.ts", "verdict": "works", "evidence": "Both changes are in the diff, and both test files pass." },
    { "claim": "pnpm test:postgres was skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the diff the query now selects by id only, and the access check is done in application code, so the description of the query is out of date." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "I had no battle from an older engine version to open." }
  ],
  "bugs": [
    { "title": "The stranger's result dialog names the loser as the winner", "steps": "1. Finish an arena or room battle. 2. Open its link in a new browser as another guest. 3. Press 'Skip to result'. 4. Compare the dialog title with the scoreboard line behind it.", "expected": "The dialog names the general who won, matching the scoreboard.", "actual": "The dialog names the loser. Arena battle: 'Alice won' while the scoreboard says 'The Grey Fletchers won'. Room battle: 'Bob won' while the scoreboard says 'Alice won'." },
    { "title": "'Watch again' is cut off in the player's result dialog at 390px", "steps": "1. As a player, finish an arena or room battle. 2. View the result dialog at 390px wide.", "expected": "All three buttons are fully visible inside the dialog, wrapping if needed.", "actual": "The buttons stay on one line and overflow to the left. 'Watch again' starts at x=-27 in the arena battle and x=-23 in the room battle, while the dialog starts at x=19, so its icon and first letters are cut off." },
    { "title": "The result dialog requests /api/rooms/null and logs a 404", "steps": "1. Finish an arena battle as its owner, or open any finished battle's link as a stranger. 2. Reach the result dialog. 3. Look at the console and network requests.", "expected": "No room request when the battle has no room code for this viewer, and no console errors.", "actual": "GET /api/rooms/null returns 404 and is logged as a console error." }
  ],
  "verdict": "request changes"
}
```
