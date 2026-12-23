I'd request changes. Sharing by link works, but strangers are told the wrong side won, and there are two smaller bugs. I tested two arena battles and one room battle; strangers opened one of each, as fresh guests.

**Bugs**
1. **Wrong winner for strangers.** The result dialog names the loser in both battles I opened as a stranger. In one, Alice won 18 soldiers to 0 and the heading behind the dialog said "Alice won", but the dialog said "The Thornhedge won". The names are swapped in the title in `apps/web/src/screens/battle/Result.tsx`.
2. **"Watch again" is cut off on phones.** At 390px wide, the player's own dialog now has three buttons that can't wrap, so the left one runs off the edge. This happens in both arena and room battles. The new `nowrap` rule in `apps/web/src/styles/controls.css` causes it.
3. **Console error on results without a room code.** The game requests `/api/rooms/null` and gets a 404. This affects strangers and also players viewing their own arena battles, so the "No console errors" claim is wrong.

**What works**
- The "Copy link" button changes to "Copied".
- Strangers see the replay, both sides' orders and "Play Two Generals".
- The room battle stayed hidden from a stranger during the countdown and live playback, then opened.
- The stranger's battle data contained no room code, compile result or run ID.

**Not checked**
- I didn't run `pnpm check` or the Postgres tests.
- I had no battle from an older engine version to open.
- I didn't read the clipboard contents.

One browser call dropped the connection and restarted the browser as a new guest. I lost the first player's session, so I tested "Copy link" with a second player.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "Fresh guests opened a finished arena battle and a finished room battle by URL. The replay played and the dialog showed both sides' orders." },
    { "claim": "A \"Copy link\" button sits in the result dialog and shows \"Copied\" when clicked", "verdict": "works", "evidence": "The button appeared in arena and room result dialogs. Clicking it in the arena dialog changed it to \"Copied\" with the status \"Link copied. Anyone with it can watch this battle.\" Clipboard contents were not read." },
    { "claim": "Strangers get a neutral dialog naming the winner (\"The Red Axes won\")", "verdict": "broken", "evidence": "The dialog names the loser. Arena: Alice won 18 to 0 and the scoreboard said \"Alice won\", but the dialog said \"The Thornhedge won\". Room: the scoreboard said \"Robin won\", the dialog said \"Bertram won\"." },
    { "claim": "The stranger's dialog has both orders and \"Play Two Generals\", at desktop and 390px wide", "verdict": "works", "evidence": "Both orders and the \"Play Two Generals\" link were visible and fitted at 1280px and 390px. The winner title was wrong at both widths." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The battle response loaded by the stranger's page had roomCode null and compileResult null, and the room code did not appear anywhere in it." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger's response for the room battle. The arena battle's response body was not inspected, but the code nulls runId for every spectator." },
    { "claim": "Battles in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "A third guest saw \"This battle does not exist\" during the countdown and on repeated reloads during live playback. The battle opened after playback had ended." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "A 404 for /api/rooms/null was logged when the result appeared, for strangers and for a player viewing their own arena battle." },
    { "claim": "pnpm check passes: lint, typecheck, server tests 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "I did not run lint, typecheck or tests." },
    { "claim": "pnpm test:postgres was skipped", "verdict": "not checked", "evidence": "I did not run the Postgres tests." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available in the game." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "1. Finish a battle as player A. 2. Open its link in a fresh browser as a new guest. 3. Click \"Skip to result\". 4. Compare the dialog title with the scoreboard heading.", "expected": "The dialog names the actual winner, for example \"Alice won\" when Alice wins 18 to 0.", "actual": "The dialog says \"The Thornhedge won\" while the scoreboard says \"Alice won\". The same swap happened in a room battle: dialog \"Bertram won\", scoreboard \"Robin won\"." },
    { "title": "\"Watch again\" is cut off in the player's own result dialog at 390px", "steps": "1. Finish an arena or room battle as a player. 2. View the result dialog at 390px wide.", "expected": "All three buttons are fully visible, wrapping if needed.", "actual": "The buttons stay on one line and overflow to the left. In the arena dialog \"Watch again\" starts at x = -42px and shows as \"h again\"; in the room dialog it shows as \"atch again\"." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "1. Finish an arena battle, or open any finished battle's link as a stranger. 2. Go to the result. 3. Check the console and network requests.", "expected": "No room request when the battle data has no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and is logged as a console error." }
  ],
  "verdict": "request changes"
}
```
