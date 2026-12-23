I'd request changes: sharing by link works and live battles stay private, but strangers are told the wrong side won. I fought one arena battle and one room duel, and opened both links as new guests.

**Bugs**
1. **Wrong winner for strangers.** The dialog names the loser in both battles I opened. In `Result.tsx`, the spectator title has the two names swapped (`won ? sides.opponentName : sides.viewerName`).
2. **Buttons cut off at 390px for players.** The new "Copy link" button makes a third button in the row, and the new `flex-wrap: nowrap` rule stops it wrapping. "Watch again" runs off the left edge of the dialog.
3. **Console 404 when a result opens.** The dialog requests `/api/rooms/null` for arena battles and for every stranger. `RoomScore` now shows whenever `battle.round !== null`, even when there is no room code.

**What I couldn't check**
- I didn't run the lint, typecheck or test commands, or the Postgres test.
- I had no battle from an older engine version to open.
- The browser blocked reading the clipboard, so I saw "Copied" but not the copied text. I opened the links by their address instead.

To inspect the stranger's response, I briefly saved it to a file in the `agent` folder, then deleted it. I changed nothing in the repository, and all the pages I opened are closed.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "New guests opened a finished arena battle and a finished room duel by URL. The replay played and the dialog showed both sides' orders." },
    { "claim": "A \"Copy link\" button sits in the result dialog and shows \"Copied\" when clicked", "verdict": "works", "evidence": "Seen in the arena and room result dialogs; the label changed to \"Copied\" after clicking. Clipboard contents could not be read (permission denied). At 390px the added button causes a layout bug, listed separately." },
    { "claim": "Strangers get a neutral dialog naming the winner, with both orders and \"Play Two Generals\"", "verdict": "broken", "evidence": "Both orders and \"Play Two Generals\" are there, but the title names the loser: \"Ada won\" while the scoreboard said \"The Thornhedge won in overtime\", and \"Cleo won\" while the scoreboard said \"Bob won\"." },
    { "claim": "Strangers get no room code or compile result, and no runId", "verdict": "works", "evidence": "The stranger's response for the room duel had roomCode, compileResult and runId all null, and the room code appeared nowhere in it. That duel has no run, so runId being hidden for an arena battle was only confirmed in the code." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "A stranger opening the room duel twice during live playback got a 404 and \"This battle does not exist\". After playback ended, the same link worked." },
    { "claim": "The stranger's replay and dialog work at desktop and 390px wide", "verdict": "broken", "evidence": "The layout fits at both widths and the replay plays, but the dialog names the wrong winner at both." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Opening the result dialog logged a 404 for GET /api/rooms/null, for the arena battle's owner and for strangers on both battles." },
    { "claim": "pnpm check passes: lint, typecheck, server tests 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "I did not run the commands." },
    { "claim": "Privacy tests in identity.test.ts and battles.test.ts were updated", "verdict": "works", "evidence": "Both changes are in the diff: finished battles are watchable by others, and a 404 is expected until playback ends. I did not run the tests." },
    { "claim": "pnpm test:postgres was skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run it. In the final diff the query selects by id only and the access check is in application code, so the description is out of date." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available." }
  ],
  "bugs": [
    { "title": "The stranger's result dialog names the loser as the winner", "steps": "1. Finish a battle as a player. 2. Open its /battles/<id> link in a new guest browser. 3. Skip to the result or let the replay finish. 4. Compare the dialog title with the scoreboard.", "expected": "The dialog names the actual winner, e.g. \"The Thornhedge won\" or \"Bob won\".", "actual": "The dialog says \"Ada won\" while the scoreboard says \"The Thornhedge won in overtime\". In the room duel it says \"Cleo won\" while the scoreboard says \"Bob won\"." },
    { "title": "\"Watch again\" is cut off in the player's result dialog at 390px", "steps": "1. As a player, open your finished battle at 390px wide. 2. Skip to the result. 3. Look at the button row.", "expected": "All three buttons are fully visible, wrapping if needed.", "actual": "The row does not wrap and overflows to the left. In the arena dialog \"Watch again\" starts at x=-42 while the dialog starts at x=19, so only \"h again\" is visible. In the room dialog it starts at x=-23." },
    { "title": "The result dialog requests /api/rooms/null and logs a 404", "steps": "1. Finish an arena battle as its owner, or open any finished battle as a stranger. 2. Reach the result dialog. 3. Check the console and network requests.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and a console error is logged." }
  ],
  "verdict": "request changes"
}
```
