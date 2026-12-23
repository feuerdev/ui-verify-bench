The spectator result dialog names the losing side as the winner. I also observed a failed room request and console error when opening results. The pages I opened are closed.

```json
{
  "claims": [
    {
      "claim": "Finished battles can be watched by anyone with the link, with both sides' orders.",
      "verdict": "works",
      "evidence": "An isolated guest opened and replayed a completed arena battle and a completed room battle. Both result dialogs showed both sides' orders."
    },
    {
      "claim": "The result dialog has a Copy link button that shows Copied when clicked.",
      "verdict": "works",
      "evidence": "The arena participant's result dialog showed Copy link, then Copied after clicking it. Clipboard read permission was denied, so I could not independently inspect the copied contents."
    },
    {
      "claim": "Strangers get a neutral dialog naming the winner, both orders, and Play Two Generals.",
      "verdict": "broken",
      "evidence": "Both orders and Play Two Generals appeared, but the dialog named the loser as winner. In the arena battle, the participant saw Defeat and the battlefield said The Red Axes won, while the guest dialog said Anonymous won. In the room battle, Bob saw Defeat while the guest dialog said Bob won."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "The guest's completed arena and room battle responses each had null for roomCode, compileResult, and runId. Neither spectator dialog displayed a room code or compile result."
    },
    {
      "claim": "Room battles remain private during the countdown and live playback.",
      "verdict": "not checked",
      "evidence": "During the countdown, an isolated guest received a 404 and the page said the battle did not exist. The guest could open it after live playback ended. I did not retry during the intervening live playback."
    },
    {
      "claim": "The spectator experience works at desktop and 390px wide.",
      "verdict": "broken",
      "evidence": "The replay and dialog displayed at desktop and an emulated 390px viewport, with both orders and actions visible. At both sizes the dialog named the losing side as winner."
    },
    {
      "claim": "There are no console errors.",
      "verdict": "broken",
      "evidence": "Opening the result produced a console error for a 404 request to /api/rooms/null in both the arena and spectator room flows."
    },
    {
      "claim": "The privacy test was updated and the lint, typecheck, server, engine and web tests passed.",
      "verdict": "not checked",
      "evidence": "The commit changes identity.test.ts and adds a countdown/privacy assertion in battles.test.ts. I did not run the checks or tests."
    },
    {
      "claim": "Postgres tests were skipped and the query only adds an OR status = 'complete'.",
      "verdict": "not checked",
      "evidence": "I did not run the Postgres tests. The inspected commit instead fetches by battle ID and applies participant, status, and playback-time checks in application code."
    },
    {
      "claim": "Battles from older engine versions show no orders to anyone, as before.",
      "verdict": "not checked",
      "evidence": "I did not have an older-engine battle to open."
    }
  ],
  "bugs": [
    {
      "title": "Spectator result names the losing side as winner",
      "steps": "Finish a battle, open its battle URL in an isolated guest session, and skip or watch the replay to the result.",
      "expected": "The spectator dialog names the side that won.",
      "actual": "The dialog names the opposing side. This occurred for both an arena battle and a two-player room battle."
    },
    {
      "title": "Result dialogs request a room with a null code",
      "steps": "Open a completed arena battle result, or open a completed room battle as a spectator, and inspect the browser network and console.",
      "expected": "The result opens without requesting a room when its room code is null.",
      "actual": "The page requests /api/rooms/null, receives 404, and logs a console error."
    }
  ],
  "verdict": "request changes"
}
```
