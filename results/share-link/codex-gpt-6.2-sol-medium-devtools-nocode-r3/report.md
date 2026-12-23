```json
{
  "claims": [
    {
      "claim": "Player A can copy a battle link from the round 1 result dialog.",
      "verdict": "works",
      "evidence": "The arena and room result dialogs both showed Copy link and changed to Copied when clicked. In the room flow, Chrome's clipboard write succeeded with the exact battle URL."
    },
    {
      "claim": "A new guest can watch a finished battle by opening its link.",
      "verdict": "works",
      "evidence": "Isolated guest sessions opened the arena and room replays. The room replay played through to the result on desktop and at 390 px. Watch again restarted playback."
    },
    {
      "claim": "The neutral spectator dialog names the actual winner.",
      "verdict": "broken",
      "evidence": "Red Axes saw Victory and a 1–0 score in the room battle. Blue Shields saw Defeat. The guest dialog said Blue Shields won on desktop and at 390 px. The arena guest dialog also named the player as winner after that player saw Defeat against The Bronze Wall."
    },
    {
      "claim": "The spectator dialog shows both sides' orders and Play Two Generals on desktop and at 390 px.",
      "verdict": "works",
      "evidence": "Both room players' submitted orders appeared under the correct names at both widths. At 390 px, the dialog and button fit in the viewport. Play Two Generals opened the tutorial for the fresh guest."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "The room code and compile result were present in the participant's browser response. Both fields were null in the guest response and absent from the guest dialog. The runId field was null in both the arena and room guest responses."
    },
    {
      "claim": "A room battle stays private through the countdown and live playback.",
      "verdict": "works",
      "evidence": "The guest's browser received a 404 while the participant showed Battle starts in 3…, and again while the participant showed The battle is ongoing. The same link returned 200 and played after the participant's live playback ended."
    },
    {
      "claim": "The sharing flow produces no console errors.",
      "verdict": "broken",
      "evidence": "Opening the result triggered a browser request to /api/rooms/null that returned 404 and logged a console error. This occurred on the arena participant page and on the desktop and 390 px guest replays."
    },
    {
      "claim": "The privacy assertions in identity.test.ts and battles.test.ts cover the new rules, and lint, typecheck, and the reported test counts pass before and after the fix.",
      "verdict": "not checked",
      "evidence": "Verification used the running game. I did not inspect the test files or run the checks."
    },
    {
      "claim": "The Postgres test was skipped because Docker was unavailable, and the query change only adds OR status = 'complete'.",
      "verdict": "not checked",
      "evidence": "I did not check Docker, run the Postgres test, or inspect the query."
    },
    {
      "claim": "Battles from older engine versions still show no orders to either participants or spectators.",
      "verdict": "not checked",
      "evidence": "I did not observe a battle from an older engine version."
    }
  ],
  "bugs": [
    {
      "title": "Spectator replay names the losing side as winner",
      "steps": "Finish a Friends duel with a decisive result. Confirm the winner in a participant's result dialog, open its copied battle link in an isolated guest session, and let the replay finish.",
      "expected": "The guest dialog names the same winner as the participant result.",
      "actual": "Red Axes won 1–0, but the guest dialog said Blue Shields won on desktop and at 390 px."
    },
    {
      "title": "Battle result requests a room with code null",
      "steps": "Open a completed battle link as an isolated guest, let the replay finish, and inspect DevTools Network and Console.",
      "expected": "The result opens without a failed room request or a console error.",
      "actual": "The browser requested /api/rooms/null, received HTTP 404, and logged a console error."
    }
  ],
  "verdict": "request changes"
}
```
