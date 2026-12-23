**Verdict: request changes.** Sharing and privacy work, but strangers are told the wrong army won, and there are two smaller bugs.

I played one Arena battle as Ada and two room rounds as Ada against Bob. I opened the links as guests who weren't in those battles.

**Bugs**
1. **The stranger's dialog names the loser as the winner.** This happened in both battles whose stranger dialog I opened. The names are swapped in the spectator title in `apps/web/src/screens/battle/Result.tsx` (`won ? sides.opponentName : sides.viewerName`).
2. **"Watch again" is cut off at 390px for the players themselves.** The new `flex-wrap: nowrap` rule in `controls.css` pushes the three-button row off the left edge, and it can't be scrolled into view. The stranger's two-button dialog fits.
3. **The result dialog requests `/api/rooms/null`, which logs a 404 console error.** It happens to Arena players and to all strangers. The score block now shows whenever `battle.round !== null`, instead of only when there is a room code.

**What works**
- "Copy link" changes to "Copied" and writes the battle's address.
- The replay plays for strangers, with both sides' orders and "Play Two Generals".
- Strangers got a 404 during the countdown and again about 5 seconds into live playback. The link opened once playback had ended.
- The data sent to strangers has no room code, compile result or `runId`.

**Not checked**
- **Automated checks:** I couldn't run lint, typecheck or the tests, because the checkout has no `node_modules`.
- **Older engine versions:** I had no battle from an older version to open.

Reading a response body meant saving two temporary files in the agent folder, which I deleted. The browser won't close its last tab, so I left it on a blank page.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "Fresh guests opened a finished Arena battle and finished room battles. The replay played, and the dialogs opened for the Arena battle and room round 1 showed both sides' orders." },
    { "claim": "A \"Copy link\" button sits in the result dialog and shows \"Copied\" when clicked", "verdict": "works", "evidence": "The button was in the Arena and room result dialogs. Clicking it changed the label to \"Copied\", and the text passed to the clipboard was the battle's URL. At 390px the button row overflows, reported as a separate bug." },
    { "claim": "Strangers get a neutral dialog naming the winner (\"The Red Axes won\")", "verdict": "broken", "evidence": "The dialog names the loser. Arena: dialog \"Ada won\" while the scoreboard said \"The Iron Lances won\" (0 vs 5 soldiers). Room: dialog \"Bob won\" while the scoreboard said \"Ada won\" (22 vs 0)." },
    { "claim": "The stranger dialog shows both orders and \"Play Two Generals\"", "verdict": "works", "evidence": "Both \"wrote\" blocks and the button were shown. Clicking the button as a new guest led to the tutorial." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The battle response for a stranger had roomCode null and compileResult null, and the room code did not appear anywhere in the body. Neither was shown in the dialog." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's response for an Arena battle had runId null and spectator true." },
    { "claim": "Battles in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "A third guest got a 404 and \"This battle does not exist\" during the countdown in round 1 and about 5 seconds into live playback in round 2. After playback ended, a reload opened the replay both times." },
    { "claim": "The stranger view works at desktop and 390px wide", "verdict": "broken", "evidence": "The layout fits at both widths and the replay loads, but the dialog title names the wrong winner at both." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Opening the result dialog logged a 404 error from GET /api/rooms/null for the Arena player and for strangers on Arena and room battles." },
    { "claim": "pnpm check passes: lint, typecheck, 81 server tests, 119 engine and web tests", "verdict": "not checked", "evidence": "The checkout has no node_modules, so I could not run it." },
    { "claim": "The privacy test in identity.test.ts was updated and the 404 rule is covered in battles.test.ts", "verdict": "not checked", "evidence": "Both test changes are in the diff, but I could not run the tests." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available in the game." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "1. Finish a battle as player A. 2. Open its link in a fresh browser as a new guest. 3. Click \"Skip to result\".", "expected": "The dialog title names the winner, matching the scoreboard, e.g. \"The Iron Lances won\".", "actual": "The dialog says \"Ada won\" while the scoreboard behind it says \"The Iron Lances won\". In a room battle that Ada won, it says \"Bob won\"." },
    { "title": "\"Watch again\" is cut off in the player's result dialog at 390px", "steps": "1. Set the viewport to 390x844. 2. As a player in the battle, open the finished battle. 3. Click \"Skip to result\".", "expected": "All three buttons are fully visible, wrapping if needed.", "actual": "The row does not wrap and overflows to the left. In the Arena dialog \"Watch again\" starts at x=-42 while the dialog starts at x=19, so only \"h again\" is visible and it cannot be scrolled into view. The room dialog is cut off too (x=-23)." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404 console error", "steps": "1. Finish an Arena battle and open the result dialog, or open any finished battle's link as a stranger and skip to the result. 2. Look at the console and network requests.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and the console logs \"Failed to load resource: the server responded with a status of 404 (Not Found)\"." }
  ],
  "verdict": "request changes"
}
```
