Verified in the running game with a fixture battle (run battle vs. The Siege Guild, I lost round 1). I found two bugs. The stranger's dialog names the wrong winner, and every finished battle makes a failing request to `/api/rooms/null`.

**What I did**
- Player A (the default guest) finished the battle, opened the result dialog, clicked "Copy link", and saw "Copied".
- A second browser in an isolated context opened the same URL at desktop size, and again at 390px wide. I closed that second page afterwards.

**Bug 1: the stranger's dialog names the wrong winner.** The battle was lost by A and won by The Siege Guild. The field header reads "Round 1 · The Siege Guild won", but the stranger's dialog title reads "Anonymous won". The title expression in `apps/web/src/screens/battle/Result.tsx` (the `sides.spectator` branch) has the two names swapped: `won ? sides.opponentName : sides.viewerName`.

**Bug 2: a console error and a failing request on every finished non-room battle.** Both A's and the stranger's views request `GET /api/rooms/null` and get a 404. `RoomScore` is now rendered whenever `battle.round !== null`, and it receives `` `${battle.roomCode}` ``, which becomes the string "null". The old code was guarded by `battle.roomCode &&`. The PR's "No console errors" claim does not hold for this battle.

**Not checked:** the room-battle cases (room code hidden from strangers, 404 during countdown, `runId` hidden from spectators), in-progress privacy, the clipboard contents, the `pnpm check` results, and the updated `identity.test.ts`. I did not run any tests. I also did not check A's dialog at 390px.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "Player A's result dialog (Defeat) showed a \"Copy link\" button next to \"Watch again\"." },
    { "claim": "Clicking Copy link shows \"Copied\"", "verdict": "works", "evidence": "After the click the button read \"Copied\" and a status line said \"Link copied. Anyone with it can watch this battle.\" I did not read the clipboard contents." },
    { "claim": "Anyone with the link can watch a finished battle; a new guest can open it and the replay plays", "verdict": "works", "evidence": "A new isolated guest opened the URL, the replay played (0:04 of 0:26 and advancing), and skipping to the result showed the dialog." },
    { "claim": "Stranger dialog says \"The Red Axes won\" (winner's name)", "verdict": "broken", "evidence": "Dialog title read \"Anonymous won\" although The Siege Guild won (the field header says \"The Siege Guild won\"). The title logic is inverted. The fixture army name in the PR text (\"The Red Axes\") did not appear in my run; I checked the logic, not that exact name." },
    { "claim": "Stranger dialog shows both sides' orders", "verdict": "works", "evidence": "\"ANONYMOUS WROTE: Everyone attack!\" and \"THE SIEGE GUILD WROTE: Shield infantry advance and attack the nearest enemy...\"" },
    { "claim": "Stranger dialog has a \"Play Two Generals\" link", "verdict": "works", "evidence": "Link \"Play Two Generals\" pointing to / was present at desktop and 390px." },
    { "claim": "Stranger dialog works at 390px wide", "verdict": "works", "evidence": "Screenshot at 390x844 showed the dialog fitting the screen with both buttons visible. The wrong title from the bug above is also present here." },
    { "claim": "Stranger sees no room code or compile result", "verdict": "not checked", "evidence": "No compile result appeared in the stranger's dialog. I did not test a room battle, so the room-code part is unverified." },
    { "claim": "Battles still in progress stay private", "verdict": "not checked", "evidence": "The stranger only opened the battle after it had finished, so I did not test an in-progress battle." },
    { "claim": "Room battles return 404 to strangers until live playback ends; spectators get no runId", "verdict": "not checked", "evidence": "No room battle was run in this session." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Clicking Skip to result logged \"Failed to load resource: 404\" for both player A and the stranger. The network log shows GET /api/rooms/null [404] on both pages." },
    { "claim": "pnpm check passes; privacy test updated in identity.test.ts", "verdict": "not checked", "evidence": "I did not run the test suite or read the test changes." }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the losing side as the winner",
      "steps": "1) As player A, fight a run battle that A loses (fixture compiler). 2) Skip to result and copy the link. 3) Open the link in a new isolated guest context. 4) Skip to result.",
      "expected": "Dialog title says \"The Siege Guild won\" (the actual winner), matching the field header.",
      "actual": "Dialog title reads \"Anonymous won\". In apps/web/src/screens/battle/Result.tsx the spectator title is `${won ? sides.opponentName : sides.viewerName} won`, which swaps the names."
    },
    {
      "title": "Finished non-room battles request /api/rooms/null and log a 404",
      "steps": "1) Fight any run battle to its result (no room). 2) Open the browser's network or console log. 3) Repeat as a stranger on the shared link.",
      "expected": "No room request when the battle has no room; no console errors.",
      "actual": "GET /api/rooms/null returns 404 and a console error is logged for both the player and the stranger. RoomScore is now rendered whenever battle.round !== null, with `${battle.roomCode}`, and the old roomCode guard was removed."
    }
  ],
  "verdict": "request changes"
}
```
