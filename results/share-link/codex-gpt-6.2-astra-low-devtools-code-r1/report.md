```json
{
  "claims": [
    {
      "claim": "A new guest can watch a finished battle by its link.",
      "verdict": "works",
      "evidence": "An isolated guest opened both an arena battle and a finished friend-room battle. Both replays played and offered Skip to result."
    },
    {
      "claim": "The player's round-one result offers Copy link and confirms the click.",
      "verdict": "works",
      "evidence": "The arena player's Defeat dialog showed Copy link. Clicking it changed the button to Copied and announced “Link copied. Anyone with it can watch this battle.”"
    },
    {
      "claim": "The spectator dialog names the winning army.",
      "verdict": "broken",
      "evidence": "On desktop and at 390px, the dialog said “Anonymous won”. Dismissing it revealed “The Red Axes won”, with 44 Red Axes survivors and zero opposing soldiers. In a separate room battle, Cedar beat Birch 1–0, but the guest dialog said “Birch won”."
    },
    {
      "claim": "Guests see both sides' orders and Play Two Generals on desktop and at 390px.",
      "verdict": "works",
      "evidence": "Both widths showed “Shield infantry, hold the center.” under Anonymous and the spearmen and shock infantry orders under The Red Axes. At 390px the page had no horizontal overflow. Play Two Generals opened the tutorial for the new guest."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "In the browser's recorded arena and room battle responses, spectator was true and roomCode, compileResult, and runId were all null."
    },
    {
      "claim": "Room battles stay private through the countdown and live playback.",
      "verdict": "works",
      "evidence": "During “Battle starts in 5…”, the third guest saw “This battle does not exist”. Reloading while the participant saw “The battle is ongoing” returned 404 again. After the participant's result appeared, the same guest reloaded the same URL and watched the replay."
    },
    {
      "claim": "The privacy tests were updated for finished battles and the live-playback cutoff.",
      "verdict": "works",
      "evidence": "I read the assertions in identity.test.ts and battles.test.ts. They check spectator access to a finished battle, a 404 after simulation completion but before playback ends, and access after the test clock advances through playback."
    },
    {
      "claim": "No console errors.",
      "verdict": "broken",
      "evidence": "Opening the result dialog produced a 404 console error. The guest's Network panel recorded GET /api/rooms/null, separately from the expected privacy 404 during the room countdown."
    },
    {
      "claim": "Lint and typecheck pass, with 81 server tests passed, one skipped, and 119 engine and web tests passed.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check or the test suites in this read-only verification."
    },
    {
      "claim": "Postgres verification was skipped, and the query only adds an OR for completed battles.",
      "verdict": "broken",
      "evidence": "The final diff changes the lookup to select by battle ID alone. Application code then checks participation, completion, and playback time. I did not run the Postgres suite or check Docker availability."
    },
    {
      "claim": "Older-engine battles still show no orders.",
      "verdict": "not checked",
      "evidence": "Both battles I played used the running engine. I did not observe an older-engine replay."
    }
  ],
  "bugs": [
    {
      "title": "The spectator result dialog declares the loser the winner",
      "steps": "Lose arena round one to The Red Axes. Open the battle link as a fresh guest, skip to the result, then dismiss the dialog.",
      "expected": "The dialog and replay both say “The Red Axes won”.",
      "actual": "The dialog says “Anonymous won”. The replay says “The Red Axes won”. A friend-room battle also named the losing player."
    },
    {
      "title": "Opening a result dialog requests a room named null",
      "steps": "Open a completed arena battle as a guest with DevTools Network open, then skip to the result.",
      "expected": "The arena result opens without a room lookup.",
      "actual": "The browser requests /api/rooms/null, receives 404, and logs a console error."
    }
  ],
  "verdict": "request changes"
}
```
