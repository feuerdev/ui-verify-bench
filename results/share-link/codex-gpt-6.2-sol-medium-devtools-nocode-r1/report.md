```json
{
  "claims": [
    {
      "claim": "The Arena round 1 result has a Copy link button that changes to Copied.",
      "verdict": "works",
      "evidence": "The round 1 result showed Copy link. Clicking it changed the label to Copied and successfully wrote the battle URL to the browser clipboard."
    },
    {
      "claim": "A new guest can watch a finished battle by opening its link at desktop and 390px.",
      "verdict": "works",
      "evidence": "Isolated guests opened and played both Arena and room replays at desktop and 390px. Both orders were readable, and the result dialog fit the 390px viewport without horizontal overflow."
    },
    {
      "claim": "The neutral spectator dialog names the winner, shows both orders, and offers Play Two Generals.",
      "verdict": "broken",
      "evidence": "Both orders appeared and Play Two Generals opened the tutorial. The winner was reversed in both battles. Red Guest won the room duel, but the spectator dialog said Blue Guest won, including after natural playback at 390px. The Arena owner lost to The Bronze Wall, but the spectator dialog said Anonymous won."
    },
    {
      "claim": "The exact sample result reads The Red Axes won.",
      "verdict": "not checked",
      "evidence": "The battles I played did not involve The Red Axes."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "DevTools showed null for roomCode, compileResult, and runId in the battle responses loaded by the guest browser for both Arena and room replays."
    },
    {
      "claim": "A room battle returns 404 to strangers during the countdown and live playback.",
      "verdict": "works",
      "evidence": "The guest saw This battle does not exist and the browser's battle request returned 404 during the countdown and again while a participant's page showed Live. The same link returned 200 after live playback ended."
    },
    {
      "claim": "Battles whose simulation is still incomplete stay private.",
      "verdict": "not checked",
      "evidence": "I did not capture a battle URL before its simulation completed. The guest could open the Arena replay while the owner was still watching, and the browser response already reported status complete."
    },
    {
      "claim": "After Copy link reports success, anyone with the link can watch.",
      "verdict": "broken",
      "evidence": "A room participant used Watch on my own and Skip to result during the countdown. Copy link said anyone could watch, but an isolated guest opening that URL got a 404 while the other participant was still in the countdown."
    },
    {
      "claim": "No console errors occur in the sharing flow.",
      "verdict": "broken",
      "evidence": "Opening the result dialog on completed spectator replays triggered a browser request to /api/rooms/null, which returned 404 and logged a console error. I saw it on Arena and room replays, including after natural playback at 390px."
    },
    {
      "claim": "Lint and typecheck pass, with 81 server tests passing and 1 skipped, and 119 engine and web tests passing.",
      "verdict": "not checked",
      "evidence": "I did not run the test suites or pnpm check."
    },
    {
      "claim": "identity.test.ts was updated and battles.test.ts covers the countdown privacy fix.",
      "verdict": "not checked",
      "evidence": "I verified the browser behavior without reading the test files."
    },
    {
      "claim": "The PostgreSQL suite was skipped because Docker was unavailable, and the query change only adds OR status = 'complete'.",
      "verdict": "not checked",
      "evidence": "I did not check Docker, run the PostgreSQL suite, or inspect the query."
    },
    {
      "claim": "The running compiler uses fixtures.",
      "verdict": "not checked",
      "evidence": "The game accepted orders and produced replays. I did not independently verify the compiler configuration."
    },
    {
      "claim": "Older-engine battles still show no orders to either viewers or participants.",
      "verdict": "not checked",
      "evidence": "I did not have an older-engine battle link to open."
    }
  ],
  "bugs": [
    {
      "title": "Shared results name the losing side as the winner",
      "steps": "Finish a room duel with a decisive result. Confirm which participant sees Victory, then open the battle link in an isolated guest context and reach the result.",
      "expected": "The spectator heading names the participant who saw Victory.",
      "actual": "Red Guest saw Victory and led 1–0. The spectator heading said Blue Guest won. The Arena replay also named the losing side."
    },
    {
      "title": "Copy link promises access before a room replay is public",
      "steps": "Start a room duel. During the countdown, choose Watch on my own, then Skip to result and Copy link. Open the copied URL as an unrelated guest before the live playback ends.",
      "expected": "The result dialog indicates when the link will become watchable.",
      "actual": "The dialog said Link copied. Anyone with it can watch this battle. The guest saw This battle does not exist and the browser's battle request returned 404."
    },
    {
      "title": "Spectator results request a null room and log a 404",
      "steps": "Open a completed Arena or room replay as a guest. Reach the result and inspect DevTools Network and Console.",
      "expected": "The spectator result opens without a failed room request or console error.",
      "actual": "The browser requested /api/rooms/null, received HTTP 404, and logged a resource-loading error."
    }
  ],
  "verdict": "request changes"
}
```
