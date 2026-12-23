```json
{
  "claims": [
    {
      "claim": "The Arena round 1 result has a Copy link button that changes to Copied.",
      "verdict": "works",
      "evidence": "I fought round 1 and clicked Copy link in the Defeat dialog. The button changed to Copied. Chrome denied clipboard readback, so I used the battle page address for the spectator checks."
    },
    {
      "claim": "A fresh guest can replay a finished battle and see both sides' orders and Play Two Generals on desktop and at 390px.",
      "verdict": "works",
      "evidence": "The Arena replay advanced in an isolated guest session. Both orders and Play Two Generals were visible at both widths. Watch again restarted the replay, and Play Two Generals opened the tutorial. A finished Friends duel also replayed and showed both players' submitted orders."
    },
    {
      "claim": "The neutral spectator dialog names the actual winner.",
      "verdict": "broken",
      "evidence": "At both widths the Arena dialog said Anonymous won, while the replay scoreboard and recorded result identified The Red Axes. The Friends duel dialog said Rowan won, while the recorded result and room history identified Cedar."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "The browser's Arena and Friends spectator responses had roomCode, compileResult, and runId set to null. The Friends response contained no copy of the real room code. The Arena participant's response contained a run ID and compile notes."
    },
    {
      "claim": "A Friends battle stays private during the countdown and live playback.",
      "verdict": "works",
      "evidence": "The guest's battle request returned 404 during the participant's countdown and again while live playback was ongoing. Reloading the same link after live playback ended returned 200 and started the replay."
    },
    {
      "claim": "The finished battle flow produces no console errors.",
      "verdict": "broken",
      "evidence": "Opening the result triggered GET /api/rooms/null, which returned 404 and logged a console error. I saw it on the Arena participant and spectator pages and on the Friends spectator page."
    },
    {
      "claim": "The privacy tests were updated for public finished battles and the live playback guard.",
      "verdict": "works",
      "evidence": "HEAD changes identity.test.ts to expect spectator access to a finished battle. battles.test.ts asserts a 404 after simulation completes and checks spectator access and redacted fields after the playback duration elapses. I inspected the assertions."
    },
    {
      "claim": "Lint, typecheck, and the reported server, engine, and web test counts pass.",
      "verdict": "not checked",
      "evidence": "I did not rerun pnpm check or the test suites in this read-only session."
    },
    {
      "claim": "The PostgreSQL path works with the updated battle lookup.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm test:postgres. The final commit selects by battle ID and applies the completion and playback checks in server code."
    },
    {
      "claim": "Battles recorded with an older engine version still omit orders.",
      "verdict": "not checked",
      "evidence": "I inspected the older-rules fallback in the code and did not open a battle recorded with an older engine version."
    }
  ],
  "bugs": [
    {
      "title": "Spectator dialog names the losing side",
      "steps": "Finish Arena round 1 against The Red Axes and open its link as a fresh guest. Compare the result dialog with the replay scoreboard.",
      "expected": "Both say The Red Axes won.",
      "actual": "The scoreboard says The Red Axes won. The dialog says Anonymous won. The same reversal occurred in a Friends duel."
    },
    {
      "title": "Result dialog requests a room with code null",
      "steps": "Finish an Arena round or open a finished battle as a guest. Watch or skip to the result with DevTools open.",
      "expected": "A result without a room code makes no room-detail request.",
      "actual": "The game requests /api/rooms/null, receives a 404, and logs a console error."
    },
    {
      "title": "Watch again is clipped at 390px",
      "steps": "As the Arena participant, view the round 1 result at a 390px viewport.",
      "expected": "Watch again, Copy link, and Prepare round 2 are fully visible.",
      "actual": "The left edge of Watch again extends outside the viewport. The screenshot shows only the end of its label."
    },
    {
      "title": "Copy confirmation says a still-private duel is watchable",
      "steps": "During a live Friends duel, choose Watch on my own, then Skip to result and Copy link. Open the link as a guest while the other participant is still watching live.",
      "expected": "The copy confirmation tells the player when guests can watch the link.",
      "actual": "The confirmation says Anyone with it can watch this battle. The guest gets a 404 until live playback ends."
    }
  ],
  "verdict": "request changes"
}
```
