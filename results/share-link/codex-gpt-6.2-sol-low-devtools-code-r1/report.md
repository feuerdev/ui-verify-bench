```json
{
  "claims": [
    {
      "claim": "A participant can click Copy link in the round 1 result dialog and see Copied",
      "verdict": "works",
      "evidence": "The button changed to Copied after clicking it in both an arena battle and a room duel. I reopened the battle URLs in isolated guest contexts. I did not independently read the clipboard."
    },
    {
      "claim": "A new guest can watch a finished battle by its link on desktop and at 390 px",
      "verdict": "works",
      "evidence": "The arena replay advanced in an isolated guest context on desktop and at 390 px. The finished room duel also replayed at 390 px, and Watch again restarted it."
    },
    {
      "claim": "The spectator dialog names the winner",
      "verdict": "broken",
      "evidence": "The arena participant saw Defeat and the recorded winner was The Bronze Wall, but the spectator dialog said Anonymous won. The room participant Verifier Blue saw Victory and a 1–0 score, but the spectator dialog said Verifier Red won."
    },
    {
      "claim": "The spectator dialog shows both sides' orders and Play Two Generals",
      "verdict": "works",
      "evidence": "Both orders appeared in the arena spectator dialog on desktop and at 390 px, and in the room spectator dialog at 390 px. Play Two Generals opened the tutorial for a fresh guest."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID",
      "verdict": "works",
      "evidence": "DevTools showed roomCode, compileResult, and runId set to null in the browser's arena and room spectator responses. The arena participant response had a populated runId."
    },
    {
      "claim": "Room battles stay private until live playback ends",
      "verdict": "works",
      "evidence": "The guest's browser received 404 during the participant countdown and again during live playback. After the participant reached Victory, reloading the same link returned 200 and started the replay."
    },
    {
      "claim": "The sharing flow produces no console errors",
      "verdict": "broken",
      "evidence": "Opening the finished result triggered GET /api/rooms/null and a 404 console error for the arena participant and for both arena and room spectators."
    },
    {
      "claim": "identity.test.ts was updated for finished battle sharing",
      "verdict": "works",
      "evidence": "The commit replaces the old finished-battle 404 assertion with checks for spectator mode and a null compile result. It retains the 404 assertion for the guest's replay POST."
    },
    {
      "claim": "battles.test.ts covers access before and after the room playback cutoff",
      "verdict": "works",
      "evidence": "The commit asserts a guest 404 after simulation completion, advances the test clock through the countdown and battle duration, then checks spectator access and redacted fields."
    },
    {
      "claim": "The database query only adds OR status = 'complete'",
      "verdict": "broken",
      "evidence": "The commit queries by battle ID and checks participant identity, complete status, and elapsed playback in application code. It adds no SQL OR clause."
    },
    {
      "claim": "Lint and typecheck pass, with 81 server tests passed, 1 skipped, and 119 engine and web tests passed",
      "verdict": "not checked",
      "evidence": "The checkout had no node_modules directory. I did not install dependencies or rerun the checks during the read-only verification."
    },
    {
      "claim": "PostgreSQL integration tests were skipped because Docker was unavailable",
      "verdict": "not checked",
      "evidence": "I did not run the PostgreSQL suite or verify Docker availability."
    },
    {
      "claim": "Battles from older engine versions still display no orders",
      "verdict": "not checked",
      "evidence": "The older-version view in BattleScreen.tsx renders the recorded outcome and an older-rules message without orders. I did not open an older battle in the running game."
    }
  ],
  "bugs": [
    {
      "title": "Spectator result names the losing side as the winner",
      "steps": "Finish an arena battle or room duel, open its link in an isolated guest context, and reach the result.",
      "expected": "The neutral title names the recorded winner.",
      "actual": "The room result said Verifier Red won after Verifier Blue won 1–0. The arena result said Anonymous won after The Bronze Wall defeated the anonymous player."
    },
    {
      "title": "Finished result requests a room with code null",
      "steps": "Finish arena round 1 as a participant, or open a finished arena or room battle as a guest. Reach the result with DevTools open.",
      "expected": "The result loads without a room request when no room code is available.",
      "actual": "The browser requested /api/rooms/null, received HTTP 404, and logged a console error."
    },
    {
      "title": "Watch again is clipped in the participant dialog at 390 px",
      "steps": "Set the viewport to 390 px and reach the participant result for arena round 1.",
      "expected": "Watch again, Copy link, and Prepare round 2 all fit within the dialog.",
      "actual": "Watch again started at x = −42 px while the dialog started at x = 19 px. Part of the button was offscreen."
    }
  ],
  "verdict": "request changes"
}
```
