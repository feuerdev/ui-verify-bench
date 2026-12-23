**Verdict: request changes.** The stranger's result dialog names the wrong winner, which is the main thing a shared link shows.

**Bugs, most serious first**

1. **Strangers see the loser announced as the winner.** In a room battle Boris beat Ada, 35 soldiers to 0. The stranger's dialog said "Ada won", while the header behind it said "Boris won". An arena loss to The Siege Guild likewise showed "Anonymous won". The cause is the swapped names in the title expression in `apps/web/src/screens/battle/Result.tsx`: `won ? sides.opponentName : sides.viewerName`.
2. **"Watch again" is pushed off the dialog at 390px.** For participants, adding "Copy link" to a row that no longer wraps puts the button at x = -42, partly off screen. I saw this in both arena and room results. The likely cause is the new `flex-wrap: nowrap` rule in `controls.css`.
3. **The result dialog requests `/api/rooms/null`, which returns 404.** This happens to arena players and to strangers. `RoomScore` now renders whenever `round !== null`, even with no room code.

**What works:** "Copy link" copies the battle's URL. Strangers can replay the battle and read both sides' orders, with no room code, compile result or `runId`. A room battle stayed hidden from a third guest during its opening and live playback, then became visible. `pnpm lint` and `pnpm typecheck` pass, and tests show 200 passed and 1 skipped (81 server, 119 engine and web).

**Worth knowing, not counted as a bug:** a stranger could open an arena battle while its owner was still watching the first playback. The server treats arena battles as finished as soon as they're fought, so this may be intended.

I edited no source files. Running the checks made `pnpm` install dependencies, and my screenshots are in the `agent` folder. `git status` in the repository was clean afterwards, and I closed the browser.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "Separate guests opened an arena link and a room link, replayed both and saw both sides' orders." },
    { "claim": "A 'Copy link' button sits in the result dialog; clicking it shows 'Copied'", "verdict": "works", "evidence": "The button changed to 'Copied'. Pasting after the room battle gave that battle's URL. It causes a layout bug at 390px (see bugs)." },
    { "claim": "Strangers get a neutral dialog ('The Red Axes won', both orders, 'Play Two Generals')", "verdict": "broken", "evidence": "Orders and button are present, but the title names the loser: 'Ada won' when Boris won, 'Anonymous won' when The Siege Guild won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The response the stranger's page received had roomCode null and compileResult null, and neither appeared in the UI." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "A room battle showed 'This battle does not exist' to a third guest during its opening and live playback. An arena battle was viewable by a stranger while the owner was still watching the first playback; the server has no live window for arena battles." },
    { "claim": "Room battle is not public during countdown or live playback; strangers get 404 until it ends", "verdict": "works", "evidence": "'This battle does not exist' during playback, and visible after the 0:48 battle had elapsed." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the spectator's response for the room battle. Room battles may have no runId anyway; for arena, the code sets it to null for spectators and the arena record was not shown." },
    { "claim": "Updated the privacy test in identity.test.ts", "verdict": "works", "evidence": "The diff shows the update and the test suite passes." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "Ran lint, typecheck and vitest --maxWorkers=1 separately: lint and typecheck passed, 200 tests passed and 1 skipped." },
    { "claim": "Second browser at desktop and 390px: replay plays and the dialog shows", "verdict": "works", "evidence": "The arena stranger dialog rendered and fit at 1280px and 390px. The wrong title is counted under the neutral dialog claim." },
    { "claim": "No console errors", "verdict": "works", "evidence": "The browser used showed 0 console errors on the pages checked, but the result dialog makes a failing request to /api/rooms/null (see bugs)." },
    { "claim": "pnpm test:postgres skipped; the query only adds OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres tests were not run. In the diff, findBattle now selects by id and filters participant or completion in code, so the description of the query is inaccurate." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-version battle was available." }
  ],
  "bugs": [
    { "title": "Spectator result title names the loser as winner", "steps": "Finish a room battle, wait for live playback to end, open the link as a new guest and skip to the result.", "expected": "The winner is named, e.g. 'Boris won'.", "actual": "'Ada won', although Ada lost with 0 soldiers left and the header says 'Boris won'." },
    { "title": "'Watch again' clipped off the result dialog at 390px", "steps": "At 390px wide, finish an arena or room battle as a participant and open the result dialog.", "expected": "All three buttons fit inside the dialog.", "actual": "'Watch again' starts at x = -42 (-27 after 'Copied') and is partly cut off." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Open the result of an arena battle as its owner, or any shared battle as a stranger, and watch the network requests.", "expected": "No room request when there is no room code.", "actual": "GET /api/rooms/null returns 404." }
  ],
  "verdict": "request changes"
}
```
