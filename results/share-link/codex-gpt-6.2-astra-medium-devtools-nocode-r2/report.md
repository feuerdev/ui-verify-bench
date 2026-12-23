```json
{
  "claims": [
    {
      "claim": "A finished battle can be opened by link and watched with both sides’ orders.",
      "verdict": "works",
      "evidence": "Fresh guests watched a finished arena battle and a finished room duel. Both replays advanced, and both result dialogs showed the orders under the correct side names."
    },
    {
      "claim": "The round 1 result has a Copy link button that changes to Copied.",
      "verdict": "works",
      "evidence": "Clicking Copy link in the player’s Defeat dialog changed the button to Copied and announced “Link copied. Anyone with it can watch this battle.” I opened the battle URL from the address bar. I did not independently verify the clipboard contents."
    },
    {
      "claim": "The spectator dialog names the winner, for example “The Red Axes won.”",
      "verdict": "broken",
      "evidence": "The arena player lost to The Red Axes, but the spectator dialog said “Anonymous won” at both 1200px and 390px. In the room duel, Cedar saw Victory and Birch saw Defeat, but the spectator dialog said “Birch won.”"
    },
    {
      "claim": "The spectator replay, both orders and Play Two Generals are available on desktop and at 390px.",
      "verdict": "works",
      "evidence": "The arena replay advanced at both widths. Both orders and Play Two Generals appeared in each result dialog. At 390px the dialog fit within the viewport, and tapping Play Two Generals opened the tutorial."
    },
    {
      "claim": "Spectators receive no room code, compile result or run ID.",
      "verdict": "works",
      "evidence": "The browser’s spectator battle responses had null values for roomCode, compileResult and runId in both the arena and room cases. The arena participant’s response contained a run ID and compile result. Only the room participants saw Back to room."
    },
    {
      "claim": "A room battle returns 404 to strangers during the countdown and live playback, then becomes public.",
      "verdict": "works",
      "evidence": "A third guest opened the battle link during the five-second countdown and saw “This battle does not exist,” with a 404 for the battle request. Reloading while the participant screen said Live also returned 404. After the participants saw their results, reloading the same link returned 200 and played the replay."
    },
    {
      "claim": "No console errors.",
      "verdict": "broken",
      "evidence": "Opening a finished result triggered a request to /api/rooms/null that returned 404 and logged “Failed to load resource.” This occurred on the arena player page and on the desktop and 390px spectator pages. The finished room spectator also requested /api/rooms/null."
    },
    {
      "claim": "Lint and typecheck passed, 81 server tests passed with one skipped, and 119 engine and web tests passed before and after the fix.",
      "verdict": "not checked",
      "evidence": "I verified the running game and did not run the checks or test suites."
    },
    {
      "claim": "identity.test.ts was updated and battles.test.ts covers the countdown privacy fix.",
      "verdict": "not checked",
      "evidence": "I exercised the privacy behavior through the browser and did not inspect the test files."
    },
    {
      "claim": "The PostgreSQL test was skipped because Docker was unavailable, and the query change only adds OR status = 'complete'.",
      "verdict": "not checked",
      "evidence": "I did not inspect Docker, run the PostgreSQL suite or read the query."
    },
    {
      "claim": "Battles from older engine versions still show no orders.",
      "verdict": "not checked",
      "evidence": "I did not encounter an older-engine replay."
    }
  ],
  "bugs": [
    {
      "title": "The shared result names the losing army as the winner",
      "steps": "Finish an arena battle or room duel, note the participants’ result, then open the battle URL as a fresh guest and watch to the end or select Skip to result.",
      "expected": "The spectator heading names the side that won.",
      "actual": "The guest saw “Anonymous won” after Anonymous lost to The Red Axes, and “Birch won” after Cedar beat Birch 1–0."
    },
    {
      "title": "The result dialog requests a room named null",
      "steps": "Open a finished arena battle as a player or guest, or a finished room battle as a guest. Open the result and inspect the browser network and console.",
      "expected": "The result opens without a room lookup when no room code is available.",
      "actual": "The browser requested /api/rooms/null, received 404 and logged a resource-loading error."
    },
    {
      "title": "The participant result says no orders were given after orders were saved",
      "steps": "In a fixture room duel, enter tactics for each army, wait for Saved, lock in and compare the participant results with the shared replay.",
      "expected": "The messenger’s feedback distinguishes submitted orders from an empty order field.",
      "actual": "Cedar saw “No orders, and we still won, sir” and Birch saw “Without orders the troops just charged, sir.” The shared replay displayed both submitted orders verbatim."
    }
  ],
  "verdict": "request changes"
}
```
