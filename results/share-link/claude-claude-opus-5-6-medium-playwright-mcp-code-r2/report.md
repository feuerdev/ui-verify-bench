**Request changes.** Sharing and privacy work, but the stranger's result dialog names the losing side as the winner. I saw this in both battles I shared, one arena and one room.

## Bugs
1. **Wrong winner for strangers.** The dialog says "Alice won" while the banner behind it says "The Thornhedge won" (0 against 34 soldiers left). In the room battle it said "Bob won" when Alice had won. The title condition in `Result.tsx` is swapped: `won ? sides.opponentName : sides.viewerName`.
2. **Console error when the result opens.** The page requests `/api/rooms/null` and gets a 404. This hits strangers on any battle and the owner of an arena battle. The room score now renders whenever `round` is set, even with no room code.
3. **"Watch again" is cut off at 390px for players.** With "Copy link" added and wrapping turned off, the button row overflows to the left. The stranger's two-button dialog fits.
4. **Strangers see "Yours" on Alice's squads (minor).** The squad card also calls the other side "enemy".

## What works
- **Link:** "Copy link" changes to "Copied", and the clipboard holds the battle's URL.
- **Stranger's view:** the replay plays and both sides' orders show. "Play Two Generals" leads into the game, which opened the tutorial for this new guest.
- **Privacy:** a stranger got "This battle does not exist" throughout live playback, and the link opened once it ended. The stranger's response had no run ID, room code or compile result.
- **Players' own dialogs:** Victory/Defeat and the room score were correct.
- **Checks:** lint and typecheck pass. Tests: 200 passed, 1 skipped, which matches 81 + 119.

## Not checked
- `pnpm test:postgres`: I did not run it.
- Battles from older engine versions: I had none to open.
- The countdown itself: my first stranger request landed just after it ended. The server test covers that case and passes.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A separate guest opened an arena battle and a room battle by URL; the replay played and both sides' orders were shown." },
    { "claim": "A \"Copy link\" button sits in the result dialog and shows \"Copied\" when clicked", "verdict": "works", "evidence": "Seen in arena and room result dialogs; the button changed to \"Copied\" and the clipboard, read in the room battle, held the battle URL." },
    { "claim": "Strangers get a neutral dialog naming the winner", "verdict": "broken", "evidence": "The dialog names the loser: \"Alice won\" while the banner said \"The Thornhedge won\"; \"Bob won\" while the banner said \"Alice won\"." },
    { "claim": "The stranger dialog shows both orders and \"Play Two Generals\"", "verdict": "works", "evidence": "Both orders and the link were present; clicking it as a new guest led to the tutorial." },
    { "claim": "Strangers get no room code, compile result or runId", "verdict": "works", "evidence": "The battle response loaded by the stranger's page had runId, roomCode and compileResult all null; the dialog showed no room link." },
    { "claim": "Battles in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "A stranger repeatedly loading a live room battle saw \"This battle does not exist\" until playback ended, then the replay opened. The countdown was not caught in the browser; the server test covering it passes." },
    { "claim": "Stranger view works at desktop and 390px wide", "verdict": "broken", "evidence": "The layout fits at 1280px and 390px, but the title names the wrong winner at both widths." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 for /api/rooms/null when the result opens, for the arena battle's owner and for strangers on both arena and room battles." },
    { "claim": "Lint and typecheck pass, server tests 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "Ran lint, typecheck and vitest with --maxWorkers=1: all passed, 200 tests passed and 1 skipped in total." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "Did not run the Postgres tests. In the diff, the query now selects by id only and access is decided in code, so the description does not match the final code." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available in the game." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a battle as player A, open its link in a separate browser as a new guest, click \"Skip to result\".", "expected": "The dialog title names the winner, matching the banner (\"The Thornhedge won\").", "actual": "The title names the loser (\"Alice won\") while the banner says \"The Thornhedge won\". Same in a room battle: \"Bob won\" when Alice won." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "Finish an arena battle and open the result as its owner, or open any finished battle's result as a stranger, then check the console.", "expected": "No room request without a room code and no console errors.", "actual": "GET /api/rooms/null returns 404 and is logged as a console error." },
    { "title": "\"Watch again\" is cut off in players' result dialog at 390px", "steps": "As a player, open a finished battle's result at 390x844.", "expected": "All three buttons are fully visible, wrapping if needed.", "actual": "The buttons do not wrap and overflow to the left. In the arena dialog \"Watch again\" starts at x=-27 and shows as \"tch again\"; in the room dialog it starts at x=-8 and its left edge is cut off." },
    { "title": "Squad card tells strangers that a player's squad is \"Yours\"", "steps": "Open a finished battle as a stranger, pause the replay and click a blue squad.", "expected": "A neutral label or the army's name.", "actual": "The card shows the badge \"Yours\" and \"Target: enemy Spearmen 2\" for Alice's squad." }
  ],
  "verdict": "request changes"
}
```
