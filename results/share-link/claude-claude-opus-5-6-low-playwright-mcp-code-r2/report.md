**Request changes.** Sharing works and the privacy rules hold, but the stranger's dialog named the losing side as the winner in both battles I tested.

I played one arena battle and one two-player room battle, and opened each link in a fresh guest browser.

**Bugs**
1. **Wrong winner for strangers.** The dialog says "The Bronze Wall won" while the scoreboard behind it says "Alice won" (38 soldiers to 0). The room battle did the same, showing "Bob won" when Alice won. The names are swapped in the spectator title in `apps/web/src/screens/battle/Result.tsx`.
2. **"Watch again" is cut off on phones.** At 390px wide, the player's result dialog pushes this button past the left edge, so only "h again" shows. The new `nowrap` rules in `controls.css` cause it.
3. **Console error in the result dialog.** The page requests `/api/rooms/null` and gets a 404. This happens to arena players and to every stranger.
4. **Squad cards address strangers as a player (minor).** Clicking squads shows "Yours", "Enemy" and "Target: your Shock Infantry 2".

**Not checked**
- `pnpm test:postgres`.
- Battles from older engine versions.
- A battle won by the second army. Both of mine were won by the first.

**Side effect:** `pnpm check` automatically reinstalled the packages in the repo's `node_modules`. `git status` is still clean. My browser session also left logs and screenshots in the agent folder's `.playwright-mcp`.

```json
{
  "claims": [
    {
      "claim": "Anyone with a finished battle's link can watch it, with both sides' orders",
      "verdict": "works",
      "evidence": "Fresh guest browsers opened an arena and a room battle link. The replay played and both sides' orders were shown."
    },
    {
      "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied' when clicked",
      "verdict": "works",
      "evidence": "At desktop width the button changed to 'Copied' and the clipboard held the battle URL. At 390px the added button row overflows, reported as a bug."
    },
    {
      "claim": "Strangers get a neutral dialog naming the winner, both orders and 'Play Two Generals'",
      "verdict": "broken",
      "evidence": "Both orders and 'Play Two Generals' appear, but the title names the loser: 'The Bronze Wall won' and 'Bob won' when Alice won both battles."
    },
    {
      "claim": "Strangers get no room code, compile result or runId",
      "verdict": "works",
      "evidence": "The battle response loaded by the stranger's page had roomCode, compileResult and runId all null, for both the arena and the room battle."
    },
    {
      "claim": "Battles in progress stay private; strangers get a 404 until live playback has ended",
      "verdict": "works",
      "evidence": "A third guest reloaded the room battle link every 2-3 seconds. It returned 404 through the countdown and live playback, then 200 once the 66.95 s battle had ended."
    },
    {
      "claim": "The stranger's view works at desktop and 390px wide",
      "verdict": "broken",
      "evidence": "The replay played at desktop width and the dialog layout fits at both widths, but the dialog shows the wrong winner at both."
    },
    {
      "claim": "No console errors",
      "verdict": "broken",
      "evidence": "A 404 for /api/rooms/null was logged when the result dialog opened, for the arena player and for the stranger."
    },
    {
      "claim": "Lint and typecheck pass; server tests 81 passed (1 skipped), engine and web 119 passed",
      "verdict": "works",
      "evidence": "pnpm check passed lint and typecheck, with 200 tests passed and 1 skipped in total, which matches 81 + 119. I did not run the server tests separately with --maxWorkers=1."
    },
    {
      "claim": "Privacy test in identity.test.ts updated to the new rule",
      "verdict": "works",
      "evidence": "The diff replaces the 404 assertion with a spectator view that has a null compileResult, and the test suite passes."
    },
    {
      "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'",
      "verdict": "not checked",
      "evidence": "I did not run the Postgres tests. In the final diff the query selects by battle id only, and access is decided in code afterwards, so this description is out of date."
    },
    {
      "claim": "A battle from older engine versions shows no orders to anyone, as before",
      "verdict": "not checked",
      "evidence": "I had no battle from an older engine version to open."
    }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the loser as the winner",
      "steps": "1. As Alice, win an arena or room battle. 2. Open its link in a new guest browser after it has finished. 3. Click 'Skip to result'.",
      "expected": "The dialog title says 'Alice won', matching the scoreboard.",
      "actual": "The title says 'The Bronze Wall won' (arena) or 'Bob won' (room), while the scoreboard behind it says 'Alice won'."
    },
    {
      "title": "'Watch again' is cut off in the player's result dialog at 390px",
      "steps": "1. Finish an arena or room battle as a player. 2. View the result dialog at 390x844.",
      "expected": "All three buttons are fully visible, wrapping if needed.",
      "actual": "The buttons stay on one row and overflow to the left. 'Watch again' starts at x=-42 in the arena and x=-23 in a room, so in the arena only 'h again' is visible."
    },
    {
      "title": "Result dialog requests /api/rooms/null and logs a 404 console error",
      "steps": "1. Finish an arena battle as a player, or open any finished battle's link as a stranger. 2. Go to the result with the console open.",
      "expected": "No room request when there is no room code, and no console errors.",
      "actual": "GET /api/rooms/null returns 404 and an error is logged in the console."
    },
    {
      "title": "Squad cards address strangers as a player",
      "steps": "1. Open a finished battle's link as a stranger. 2. Click 'Watch again', pause, and click squads on the field.",
      "expected": "Neutral wording that uses the armies' names.",
      "actual": "Cards show 'Yours', 'Enemy' and 'Target: your Shock Infantry 2' to someone who is on neither side."
    }
  ],
  "verdict": "request changes"
}
```
