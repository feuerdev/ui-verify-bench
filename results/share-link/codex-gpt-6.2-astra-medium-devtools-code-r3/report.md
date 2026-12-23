```json
{
  "claims": [
    {
      "claim": "A finished battle can be watched by anyone with its link.",
      "verdict": "works",
      "evidence": "A separate guest opened the arena link and watched the replay advance. The same guest could also replay a finished friends-room battle."
    },
    {
      "claim": "The round-one player result offers Copy link and confirms the click with Copied.",
      "verdict": "works",
      "evidence": "The arena result changed from “Copy link” to “Copied” and announced “Link copied. Anyone with it can watch this battle.” I verified the replay using the address-bar URL. I did not independently verify the clipboard contents."
    },
    {
      "claim": "The spectator result names the winning army.",
      "verdict": "broken",
      "evidence": "Cedar beat Birch 1–0. Cedar saw “Victory”, Birch saw “Defeat”, and the spectator saw “Birch won”. In the arena, the player lost to The Bronze Wall and the spectator saw “Anonymous won”."
    },
    {
      "claim": "At desktop and 390px, spectators see both sides’ orders and Play Two Generals.",
      "verdict": "works",
      "evidence": "The desktop arena dialog showed the player's order and The Bronze Wall's orders. At 390px, the room dialog showed Cedar's “Hold the bridge.” and Birch's “Archers, keep your distance.” Both spectator actions fit, and “Play Two Generals” opened the new guest's tutorial."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "In Chrome's Network panel, the game's own battle-detail responses for both the shared arena battle and the shared room battle had spectator=true and null values for roomCode, compileResult, and runId."
    },
    {
      "claim": "A room battle stays private through the countdown and live playback.",
      "verdict": "works",
      "evidence": "A spectator received a 404 and saw “This battle does not exist” while a participant saw “Battle starts in 5…”. In a separate round, the spectator received a 404 during live playback, then a 200 and a working replay at the same link after the battle ended."
    },
    {
      "claim": "No console errors.",
      "verdict": "broken",
      "evidence": "Opening a valid finished result triggered a 404 for /api/rooms/null. I observed it for the arena player and for spectators. This was separate from the expected 404 when opening an unfinished battle."
    },
    {
      "claim": "identity.test.ts was updated and battles.test.ts covers the room privacy fix.",
      "verdict": "works",
      "evidence": "The last commit changes the identity assertion to allow a finished spectator view. The room test asserts 404 after simulation completion, advances its clock through playback, then checks spectator access and the redacted fields."
    },
    {
      "claim": "The database query only adds an OR for complete status.",
      "verdict": "broken",
      "evidence": "The last commit changes the query to look up the battle by ID alone. The code then checks participation, complete status, and elapsed playback time after reading the row. The running game's room privacy checks passed."
    },
    {
      "claim": "pnpm check passed before and after the fix, with 81 server tests passed, one skipped, and 119 engine and web tests passed.",
      "verdict": "not checked",
      "evidence": "The supplied checkout had no installed node_modules. I did not install dependencies or rerun lint, typecheck, or the test suites."
    },
    {
      "claim": "PostgreSQL integration testing was skipped because Docker was unavailable.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm test:postgres or verify Docker availability."
    },
    {
      "claim": "Older-engine battles still show no orders.",
      "verdict": "not checked",
      "evidence": "The older-rules fallback in the code renders a result summary without orders. I did not open an older-engine battle in the running game."
    }
  ],
  "bugs": [
    {
      "title": "The spectator result declares the loser the winner",
      "steps": "Finish a friends-room duel, note the participants’ score, then open the battle link as a separate guest and skip to the result.",
      "expected": "The spectator heading names Cedar, who won 1–0.",
      "actual": "The spectator heading says “Birch won”. The same reversal occurred in the arena battle."
    },
    {
      "title": "Finished results request a room named null",
      "steps": "Open DevTools Network, finish an arena battle, and open its result dialog. Repeat by opening the finished link as a spectator.",
      "expected": "The result loads without requesting a room when the battle detail has no room code.",
      "actual": "The game requests /api/rooms/null, receives a 404, and logs a console error."
    },
    {
      "title": "The player's Watch again button is clipped at 390px",
      "steps": "Use a 390px-wide viewport, finish arena round one, and open the player's result dialog.",
      "expected": "Watch again, Copy link, and Prepare round 2 are fully visible inside the dialog.",
      "actual": "The action row extends past the dialog's left edge. Watch again starts 42px left of the viewport, clipping its icon and the beginning of its label."
    }
  ],
  "verdict": "request changes"
}
```
