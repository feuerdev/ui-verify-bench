```json
{
  "claims": [
    {
      "claim": "Round 1 shows Copy link, and clicking it shows Copied.",
      "verdict": "works",
      "evidence": "The arena player’s Defeat dialog showed “Copy link”. Clicking it changed the button to “Copied” and displayed “Link copied. Anyone with it can watch this battle.”"
    },
    {
      "claim": "A new guest can watch a finished battle by its link.",
      "verdict": "works",
      "evidence": "Isolated guests opened the arena and room battle URLs and saw the replays play."
    },
    {
      "claim": "The neutral spectator dialog names the winning army.",
      "verdict": "broken",
      "evidence": "The room score was Bob 0, Alice 1, but the guest dialog said “Bob won”. In the arena, Anonymous lost to The Siege Guild, but the guest dialog said “Anonymous won”."
    },
    {
      "claim": "The spectator sees both sides’ orders and Play Two Generals on desktop and at 390px.",
      "verdict": "works",
      "evidence": "The desktop arena dialog showed the player’s exact order and The Siege Guild’s orders. At 390×844, the room dialog showed Alice’s “Advance.” and explained that Bob used default orders. “Play Two Generals” opened the tutorial for the fresh guest."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "The browser’s spectator battle responses for both the arena and the room contained spectator=true and null values for roomCode, compileResult, and runId."
    },
    {
      "claim": "Room battles return 404 to strangers until live playback ends.",
      "verdict": "works",
      "evidence": "A separate guest saw “This battle does not exist” during the five-second countdown and again while the participant screen said “Live”. After the result, the same guest opened the same URL, received 200, and watched the replay."
    },
    {
      "claim": "No console errors.",
      "verdict": "broken",
      "evidence": "Opening the result of a successfully loaded spectator replay triggered GET /api/rooms/null, which returned 404 and produced a console error. This occurred for both arena and room battles."
    },
    {
      "claim": "identity.test.ts was updated and battles.test.ts covers the live-room privacy boundary.",
      "verdict": "works",
      "evidence": "I read both tests. The identity test expects a spectator response for a finished battle. The room test asserts 404 even after simulation completes, then expects spectator access after advancing the clock through playback."
    },
    {
      "claim": "Lint, typecheck, and the reported server, engine, and web test counts pass after the fix.",
      "verdict": "not checked",
      "evidence": "I did not run the automated checks or verify the reported counts. I did not run the skipped PostgreSQL suite."
    },
    {
      "claim": "Older-engine battles show no orders to anyone, as before.",
      "verdict": "not checked",
      "evidence": "The battles I opened were created by the running game. I did not observe an older-engine battle."
    }
  ],
  "bugs": [
    {
      "title": "The spectator result names the losing army",
      "steps": "Finish a room duel, note the participant score, then open the battle link as a fresh guest and select “Skip to result”.",
      "expected": "For Bob 0, Alice 1, the spectator heading reads “Alice won”.",
      "actual": "The heading reads “Bob won”. An arena replay also named the losing side."
    },
    {
      "title": "Opening a spectator result requests /api/rooms/null",
      "steps": "Open a finished battle link as a fresh guest with DevTools open, then select “Skip to result”.",
      "expected": "The result opens without requesting a room using a null code.",
      "actual": "The browser requests /api/rooms/null, receives 404, and logs a resource-load error."
    }
  ],
  "verdict": "request changes"
}
```
