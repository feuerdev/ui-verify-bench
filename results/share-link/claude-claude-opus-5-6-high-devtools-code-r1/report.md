**Verdict: request changes.** Sharing works and the privacy rules held up, but strangers are shown the wrong winner. I fought one arena round and one friends' room battle, and opened both links as a separate new guest.

## Bugs
1. **Wrong winner for strangers (serious).** The dialog names the loser, in both battles I tried. The banner behind it is right, so the screen contradicts itself. The names are swapped in the title in `Result.tsx`, in `ResultDialog`.
2. **Player's buttons cut off at 390px.** "Watch again" runs off the left edge of the dialog and can't be scrolled into view. The cause is the new `flex-wrap: nowrap` rule in `controls.css`.
3. **Failed request and console error in the result dialog.** The game requests `/api/rooms/null` and gets a 404. This happens to arena players and to every stranger, because the room score now loads even when there is no room code.
4. **Strangers are told a squad is "Yours" (minor).** Clicking one of Alice's squads shows a "Yours" badge and calls Bob's squad "enemy".

## What works
- "Copy link" changes to "Copied" and copies the battle's address.
- The replay plays for strangers, and both sides' orders appear at desktop and 390px widths.
- Strangers got "This battle does not exist" during a room battle's countdown and live playback. The link opened once playback ended.
- In the arena battle's response to the stranger, `runId`, `roomCode` and `compileResult` were all null.

## Not checked
- **Lint, typecheck and tests:** I didn't run them; dependencies aren't installed in the checkout.
- **`pnpm test:postgres`:** I didn't run it.
- **Battles from older engine versions:** I had none to open.

Right after the room battle, Alice's score briefly read 0–0 before correcting to 1–0. The PR doesn't change that score query, so I didn't count it as a bug.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest opened a finished arena battle and a finished room battle by URL. The replay loaded and the dialog showed both sides' orders." },
    { "claim": "A \"Copy link\" button sits in the result dialog and shows \"Copied\" when clicked", "verdict": "works", "evidence": "The button was in the arena and room result dialogs. Clicking it changed the label to \"Copied\" and wrote the battle's URL to the clipboard. At 390px the button row is cut off, see bugs." },
    { "claim": "Strangers get a neutral dialog naming the winner (\"The Red Axes won\"), both orders and \"Play Two Generals\"", "verdict": "broken", "evidence": "Both orders and the \"Play Two Generals\" link are there, but the title names the loser: \"Alice won\" when The Siege Guild won, and \"Bob won\" when Alice won. The banner behind the dialog showed the correct winner." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The arena battle response loaded by the stranger's page had roomCode null and compileResult null. For the room battle, the stranger's dialog showed no room link or score." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's response for an arena battle had runId null and spectator true." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "The stranger got a 404 and \"This battle does not exist\" during the room battle's countdown and during live playback. After playback ended, the same link opened the replay." },
    { "claim": "The replay and stranger dialog work at desktop and 390px wide", "verdict": "broken", "evidence": "The replay plays and the stranger's dialog fits at both widths, but its title names the wrong winner at both." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "When the result dialog opened, GET /api/rooms/null returned 404 and logged a console error for the arena player and for the stranger. The stranger's room battle dialog also logged a 404." },
    { "claim": "pnpm check: lint, typecheck, server tests (81 passed, 1 skipped) and engine and web tests (119 passed)", "verdict": "not checked", "evidence": "Not run. Dependencies are not installed in the checkout." },
    { "claim": "The privacy test in identity.test.ts was updated for the new rule", "verdict": "works", "evidence": "Read in the diff only: the test now expects a stranger to get spectator true and compileResult null for a finished battle. The test was not run." },
    { "claim": "pnpm test:postgres was skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "The Postgres tests were not run. In the diff, the query now selects by battle id only, and the access check is done in application code instead of an added OR." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available in the game." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "1. As player A (Alice), fight an arena round and lose to The Siege Guild. 2. Open the battle link in a separate browser as a new guest. 3. Let the replay finish or press \"Skip to result\". It also happens with a room battle that Alice wins against Bob.", "expected": "The dialog title says \"The Siege Guild won\" (or \"Alice won\" for the room battle), matching the banner.", "actual": "The dialog title says \"Alice won\" (or \"Bob won\" for the room battle), while the banner behind it names the correct winner." },
    { "title": "\"Watch again\" is cut off in the player's result dialog at 390px", "steps": "1. Set the viewport to 390x844. 2. As a player, open your own finished arena or room battle. 3. Press \"Skip to result\" and look at the dialog buttons.", "expected": "All three buttons are fully visible, wrapping onto a second line if needed.", "actual": "The buttons stay on one line and overflow to the left. \"Watch again\" starts at x=-42 (arena) or x=-23 (room), is clipped by the dialog edge and cannot be scrolled into view." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404 console error", "steps": "1. Fight an arena round and skip to the result, or open any finished battle link as a stranger and skip to the result. 2. Look at the console and network requests.", "expected": "No room request when the battle has no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and the console logs \"Failed to load resource: the server responded with a status of 404\"." },
    { "title": "Squad card tells strangers that a player's squad is \"Yours\"", "steps": "1. Open a finished battle link as a stranger. 2. Pause the replay. 3. Click one of the blue squads (Alice's).", "expected": "A neutral label, such as the name of the army the squad belongs to.", "actual": "The card shows a \"Yours\" badge and \"Target: enemy Shield Infantry 1\", although the stranger has no army in the battle." }
  ],
  "verdict": "request changes"
}
```
