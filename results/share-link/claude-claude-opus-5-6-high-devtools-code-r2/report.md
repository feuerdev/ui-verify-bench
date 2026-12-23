**Request changes.** Sharing by link works and the privacy rules hold, but I found three bugs, and the first defeats the point of the feature.

## Bugs
1. **Strangers are told the wrong winner.** In both battles I shared, the dialog named the loser. In the Arena battle it said "Alice won" while the page header said "The Grey Fletchers won in overtime". The two names are swapped in the title at `apps/web/src/screens/battle/Result.tsx:97`.
2. **The result dialog causes a console error.** It requests `/api/rooms/null` and gets a 404. This happens to the player after an Arena battle, and to strangers on any shared battle. The old check for a room code was replaced with `battle.round !== null`, which is also true when there is no room code.
3. **"Watch again" is cut off for players at 390px.** With three buttons and wrapping turned off below 600px (`controls.css:931`), the button runs off the dialog's left edge. The stranger's two-button dialog fits.

## What works
- **Copy link:** the button changes to "Copied".
- **Shared replay:** it plays for a new guest and shows both sides' orders. "Watch again" and "Play Two Generals" both work.
- **Privacy:** a stranger got "This battle does not exist" during a room battle's countdown and live playback, then could watch once it ended. The room battle's response to the stranger had no run ID, room code or compile result.
- **Room score and lab battles:** both dialogs still work.

## Not checked
- **Copied link:** the browser blocked reading the clipboard, so I opened the battle's address directly.
- **Postgres tests:** I did not run them.
- **Battles from older engine versions:** I had none to open.

When I ran the checks, `pnpm` also reinstalled the dev dependencies in the `code` folder. `git status` there is still clean.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A separate guest opened a finished Arena battle and a finished room battle by URL. The replay played and the dialog showed both sides' orders." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied' when clicked", "verdict": "works", "evidence": "After Arena round 1 the dialog showed 'Copy link'; clicking it changed the label to 'Copied' with the status 'Link copied. Anyone with it can watch this battle.' The clipboard content could not be read (permission denied)." },
    { "claim": "Strangers get a neutral dialog naming the winner ('The Red Axes won')", "verdict": "broken", "evidence": "The dialog names the loser. Arena battle: dialog 'Alice won', header 'The Grey Fletchers won in overtime'. Room battle: dialog 'Bob won', header 'Alice won'." },
    { "claim": "The stranger's dialog shows both orders and 'Play Two Generals'", "verdict": "works", "evidence": "Both 'wrote' sections and the 'Play Two Generals' link were present; clicking the link opened the Arena start page." },
    { "claim": "Strangers get no room code or compile result, and no runId", "verdict": "works", "evidence": "The battle response loaded by the stranger's page for the room battle had runId null, roomCode null and compileResult null, and the dialog showed none of them." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "The stranger got a 404 and 'This battle does not exist' during the room battle's countdown and again during live playback. After it ended, a reload showed the replay." },
    { "claim": "The stranger's view works at desktop and 390px wide", "verdict": "works", "evidence": "The stranger's dialog and its two buttons fit at desktop width and at 390px. The wrong winner title appears at both sizes and is reported separately." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'Failed to load resource: 404' was logged when the result dialog opened, from GET /api/rooms/null, for the player in the Arena battle and for the stranger in both battles." },
    { "claim": "Lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "Ran them locally: lint and typecheck clean, server project 81 passed and 1 skipped with --maxWorkers=1, engine project 119 passed." },
    { "claim": "The privacy test in identity.test.ts was updated for the new rule", "verdict": "works", "evidence": "The diff shows the test now expects a stranger to get spectator true and compileResult null for a finished battle; the server tests pass." },
    { "claim": "pnpm test:postgres was skipped because the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "Did not run the Postgres tests. In the final diff the query selects by battle id only and the access check is done in code, so the description of the query is out of date." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available in the game." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the losing side as the winner", "steps": "1. Finish an Arena or room battle. 2. Open its link in a browser with a different guest. 3. Let the replay finish or press 'Skip to result'.", "expected": "The dialog title names the side that won, matching the page header, e.g. 'The Grey Fletchers won'.", "actual": "The title names the loser: 'Alice won' while the header says 'The Grey Fletchers won in overtime'; 'Bob won' while the header says 'Alice won'." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404 console error", "steps": "1. Fight an Arena battle and press 'Skip to result', or open any finished battle's link as a stranger and go to the result. 2. Look at the console and network requests.", "expected": "No room request when the battle has no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and the console logs 'Failed to load resource: the server responded with a status of 404 (Not Found)'." },
    { "title": "'Watch again' is cut off in the player's result dialog at 390px", "steps": "1. As a player in the battle, open it at a 390px wide viewport. 2. Press 'Skip to result' and look at the dialog's buttons.", "expected": "All three buttons are fully visible, wrapping if needed.", "actual": "The buttons stay on one line and overflow to the left. 'Watch again' starts at x=-42 in the Arena battle and x=-23 in the room battle, while the dialog starts at x=19, so its icon and first letters are cut off." }
  ],
  "verdict": "request changes"
}
```
