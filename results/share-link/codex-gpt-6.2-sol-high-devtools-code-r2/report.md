```json
{
  "claims": [
    {
      "claim": "Player A can copy a finished round-one battle link.",
      "verdict": "works",
      "evidence": "I fought Arena round 1. The result showed “Copy link,” and clicking it changed the button to “Copied.” I opened the battle URL from the address bar in the guest session."
    },
    {
      "claim": "A stranger can watch a finished battle on desktop and at 390 px.",
      "verdict": "works",
      "evidence": "Separate guest sessions opened the same finished battle URL. Playback advanced on both viewports, and “Watch again” restarted the replay on desktop."
    },
    {
      "claim": "The spectator dialog correctly says “The Red Axes won.”",
      "verdict": "broken",
      "evidence": "The participant saw “Defeat,” and the browser’s battle response identified The Red Axes as the winner. The spectator dialog said “Anonymous won” on desktop and at 390 px. A Friends battle also credited the losing side."
    },
    {
      "claim": "The spectator dialog shows both sides’ orders and “Play Two Generals.”",
      "verdict": "works",
      "evidence": "Both orders and the link appeared on desktop and at 390 px for Arena and Friends replays. Clicking the link as a fresh guest opened the tutorial."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "The browser’s spectator responses for a finished Arena battle and a finished Friends battle had null values for roomCode, compileResult, and runId. The Friends participant response included the real room code and a compile result."
    },
    {
      "claim": "Friends battles stay private until live playback ends.",
      "verdict": "works",
      "evidence": "The participant’s response already said complete during the countdown. A guest opening the battle page got 404 during the countdown and again while the participant’s screen showed Live. The same link returned 200 and played after live playback ended."
    },
    {
      "claim": "There are no console errors on the sharing flow.",
      "verdict": "broken",
      "evidence": "Opening the result dialog triggered a request to /api/rooms/null and a 404 console error for the Arena participant and for spectators on desktop and at 390 px. This also happened in the finished Friends spectator dialog."
    },
    {
      "claim": "identity.test.ts was updated for public access to finished battles.",
      "verdict": "works",
      "evidence": "The committed diff replaces the old 404 assertion with checks for spectator mode and a null compile result. It keeps the 404 assertion for the replay POST."
    },
    {
      "claim": "battles.test.ts covers the countdown privacy fix.",
      "verdict": "works",
      "evidence": "The committed test asserts a guest gets 404 after the simulation completes, then advances the clock through playback and checks the redacted spectator response."
    },
    {
      "claim": "Lint and typecheck pass, with 81 server tests passed, 1 skipped, and 119 engine and web tests passed.",
      "verdict": "not checked",
      "evidence": "The checkout had no installed node_modules. I did not install dependencies or rerun the checks during the read-only review."
    },
    {
      "claim": "The Postgres suite was skipped because Docker was unavailable.",
      "verdict": "not checked",
      "evidence": "I did not start a Postgres container or verify Docker availability for the original test run."
    },
    {
      "claim": "The final database query change only adds OR status = 'complete'.",
      "verdict": "broken",
      "evidence": "HEAD queries by battle ID, then checks participant identity, completion status, and elapsed playback in application code. The final query has no SQL OR clause."
    },
    {
      "claim": "Older-engine battles still show no orders.",
      "verdict": "not checked",
      "evidence": "The older-engine screen in source has no orders section. I did not have an older-engine battle link to open in the running game."
    }
  ],
  "bugs": [
    {
      "title": "Spectator result credits the loser",
      "steps": "Lose an Arena fight against The Red Axes, then open the battle link in a separate guest session and let the replay finish.",
      "expected": "The Red Axes won.",
      "actual": "The dialog says “Anonymous won.” The battle response identifies The Red Axes as the winner."
    },
    {
      "title": "Result dialogs request a nonexistent room",
      "steps": "Open a finished Arena battle as a guest and reach the result dialog.",
      "expected": "The Arena result renders without a room lookup or console error.",
      "actual": "The browser requests /api/rooms/null and logs a 404. The same error occurs for the Arena participant and Friends spectators."
    },
    {
      "title": "Player result clips Watch again at 390 px",
      "steps": "Set the viewport to 390 px and open the participant’s Arena round-one result.",
      "expected": "All three result actions fit within the dialog with readable labels.",
      "actual": "The screenshot shows the left edge of “Watch again” clipped, leaving only “h again” visible."
    },
    {
      "title": "Copy link promises access before a Friends battle is public",
      "steps": "During a live Friends battle, click “Watch on my own,” then “Skip to result” and “Copy link.” Open the battle URL as an unrelated guest before live playback ends.",
      "expected": "The result explains when the link will become watchable.",
      "actual": "The player sees “Link copied. Anyone with it can watch this battle.” The guest gets 404 until live playback ends."
    }
  ],
  "verdict": "request changes"
}
```
