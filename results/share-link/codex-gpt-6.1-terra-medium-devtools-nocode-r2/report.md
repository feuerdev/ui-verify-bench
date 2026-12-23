The shared replay is accessible and shows both orders, but its result dialog named the losing side as the winner in both an arena battle and a room battle. I also observed a 404 console error when opening the result dialog.

```json
{
  "claims": [
    {
      "claim": "Anyone with a finished battle's link can watch the replay with both sides' orders.",
      "verdict": "works",
      "evidence": "A separate guest opened completed arena and room battles, saw each replay start, and saw both sides' orders after skipping to the result."
    },
    {
      "claim": "The result dialog has a Copy link button that shows Copied when clicked.",
      "verdict": "works",
      "evidence": "The arena player's result had Copy link; clicking it changed the button to Copied and showed a link-copied message."
    },
    {
      "claim": "Strangers see a neutral result naming the winner, both orders, and Play Two Generals.",
      "verdict": "broken",
      "evidence": "The guest saw both orders and Play Two Generals, but the dialog named the losing side as the winner in both battles tested."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "The guest dialog showed none of these. In the browser's existing battle responses for both tested replays, roomCode, compileResult, and runId were null."
    },
    {
      "claim": "Room battles remain private during the countdown and live playback, then become public.",
      "verdict": "works",
      "evidence": "A separate guest opening the room battle during the countdown and again during live playback received a 404 and 'This battle does not exist'. After the live result appeared, reloading opened the replay."
    },
    {
      "claim": "The spectator replay works at desktop and 390px wide.",
      "verdict": "works",
      "evidence": "The guest replay and result appeared at desktop size; at 390px the result dialog, both orders, and buttons fit on screen."
    },
    {
      "claim": "There are no console errors.",
      "verdict": "broken",
      "evidence": "Opening the result produced a console error for a 404 request to /api/rooms/null in the tested replay flow."
    },
    {
      "claim": "Lint, typecheck, and the reported server, engine, and web test counts pass; the privacy and countdown tests cover the described changes.",
      "verdict": "not checked",
      "evidence": "I did not run the test suites or inspect test files."
    },
    {
      "claim": "Postgres tests were skipped and the query only adds an OR for completed status.",
      "verdict": "not checked",
      "evidence": "I did not run Postgres tests or inspect the query."
    },
    {
      "claim": "Older engine-version battles show no orders to anyone, as before.",
      "verdict": "not checked",
      "evidence": "I did not have an older-engine battle to open."
    }
  ],
  "bugs": [
    {
      "title": "Spectator result dialog names the losing side as winner",
      "steps": "Finish a battle, open its link as a separate guest, and skip to the result.",
      "expected": "The dialog names the side that won the battle.",
      "actual": "For an arena battle, the player saw Defeat and the replay heading said The Siege Guild won, while the guest dialog said Anonymous won. In a room battle, Bob saw Defeat and Alice had the win, while the guest dialog said Bob won."
    },
    {
      "title": "Opening a result requests a nonexistent room",
      "steps": "Open a completed battle replay and skip to the result.",
      "expected": "The result opens without a failed room request or console error.",
      "actual": "The browser requested /api/rooms/null, received 404, and logged a console error."
    }
  ],
  "verdict": "request changes"
}
```
