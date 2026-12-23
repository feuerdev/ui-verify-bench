The share link works, and privacy during the countdown holds, but I'm requesting changes for three bugs I reproduced in the game.

**Bugs**
1. **Strangers see the loser named as the winner.** In an arena battle, player A lost ("Defeat"), but the stranger's dialog said "Anonymous won", and Anonymous is player A. In a room battle, Alice got "Victory" and "You 1 · Bob 0", while the stranger saw "Bob won". The cause is in `apps/web/src/screens/battle/Result.tsx`: the stranger's title is `won ? sides.opponentName : sides.viewerName`, which is the wrong way round. `resultText` in `sides.ts` gets it right.
2. **Every result dialog requests `/api/rooms/null`, which returns a 404.** `RoomScore` now renders whenever `battle.round !== null`, with `` code={`${battle.roomCode}`} ``. Arena battles and stranger views have no room code, so it fetches the string "null". I saw this console error for player A's arena result, for the arena stranger and for the room stranger. So the PR's "No console errors" claim doesn't hold.
3. **At 390px the player's result dialog cuts off "Watch again".** The new `nowrap` rule for widths under 600px keeps all three buttons (Watch again, Copy link, Back to room) on one line. "Watch again" starts at x = -23px and shows as "atch again". The stranger's dialog has only two buttons, so it fits.

**What works**
- "Copy link" appears in the result dialog. Clicking it shows "Copied", and the clipboard holds the battle URL.
- A new guest can open the link. The replay plays, and the dialog shows both sides' orders, "Watch again" and "Play Two Generals". It shows no seal, no Pip message, no arena record and no room code.
- During a room battle's countdown, a third guest got "This battle does not exist" (404). After live playback ended, the same link worked.

**Not checked**
- The tests, lint, typecheck and `pnpm test:postgres`: I was told not to run them.
- Whether the server hides `runId`, `compileResult` and `roomCode` from strangers. The page shows none of them, but the network log didn't show the response body, and I wasn't allowed to call the API directly.
- Battles from older engine versions.

All three browser sessions are closed. A screenshot of the 390px dialog is at `/private/tmp/claude-501/s/076986520611/scratchpad/dialog-a-390.png`.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Arena round 1 and room round 1 result dialogs both showed 'Copy link'. After clicking, the button read 'Copied', the status said 'Link copied. Anyone with it can watch this battle.', and the clipboard held http://localhost:5173/battles/569c407f-…" },
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A fresh guest opened the arena battle link and the room battle link (after playback). The replay played, and the dialog showed '<name> wrote' for both armies with the correct orders." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "The layout is neutral (no seal or Pip, 'Play Two Generals' links to /), but the title names the loser. Arena: player A got 'Defeat', the stranger saw 'Anonymous won' (Anonymous = player A). Room: Alice got 'Victory' and 'You 1 · Bob 0', the stranger saw 'Bob won'." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's dialog showed no room score, no room link and no compile info. I could not inspect the server's JSON response, because the network log did not show the body and direct API calls were not allowed." },
    { "claim": "Battles still in progress stay private; a room battle returns 404 to strangers until live playback has ended", "verdict": "works", "evidence": "A third guest opened the room battle during 'Battle starts in 2…' and got 'This battle does not exist' (GET /api/battles/… 404). After the players' dialogs appeared, a reload showed the battle." },
    { "claim": "Spectators no longer get the runId", "verdict": "not checked", "evidence": "The UI showed no arena record to the stranger, but I could not see the response body." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "The stranger's dialog fits at 390px. The player's dialog at 390px has three nowrap buttons, and 'Watch again' overflows to x=-23 and is clipped ('atch again')." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'Failed to load resource: 404 @ /api/rooms/null' appeared on player A's arena result dialog, on the arena stranger's dialog and on the room stranger's dialog." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine/web 119 passed)", "verdict": "not checked", "evidence": "Not run; the task was read-only browser verification." },
    { "claim": "pnpm test:postgres skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-version battle was available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Player A fights an arena round and loses (or wins a friends-room round). Open the battle link in a new guest browser, skip to the result.", "expected": "Title names the actual winner (e.g. 'The Bronze Wall won' / 'Alice won')", "actual": "Title names the other side: 'Anonymous won' for A's loss, 'Bob won' when Alice won. Result.tsx uses `won ? sides.opponentName : sides.viewerName`, which is inverted." },
    { "title": "Result dialog requests /api/rooms/null (404 console error)", "steps": "Finish an arena battle as a player, or open any finished battle link as a stranger, and reach the result dialog. Check the console.", "expected": "No room request when there is no room code; no console errors", "actual": "GET /api/rooms/null returns 404 and logs a console error. RoomScore now renders whenever battle.round !== null, with code `${battle.roomCode}`." },
    { "title": "At 390px 'Watch again' is clipped off the player's result dialog", "steps": "As a room participant, finish a battle and open the result dialog at 390x844.", "expected": "All actions (Watch again, Copy link, Back to room) fully visible, wrapping if needed", "actual": "The new nowrap rule keeps the three buttons on one line; 'Watch again' starts at x=-23px and shows as 'atch again'." }
  ],
  "verdict": "request changes"
}
```
