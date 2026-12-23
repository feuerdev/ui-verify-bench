**Request changes.** The link sharing and privacy rules mostly work, but strangers are told the wrong winner.

**Bugs, most serious first**
1. **Wrong winner for strangers.** The dialog title names the loser. It happened in both battles I watched as a stranger: "Aldric won" under a header reading "The Thornhedge won", then again under "Berta won". The cause is the swapped names at `apps/web/src/screens/battle/Result.tsx:97`.
2. **404 on `/api/rooms/null`.** It appears on the Arena result dialog for the owner, and on the stranger's dialog for both Arena and room battles. The condition at `Result.tsx:124-126` changed from `roomCode` to `round !== null`.
3. **"Watch again" is cut off at 390px.** With three buttons in the participant's dialog, the new `nowrap` rule in `controls.css` pushes it off the left edge.
4. **Minor: a copied link can fail for a while.** In a room battle, choosing "Watch on my own" and then "Skip to result" offers "Copy link" while live playback is still running. A stranger gets "This battle does not exist" until it ends. I saw the 404 in that window but did not click "Copy link" there.

**Also worth knowing**
- **Compiled plans are visible to strangers.** `compileResult` is null, but the replay data includes both armies' compiled programs and their summaries. The replay needs them, so decide whether that fits "no compile result".
- **Pip's line looked wrong.** Pip said "Without orders the troops just charged" although I had written orders. This PR doesn't change that code, and it may be the fixture compiler, so I didn't count it.

`pnpm check` passes: lint, typecheck, and 200 tests with 1 skipped. Running it made pnpm install dependencies in the repository; `git status` showed no changes afterwards. I closed the extra pages and left the last tab blank.

```json
{
  "claims": [
    { "claim": "Anyone with the link can watch a finished battle, with both sides' orders", "verdict": "works", "evidence": "A new guest replayed an Arena battle and a room battle and saw both sides' orders." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "Clicked in the Arena result dialog: the label became 'Copied' and the status read 'Link copied. Anyone with it can watch this battle.' The clipboard contents were not read." },
    { "claim": "Strangers get a neutral dialog titled with the winner ('The Red Axes won'), both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Layout, orders and button are present and the button leads to the game, but the title names the loser: 'Aldric won' when The Thornhedge won, and again when Berta won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Room battle response had roomCode null and compileResult null. Compiled programs are still in the replay inputs." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the spectator response for the room battle. The Arena spectator response body was not inspected." },
    { "claim": "Battles still in progress stay private, including room battles during countdown and live playback", "verdict": "works", "evidence": "Stranger got 'This battle does not exist' during the countdown and during live playback, then saw the battle after it ended." },
    { "claim": "Stranger view works at desktop and 390px wide", "verdict": "works", "evidence": "At 390px the stranger dialog fit with both buttons; the wrong title appears at both widths. The participant dialog is clipped at 390px (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 for /api/rooms/null on the Arena owner's result dialog and on stranger dialogs." },
    { "claim": "pnpm check: lint and typecheck pass, 81 server and 119 engine/web tests pass, 1 skipped", "verdict": "works", "evidence": "Ran pnpm check: lint and typecheck passed, 200 tests passed, 1 skipped. Run with default workers, not --maxWorkers=1." },
    { "claim": "Privacy test in identity.test.ts updated to the new rule", "verdict": "works", "evidence": "The diff shows the update and the test suite passes." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres tests were not run. In the diff the participant filter is actually removed from the query and the check is done in code." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-engine battle was available." }
  ],
  "bugs": [
    { "title": "Spectator result dialog names the loser as winner", "steps": "Finish a battle, open its link as another guest, press 'Skip to result'.", "expected": "Title names the winner, matching the header.", "actual": "Title says 'Aldric won' while the header says 'The Thornhedge won' or 'Berta won'." },
    { "title": "Result dialog requests /api/rooms/null and gets 404", "steps": "Fight an Arena round and skip to result, or open any finished battle as a stranger and skip to result.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." },
    { "title": "'Watch again' clipped in the result dialog at 390px", "steps": "As the Arena battle's owner, set a 390px viewport and skip to result.", "expected": "All three buttons fully visible.", "actual": "'Watch again' is cut off past the left edge of the dialog." },
    { "title": "Copy link offered before the link works for others", "steps": "In a room battle, press 'Watch on my own', then 'Skip to result' while live playback is still running. Open the same URL as a stranger.", "expected": "The link works, or the button waits or says when it will work.", "actual": "The dialog shows 'Copy link', but the stranger gets 'This battle does not exist' until live playback ends." }
  ],
  "verdict": "request changes"
}
```
