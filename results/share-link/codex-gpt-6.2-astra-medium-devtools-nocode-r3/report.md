```json
{
  "claims": [
    {
      "claim": "A player can copy a finished battle’s link from the result dialog.",
      "verdict": "works",
      "evidence": "After arena round 1, clicking “Copy link” changed the button to “Copied”. In the room duel, the clipboard write succeeded with the exact battle URL."
    },
    {
      "claim": "A new guest can watch a finished battle, read both sides’ orders, and select “Play Two Generals” on desktop and at 390px.",
      "verdict": "works",
      "evidence": "An isolated guest played the arena replay at both widths. Both orders and the play link appeared in the result. At 390px, the dialog fit within the viewport, and the link opened the tutorial. A separate guest also replayed the finished room duel and saw both players’ submitted orders."
    },
    {
      "claim": "The neutral spectator dialog names the winning army.",
      "verdict": "broken",
      "evidence": "Rowan’s result showed “Victory” and a 1–0 score. Ash’s showed “Defeat”. The spectator dialog said “Ash won” both after skipping and after watching the replay finish. In the arena battle, the defeated player was likewise announced as the winner."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "The browser’s spectator battle responses had null values for roomCode, compileResult, and runId in both the arena battle and the room duel. Neither spectator dialog displayed those details."
    },
    {
      "claim": "A room battle stays private through the countdown and live playback.",
      "verdict": "works",
      "evidence": "A third guest opened the battle link while a participant saw “Battle starts in 5…” and refreshed while the participant saw “Live”. Both battle requests returned 404 and the guest saw “This battle does not exist”. After playback ended, the same guest refreshed the same URL and received the replay."
    },
    {
      "claim": "No console errors occur.",
      "verdict": "broken",
      "evidence": "Opening a finished result triggered GET /api/rooms/null, which returned 404 and logged a console error. This occurred for the arena player, the arena spectator at both widths, and the room spectator."
    },
    {
      "claim": "The privacy tests were updated, lint and typecheck pass, and the reported server, engine, and web test counts pass after the fix.",
      "verdict": "not checked",
      "evidence": "I verified the running game only. I did not inspect the test files or run pnpm check or the test suites."
    },
    {
      "claim": "The PostgreSQL suite was skipped because Docker was unavailable, and the query change only adds OR status = 'complete'.",
      "verdict": "not checked",
      "evidence": "I did not inspect Docker, run the PostgreSQL suite, or read the query."
    },
    {
      "claim": "Battles from older engine versions still show no orders.",
      "verdict": "not checked",
      "evidence": "I tested two newly played battles and did not verify an older replay."
    }
  ],
  "bugs": [
    {
      "title": "The spectator result announces the losing army as the winner",
      "steps": "Finish a room duel, note the participants’ score, then open the battle link as a separate guest and let the replay finish.",
      "expected": "The spectator heading says “Rowan won”, matching Rowan’s 1–0 victory.",
      "actual": "The heading said “Ash won”. Skipping to the result showed the same incorrect winner."
    },
    {
      "title": "Opening a result with no room code requests /api/rooms/null",
      "steps": "Open a finished arena battle as its player or as a new guest, select “Skip to result”, and inspect the browser’s network and console. The same issue reproduced as a spectator of a finished room duel.",
      "expected": "The result opens without requesting a room identified by null.",
      "actual": "The browser requested /api/rooms/null, received HTTP 404, and logged a failed-resource error."
    }
  ],
  "verdict": "request changes"
}
```
