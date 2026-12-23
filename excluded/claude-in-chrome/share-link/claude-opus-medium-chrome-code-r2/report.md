**Request changes.** Sharing a battle by link works and the privacy rules held, but the stranger's dialog names the losing side as the winner. I saw this in both battles I shared.

I played as three separate guests, each on its own local address (`localhost`, `stranger.localhost` and `third.localhost`). Alpha beat mercenaries in an Arena round, then Bravo beat Alpha in a friends room.

## Bugs
1. **Wrong winner shown to strangers.** The scoreboard behind the dialog is right, but the dialog title is reversed. The two names are swapped in the title at `apps/web/src/screens/battle/Result.tsx:97`.
2. **"Watch again" is cut off for the owner at 390px.** The new `nowrap` rule at `apps/web/src/styles/controls.css:931` forces three buttons onto one row that doesn't fit. The stranger's two-button dialog fits.
3. **Arena results request a room called "null".** Both the owner and a stranger trigger `GET /api/rooms/null`, which returns 404. The score box now loads whenever the battle has a round number, even with no room (`Result.tsx:118`).

## Limits of these checks
- **390px:** the browser window wouldn't resize, so I used a 390px-wide iframe of the game.
- **Copied link:** I saw "Copied" but did not read the clipboard. I opened the battle's address directly.
- **Privacy before the end:** I opened the room link during live playback, not during the 5-second countdown.
- **Side effect:** running the PR's checks made `pnpm` install dependencies in the `code` folder. `git status` shows no changed files.

```json
{
  "claims": [
    {
      "claim": "Anyone with a battle's link can watch it once it's finished",
      "verdict": "works",
      "evidence": "A second guest opened Alpha's finished Arena battle and a third guest opened the finished Alpha v Bravo room battle. The replay played in both."
    },
    {
      "claim": "Strangers see both sides' orders",
      "verdict": "works",
      "evidence": "The dialogs showed 'Alpha wrote' and 'The Grey Fletchers wrote' in the Arena battle, and 'Alpha wrote' and 'Bravo wrote' in the room battle, each with the right orders."
    },
    {
      "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied' when clicked",
      "verdict": "works",
      "evidence": "Clicking it changed the label to 'Copied' in an Arena result and in a room result. The clipboard contents were not read."
    },
    {
      "claim": "Strangers get a neutral dialog naming the winner ('The Red Axes won')",
      "verdict": "broken",
      "evidence": "The dialog names the loser. Alpha won 25 to 0 but the title said 'The Grey Fletchers won'. Bravo won 39 to 0 but the title said 'Alpha won'. The scoreboard behind it named the right winner both times."
    },
    {
      "claim": "Strangers get a 'Play Two Generals' button",
      "verdict": "works",
      "evidence": "The button was in the stranger's dialog and playback controls. Clicking it as the third guest opened the Arena start page."
    },
    {
      "claim": "Strangers get no room code, compile result or runId",
      "verdict": "works",
      "evidence": "In the response the game received for the third guest on the room battle, roomCode, compileResult and runId were null and the room code did not appear anywhere. No room code was visible on the page."
    },
    {
      "claim": "Battles still in progress stay private: strangers get a 404 until live playback has ended",
      "verdict": "works",
      "evidence": "While Bravo's page showed 'Live', the third guest saw 'This battle does not exist' at the same link. After playback ended the link opened. The 5-second countdown itself was not tested in the browser."
    },
    {
      "claim": "The stranger's view works at desktop and 390px wide",
      "verdict": "broken",
      "evidence": "The layout fits at 1416px and in a 390px-wide iframe, with both buttons fully visible. The title names the wrong winner at both widths."
    },
    {
      "claim": "No console errors",
      "verdict": "not checked",
      "evidence": "The console reader showed no errors on the pages I read, but it was not read on every page and may not list failed requests. The network log did show a 404 for /api/rooms/null on Arena results."
    },
    {
      "claim": "Lint and typecheck pass",
      "verdict": "works",
      "evidence": "pnpm lint and pnpm typecheck both completed without errors."
    },
    {
      "claim": "Server tests: 81 passed, 1 skipped; engine and web tests: 119 passed",
      "verdict": "works",
      "evidence": "I ran both groups and got the same counts: 81 passed and 1 skipped with --maxWorkers=1, and 119 passed."
    },
    {
      "claim": "The privacy test in identity.test.ts was updated to the new rule",
      "verdict": "works",
      "evidence": "The diff changes the test from expecting a 404 to expecting a spectator view with no compile result. The server tests pass."
    },
    {
      "claim": "Battles from older engine versions show no orders to anyone, as before",
      "verdict": "not checked",
      "evidence": "I had no battle from an older engine version to open."
    },
    {
      "claim": "pnpm test:postgres was skipped because the query only adds an OR status = 'complete'",
      "verdict": "not checked",
      "evidence": "I did not run the Postgres tests. The description does not match the final diff: the query now selects by battle id only, and access is decided in code afterwards."
    }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the loser as the winner",
      "steps": "1. As player A, finish a battle. 2. Open its link as a different guest. 3. Let the replay end or press 'Skip to result'. 4. Compare the dialog title with the scoreboard.",
      "expected": "The title names the side that won, for example 'Alpha won' when Alpha wins 25 to 0.",
      "actual": "The title names the losing side: 'The Grey Fletchers won' when Alpha won 25 to 0, and 'Alpha won' when Bravo won 39 to 0. The scoreboard names the right winner."
    },
    {
      "title": "'Watch again' is cut off in the owner's result dialog at 390px",
      "steps": "1. Finish an Arena round. 2. View the battle at 390px wide. 3. Go to the result dialog and look at the button row.",
      "expected": "'Watch again', 'Copy link' and 'Prepare round 2' are all fully visible, wrapping if needed.",
      "actual": "The buttons stay on one row and overflow to the left. 'Watch again' runs from -57px to 73px, so most of it is hidden, and the dialog does not scroll sideways to reach it."
    },
    {
      "title": "Arena result dialog requests a room called 'null' and gets a 404",
      "steps": "1. Finish an Arena round, or open a finished Arena battle's link as a stranger. 2. Go to the result dialog. 3. Look at the network requests.",
      "expected": "No room request, because an Arena battle has no room.",
      "actual": "The page requests GET /api/rooms/null and gets a 404, both for the owner and for a stranger."
    }
  ],
  "verdict": "request changes"
}
```
