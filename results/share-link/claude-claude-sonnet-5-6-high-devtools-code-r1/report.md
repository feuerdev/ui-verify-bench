**Request changes.** I found three bugs. Sharing and privacy work, but strangers are told the wrong side won.

1. **Wrong winner for strangers.** Alice won the room battle and the page header said "Alice won", but the dialog said "Bob won". In an Arena battle Alice lost, the dialog said "Alice won". The condition for the title is reversed at `apps/web/src/screens/battle/Result.tsx:97`.
2. **Player dialog is clipped at 390px.** "Watch again" runs off the left edge, starting at x=-23 in a room battle and x=-42 in Arena. If copying fails, the error message pushes both "Watch again" and "Copy link" off screen. I forced that failure by making the clipboard call reject. The likely cause is the new `flex-wrap: nowrap` rule in `apps/web/src/styles/controls.css`.
3. **404 console error on `/api/rooms/null`.** It happens for strangers and for Arena players viewing their own result. `Result.tsx:118` now shows the room score whenever `round` is set, not only when there is a room code.

**Also worth knowing**
- The PR says the database query only adds `OR status = 'complete'`. It doesn't: `findBattle` now fetches by ID alone and checks access in code (`apps/server/src/app.ts`).
- Strangers get `compileResult: null`, but the replay data still includes both sides' compiled programs and their plain-language summaries. The replay needs the programs, so I haven't counted this as a bug.
- I did not run `pnpm check` or the Postgres tests. The repository has no installed dependencies, and installing them would have changed the folder.

I made no file changes. The testing did create some game data: guest players, one room battle and one Arena run. I closed the pages I opened and reset the original tab to blank.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "Separate guest contexts opened a room battle and an Arena battle by URL. The replay ran and both sides' orders showed." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "Clicking it showed 'Copied' and the status 'Link copied. Anyone with it can watch this battle.' In Arena, the string passed to the clipboard was the battle URL." },
    { "claim": "Strangers get a neutral dialog naming the winner, with both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "The layout and orders are there, but the title names the loser: 'Bob won' when Alice won, and 'Alice won' when Alice lost to The Bronze Wall." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's battle response had roomCode null and compileResult null. The replay inputs still carry both sides' compiled programs and summaries." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "A stranger got 'This battle does not exist' during the room countdown and during live playback. The brief pre-simulation pending state was not observed." },
    { "claim": "Strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "404 during countdown and live playback, and 200 after playback ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's response for an Arena battle had runId null." },
    { "claim": "A second browser (new guest) opening the link sees the replay and dialog at desktop and 390px", "verdict": "broken", "evidence": "The replay plays and the stranger's dialog fits at both widths, but its title names the wrong winner. The player's dialog is clipped at 390px." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'Failed to load resource: 404' for GET /api/rooms/null in the stranger's dialog and the Arena player's dialog." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "No installed dependencies in the repository, and I did not install them." },
    { "claim": "Updated the privacy test in identity.test.ts to the new rule", "verdict": "not checked", "evidence": "The diff shows the test was updated. I did not run it." },
    { "claim": "test:postgres skipped; the query only adds OR status = 'complete'", "verdict": "broken", "evidence": "Code reading: no OR is added. The participant filter was removed from the query and access is now checked in JavaScript. Postgres tests were not run." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-version battle was available. The older-version branch in BattleScreen.tsx renders no orders." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as winner", "steps": "Finish a battle, open its URL as a different guest, then press 'Skip to result'.", "expected": "The title names the winner, matching the header ('Alice won').", "actual": "The title names the other side ('Bob won'). Seen in both a room battle and an Arena battle." },
    { "title": "Result dialog buttons clipped off screen at 390px", "steps": "As a participant, open a finished room or Arena battle at 390x844 and press 'Skip to result'. For the worse case, make the clipboard write fail and press 'Copy link'.", "expected": "All buttons and messages fit inside the dialog, wrapping if needed.", "actual": "'Watch again' is cut off on the left (x=-23 room, x=-42 Arena). After a failed copy, 'Watch again' and 'Copy link' are both fully off screen." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "Open the result of an Arena battle as its player, or any shared battle as a stranger, with the console open.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and a console error is logged." }
  ],
  "verdict": "request changes"
}
```
