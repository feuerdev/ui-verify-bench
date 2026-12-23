The shared replay works, but its result dialog named the losing side as the winner in both an arena battle and a room battle. In the room battle, the page behind the dialog correctly said “Alice won,” while the dialog said “Bob won.”

I closed the pages I opened. I did not run the test suites or inspect the source.

```json
{
  "claims": [
    {
      "claim": "Finished battles can be watched by anyone with the link, with both sides' orders.",
      "verdict": "works",
      "evidence": "A separate guest opened both an arena battle and a room battle, watched their replays and saw both sides' orders."
    },
    {
      "claim": "The result dialog has a Copy link button that shows Copied after clicking.",
      "verdict": "works",
      "evidence": "The arena player's result dialog showed Copy link; clicking it changed the label to Copied and showed a link-copied message."
    },
    {
      "claim": "Strangers see a neutral result dialog identifying the winner, both orders and Play Two Generals, without a room code or compile result.",
      "verdict": "broken",
      "evidence": "The guest saw both orders and Play Two Generals, without a room code or compile result. However, the room players saw Alice win and Bob lose, while the guest dialog said Bob won. The arena guest dialog also named the player as winner when the player saw Defeat."
    },
    {
      "claim": "Battles still in progress stay private, including room battles during the countdown and live playback.",
      "verdict": "works",
      "evidence": "A guest opening the room battle during its countdown saw This battle does not exist, and the browser recorded a 404. It remained unavailable after one player skipped to the result, then opened after the live playback ended. The arena replay was accessible while the player's playback was still running."
    },
    {
      "claim": "Spectators no longer get the runId.",
      "verdict": "works",
      "evidence": "The completed room battle response observed in DevTools contained runId: null."
    },
    {
      "claim": "The shared replay and result work at desktop and 390px wide.",
      "verdict": "works",
      "evidence": "The arena guest replay and dialog opened at desktop size. The room guest replay and dialog opened at 390px; the dialog's orders and buttons were visible."
    },
    {
      "claim": "There are no console errors.",
      "verdict": "broken",
      "evidence": "Opening the completed room result as a guest produced a 404 console error; the browser network log showed a request to /api/rooms/null."
    },
    {
      "claim": "pnpm check and the stated server, engine and web tests pass after the fix; the privacy and countdown tests cover the changed rules.",
      "verdict": "not checked",
      "evidence": "I did not run tests or inspect test files."
    },
    {
      "claim": "The PostgreSQL query only adds an OR for complete battles.",
      "verdict": "not checked",
      "evidence": "I did not inspect the query or run PostgreSQL tests."
    },
    {
      "claim": "Battles from older engine versions show no orders to anyone.",
      "verdict": "not checked",
      "evidence": "I did not encounter an older-engine battle."
    }
  ],
  "bugs": [
    {
      "title": "Shared result dialog names the losing side as winner",
      "steps": "Complete a room battle, wait for live playback to end, open its battle link as a separate guest and skip to the result.",
      "expected": "The guest dialog names the same winner shown to the players and in the replay.",
      "actual": "Alice's player saw Victory, Bob's player saw Defeat, and the replay header said Alice won; the guest dialog said Bob won. An arena battle showed the same mismatch."
    },
    {
      "title": "Guest result requests a null room and logs a 404",
      "steps": "Open a completed room battle as a separate guest and skip to its result while viewing the browser console and network log.",
      "expected": "The result opens without a failed room request or console error.",
      "actual": "The browser requested /api/rooms/null, received 404 and logged a resource-loading error."
    }
  ],
  "verdict": "request changes"
}
```
