I request changes. The shared-link dialog names the wrong winner, and the spectator page also fires a request that returns 404.

I played one arena round as Player A and lost to the mercenary army, The Thornhedge. I then opened the battle link in a second browser context, which counts as a new guest. I did not check 390px width, the private in-progress battle, the room-battle 404 during the countdown, or the older-engine case. Page 1 is still open because the tool won't close the last page.

**Bugs**
- **Wrong winner in the stranger's dialog.** The dialog said "Anonymous won", but the page header said "Round 1 · The Thornhedge won" and the score was 0–36 against Player A. In `Result.tsx` the spectator title is `won ? opponentName : viewerName`, which is inverted. The PR describes "The Red Axes won", so it likely only checked a battle where army 0 lost.
- **Request to `/api/rooms/null`.** The spectator page requested `GET /api/rooms/null` and got a 404. In `Result.tsx`, `RoomScore` is now rendered whenever `battle.round !== null`, with `code={`${battle.roomCode}`}`. A spectator's `roomCode` is null, so the code becomes the string "null". The dialog showed no room score, but the PR's "no console errors" claim is false: this is the console 404 on the stranger's page.

**What worked**
- "Copy link" appears in the result dialog, and clicking it changes the button to "Copied" with the status text "Link copied. Anyone with it can watch this battle."
- The stranger could open the finished battle and the replay played.
- The stranger's dialog showed both sides' orders and a "Play Two Generals" link. It showed no room code and no compile result.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "After my round 1 loss the dialog had Copy link. Clicking it changed it to 'Copied' with status 'Link copied. Anyone with it can watch this battle.'" },
    { "claim": "A stranger (new guest) opening the link can watch the finished battle, with a replay", "verdict": "works", "evidence": "The isolated-context guest got a 200 from /api/battles/<id> and the replay rendered, with the header 'Round 1 · The Thornhedge won'." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\"), both orders, \"Play Two Generals\"", "verdict": "broken", "evidence": "The dialog showed both orders and the 'Play Two Generals' link, but the title said 'Anonymous won' while the replay header and score (0-36) showed The Thornhedge won. The winner is inverted when army 0 loses." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The spectator dialog showed neither a room code nor a compile result. It did fire a bad request, GET /api/rooms/null -> 404 (see bug 2)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "The spectator page logged a 404 for /api/rooms/null." },
    { "claim": "Works at 390px wide", "verdict": "not checked", "evidence": "I did not resize and check the mobile width." },
    { "claim": "Battles still in progress stay private", "verdict": "not checked", "evidence": "I did not open an in-progress battle as a stranger." },
    { "claim": "A room battle stays 404 for strangers until live playback has ended; spectators do not get runId", "verdict": "not checked", "evidence": "I did not test rooms, and I did not call the API to inspect runId." },
    { "claim": "pnpm check results and the skipped postgres test", "verdict": "not checked", "evidence": "I did not run the test suites. This was a read-only browser verification." }
  ],
  "bugs": [
    {
      "title": "Spectator result dialog names the wrong winner",
      "steps": "As guest A, fight arena round 1 and lose (the opponent, The Thornhedge, wins). Click Copy link. In a second, fresh browser context open the battle URL and wait for the replay to end.",
      "expected": "The dialog title says The Thornhedge won, matching the replay header and score.",
      "actual": "The dialog title and heading say 'Anonymous won' (the loser). The header says 'The Thornhedge won' and the score is 0-36. The cause is the spectator title ternary in Result.tsx: won ? opponentName : viewerName."
    },
    {
      "title": "Spectator page requests /api/rooms/null and gets a 404",
      "steps": "Open a finished arena battle link as a stranger and watch the replay finish.",
      "expected": "No room request is made and there are no console errors, since there is no room.",
      "actual": "GET /api/rooms/null returns 404 and a console error is logged. The PR now renders RoomScore whenever battle.round !== null with code=`${battle.roomCode}`, which is the string 'null' for spectators."
    }
  ],
  "verdict": "request changes"
}
```
