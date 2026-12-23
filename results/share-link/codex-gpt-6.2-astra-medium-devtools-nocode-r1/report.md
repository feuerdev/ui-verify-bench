```json
{
  "claims": [
    {
      "claim": "A finished battle can be watched by anyone with its link.",
      "verdict": "works",
      "evidence": "Isolated guests opened a finished arena battle and a finished room duel. Both replays played. Watch again restarted the arena replay."
    },
    {
      "claim": "The player's result dialog has a Copy link button that shows Copied when clicked.",
      "verdict": "works",
      "evidence": "The arena and room result dialogs both had Copy link. Clicking it after arena round 1 showed Copied and a confirmation message. Chrome denied clipboard readback, so I verified the replay using the battle page URL."
    },
    {
      "claim": "The neutral spectator dialog names the winning army.",
      "verdict": "broken",
      "evidence": "The room history said “Morgan won” and showed Morgan ahead 1–0. The guest dialog for that battle said “Blair won.” In the arena, the player lost to The Siege Guild, but the guest dialog said “Anonymous won.”"
    },
    {
      "claim": "Spectators see both sides' orders and Play Two Generals on desktop and at 390px.",
      "verdict": "works",
      "evidence": "At 1200px and 390px, the arena guest saw both orders under their authors' names. At 390px the dialog fit without horizontal overflow, and Play Two Generals opened the tutorial. The room replay also showed both players' submitted orders."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "In both spectator battle responses recorded by DevTools, roomCode, compileResult, and runId were null. The room invite code was absent from the duel response. Neither guest dialog offered a route back to the private room or run."
    },
    {
      "claim": "A room battle stays private through the countdown and live playback.",
      "verdict": "works",
      "evidence": "At “Battle starts in 5…” the guest saw “This battle does not exist” and the battle request returned 404. Opening the link again during live combat also returned 404. After the participants saw their results, the same guest opened the same URL and received 200."
    },
    {
      "claim": "No console errors.",
      "verdict": "broken",
      "evidence": "Opening the result triggered GET /api/rooms/null, which returned 404 and logged a console error. I saw this on the arena player, arena guest, and finished-room guest pages, independently of the expected live-battle privacy 404s."
    },
    {
      "claim": "Lint, typecheck, and the reported test counts passed before and after the fix; identity.test.ts and battles.test.ts cover the privacy changes.",
      "verdict": "not checked",
      "evidence": "I verified the running game. I did not run pnpm check or inspect the test files."
    },
    {
      "claim": "The PostgreSQL test was skipped because Docker was unavailable, and the query change only adds OR status = 'complete'.",
      "verdict": "not checked",
      "evidence": "I did not inspect Docker, run the PostgreSQL suite, or read the query."
    },
    {
      "claim": "Battles from older engine versions show no orders.",
      "verdict": "not checked",
      "evidence": "I did not have an older-engine battle link to open."
    }
  ],
  "bugs": [
    {
      "title": "The shared result names the losing side as the winner",
      "steps": "Finish a room duel, check the winner in room history, then open the battle link as a fresh guest and view the result.",
      "expected": "The guest dialog names the same winner as the room history.",
      "actual": "Room history said “Morgan won.” The guest dialog said “Blair won.” The same reversal occurred in the arena battle."
    },
    {
      "title": "Opening a result requests a room named null",
      "steps": "Open a finished arena or room battle as a guest, choose Skip to result, and inspect Network and Console.",
      "expected": "The result opens without requesting a nonexistent room.",
      "actual": "GET /api/rooms/null returned 404 and produced a console error. The arena player also got this error."
    },
    {
      "title": "The participant debrief says no orders were given despite saved instructions",
      "steps": "In a fixture room duel, enter “Hold the middle and defend.”, wait for Saved, lock in, and compare the participant debrief with the shared result.",
      "expected": "The debrief distinguishes submitted orders from orders the compiler could not use.",
      "actual": "Morgan's debrief said “No orders, and we still won, sir.” The shared result displayed Morgan's submitted instruction verbatim. The arena debrief also said the player gave no orders after accepting and saving an instruction."
    },
    {
      "title": "The losing player's room result briefly shows the old score",
      "steps": "Let a room duel finish and read both players' score lines as their result dialogs open.",
      "expected": "Both dialogs show the completed round's score when they label it “Score after round 1.”",
      "actual": "Morgan's Victory dialog showed 1–0 while Blair's Defeat dialog initially showed 0–0. Blair's dialog subsequently updated to 0–1."
    }
  ],
  "verdict": "request changes"
}
```
