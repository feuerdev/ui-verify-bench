I'd request changes: the stranger's result dialog names the wrong winner. In my run, the player lost and the dialog still said "Anonymous won". I did not edit, commit, push or comment anywhere, and I closed both pages.

**Winner shown to strangers is inverted.**
- Player A, a guest on the `localhost` origin, lost round 1 to The Siege Guild. Player A's own dialog said "Defeat", and the replay's final score was 0 vs 14 for The Siege Guild.
- I opened the same link as a second guest on `[::1]:5173`, a separate origin and so a separate cookie. After the replay finished, the dialog said "Anonymous won", and the replay score showed 0 vs 14.
- At 390px the same page's heading said "Round 1 · The Siege Guild won" while the dialog said "Anonymous won". The two contradict each other.
- The cause is in the PR's `Result.tsx` change. The spectator title picks the opponent when `won` is true, but a spectator's viewer is always army 0. The title is therefore swapped whenever army 0 wins or loses.

**Other observations:**
- **Copy link:** a real click showed "Copied". A script-triggered click showed "Could not copy…", which I put down to missing user activation, not a bug.
- **Stranger's dialog:** it showed both sides' orders and "Play Two Generals". It had no room code, compile result or run record. I never saw "The Red Axes won", since my battle's winner was The Siege Guild.
- **Narrow width:** at 390px the dialog fit with the buttons on one row.
- **Console:** no error messages on the stranger's page.
- **Pip's line:** Player A's dialog said "Without orders the troops just charged" even though I had typed orders. I did not investigate that line; it may be the fixture compiler.
- **Code read:** `RoomScore` is now rendered whenever `battle.round !== null`, with the code built as `` `${battle.roomCode}` ``. For a stranger that is the string "null". I only read this and didn't exercise it, because I only played an arena battle and never a room battle.

```json
{
  "claims": [
    { "claim": "Result dialog has a Copy link button; clicking it shows Copied", "verdict": "works", "evidence": "Real click on 'Copy link' changed it to 'Copied'. A script-triggered click showed 'Could not copy' because it had no user activation." },
    { "claim": "A stranger opening the link sees the replay play", "verdict": "works", "evidence": "A second guest on a separate origin ([::1]:5173) loaded /battles/<id> and the replay played from 0:00 to 0:23." },
    { "claim": "Stranger dialog says '<winner> won' with both sides' orders and 'Play Two Generals'", "verdict": "broken", "evidence": "The orders and the 'Play Two Generals' button show. But the dialog said 'Anonymous won' when The Siege Guild had won (own view 'Defeat', score 0 vs 14, page heading 'The Siege Guild won')." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger dialog had only the title, both orders and the Watch again / Play Two Generals buttons, with no room code, compile result or run record. I only played an arena battle, so room code was not checked directly." },
    { "claim": "Works at desktop and 390px wide", "verdict": "works", "evidence": "At 1366px and 390px the dialog was laid out correctly with both buttons on one row. The winner text is wrong at both widths." },
    { "claim": "No console errors", "verdict": "works", "evidence": "No error-level console messages on the stranger page." },
    { "claim": "Battles still in progress stay private", "verdict": "not checked", "evidence": "I did not open a link while a battle was in progress. I did not call the server API directly, per the rules." },
    { "claim": "Room battle returns 404 to strangers until live playback ends; spectators don't get runId", "verdict": "not checked", "evidence": "I only played an arena battle, not a room battle, and did not inspect the API response." },
    { "claim": "pnpm check, tests and pnpm test:postgres results", "verdict": "not checked", "evidence": "I did not run the test suite." }
  ],
  "bugs": [
    {
      "title": "Spectator result dialog names the wrong winner",
      "steps": "1. As guest A, play an arena round and lose (dialog says Defeat). 2. Copy the battle link. 3. Open it as a different guest (separate origin so a new cookie, e.g. http://[::1]:5173/battles/<id>). 4. Let the replay finish and read the result dialog.",
      "expected": "The dialog names the actual winner (The Siege Guild), matching the replay score and the page heading.",
      "actual": "The dialog says 'Anonymous won' (the loser), while the replay score showed 0 vs 14 for The Siege Guild and the page heading at 390px said 'Round 1 · The Siege Guild won'. In Result.tsx the spectator title uses `won ? opponentName : viewerName`, which is inverted because a spectator's viewer is army 0."
    }
  ],
  "verdict": "request changes"
}
```
