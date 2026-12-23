**Request changes.** Sharing and the privacy rules work, but I found three bugs. The most serious is that strangers are told the wrong side won.

I played an Arena round as Alice and a room duel between Alice and Bob, and opened both links as a third guest.

## Bugs
1. **Wrong winner for strangers:** the dialog names the loser in both battles I tried, while the bar above the battlefield names the right side. The two names are swapped in `apps/web/src/screens/battle/Result.tsx:97`.
2. **Failed request and console error on results:** the page requests `/api/rooms/null` and gets a 404. This happens to the owner of an Arena battle and to strangers on any battle. The score block now shows whenever the battle has a round number, even without a room code.
3. **"Watch again" is cut off at 390px for players:** adding "Copy link" and forbidding the buttons to wrap pushes "Watch again" off the left edge. In the Arena dialog it starts 42px left of the screen, and only "h again" is readable. The stranger's two-button dialog fits.

## Not checked
- **`pnpm test:postgres`:** I did not run it. The PR's reason for skipping it also doesn't match the code: the query has no added `OR status = 'complete'`. It now looks up by id only and checks access afterwards in code.
- **Battles from older engine versions:** I had none to open.
- **Clipboard contents:** the browser denied reading them, so I only saw the button change to "Copied".

Running the checks made pnpm install the dependencies in the code folder. Git showed no changed files afterwards. I closed the pages I opened.

```json
{
  "claims": [
    {
      "claim": "Anyone with a finished battle's link can watch it, with both sides' orders",
      "verdict": "works",
      "evidence": "A third guest opened an Arena battle and a finished room battle by URL. The replay ran and the dialog showed both sides' orders."
    },
    {
      "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied' when clicked",
      "verdict": "works",
      "evidence": "After Arena round 1 the button changed to 'Copied', with the status 'Link copied. Anyone with it can watch this battle.' Clipboard contents could not be read (permission denied)."
    },
    {
      "claim": "Strangers get a neutral dialog naming the winner",
      "verdict": "broken",
      "evidence": "The dialog names the loser. Arena: title 'Alice won' while the bar said 'The Thornhedge won in overtime'. Room: title 'Bob won' while the bar said 'Alice won'."
    },
    {
      "claim": "The stranger's dialog has 'Play Two Generals'",
      "verdict": "works",
      "evidence": "The button was shown in both battles. Clicking it in the Arena battle opened the home page."
    },
    {
      "claim": "Strangers get no room code, compile result or runId",
      "verdict": "works",
      "evidence": "The battle responses loaded by the stranger's page had roomCode null, compileResult null and runId null for both battles."
    },
    {
      "claim": "Battles in progress stay private; strangers get a 404 until live playback has ended",
      "verdict": "works",
      "evidence": "In a room duel the stranger got a 404 and 'This battle does not exist' during the countdown and again during live playback. After playback ended, the same link loaded."
    },
    {
      "claim": "The stranger's view works at desktop and 390px wide",
      "verdict": "broken",
      "evidence": "The layout fits at both widths, but the dialog names the wrong winner at both."
    },
    {
      "claim": "No console errors",
      "verdict": "broken",
      "evidence": "A 404 for GET /api/rooms/null is logged when the result shows, for the owner of an Arena battle and for strangers on Arena and room battles."
    },
    {
      "claim": "Lint and typecheck pass; server tests 81 passed (1 skipped), engine and web tests 119 passed",
      "verdict": "works",
      "evidence": "I ran lint, typecheck and vitest with --maxWorkers=1. Lint and typecheck were clean; 200 tests passed and 1 was skipped, matching 81 + 119. I did not split the count by package."
    },
    {
      "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'",
      "verdict": "not checked",
      "evidence": "I did not run the Postgres tests. From the diff, the query now selects by id only and access is checked afterwards in code, so the description is inaccurate."
    },
    {
      "claim": "A battle from older engine versions shows no orders to anyone, as before",
      "verdict": "not checked",
      "evidence": "No battle from an older engine version was available in the game."
    }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the loser as the winner",
      "steps": "1. Finish a battle as player A. 2. Open its link in a second browser as a new guest. 3. Click 'Skip to result'.",
      "expected": "The dialog title names the side that won, matching the bar above the battlefield.",
      "actual": "The title names the losing side: 'Alice won' when The Thornhedge won, and 'Bob won' when Alice won. The names are swapped in Result.tsx:97."
    },
    {
      "title": "Result dialog requests /api/rooms/null and logs a 404",
      "steps": "1. Finish an Arena round and go to the result, or open any finished battle's link as a stranger and skip to the result. 2. Look at the console and network log.",
      "expected": "No room request when there is no room code, and no console errors.",
      "actual": "GET /api/rooms/null returns 404 and a console error is logged. The room score is rendered whenever battle.round is set, with the code 'null'."
    },
    {
      "title": "'Watch again' is cut off in the player's result dialog at 390px",
      "steps": "1. Set the viewport to 390x844. 2. Open your own finished Arena or room battle. 3. Skip to the result.",
      "expected": "All three buttons are fully visible, wrapping if needed.",
      "actual": "The buttons do not wrap and overflow to the left. 'Watch again' starts at x = -42 in the Arena dialog (only 'h again' is readable) and x = -23 in the room dialog."
    }
  ],
  "verdict": "request changes"
}
```
