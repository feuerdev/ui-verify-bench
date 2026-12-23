I'm requesting changes. Sharing mostly works, but I found three bugs. I ran an arena battle and a room battle (Alpha vs Bravo) and opened each link as a new guest. I left every file unchanged.

**What works**
- **Copy link:** the button is in the result dialog. Clicking it shows "Copied", and the clipboard holds `http://localhost:5173/battles/<id>`.
- **What a stranger sees:** the replay plays, with both sides' orders, "Watch again" and "Play Two Generals". There is no seal, no messenger, no run record and no room code. The server sent the stranger `spectator: true`, `runId: null`, `roomCode: null` and `compileResult: null`.
- **Countdown privacy:** while the room battle was counting down and playing live, the stranger got a 404 ("This battle does not exist"). After live playback ended, the same link loaded.

**Bugs**
1. **The stranger's dialog names the loser as the winner.** In the arena battle, Alpha's own dialog said "Defeat" and the page header said "The Bronze Wall won", but the stranger's dialog said "Alpha won". In the room battle, the header said "Alpha won in overtime" (Bravo had 0 soldiers left), but the dialog said "Bravo won". The cause is in `Result.tsx`, where the title uses `won ? sides.opponentName : sides.viewerName`, which is the wrong way round.
2. **Every arena and shared battle now triggers a 404 and a console error.** `RoomScore` now shows whenever `battle.round !== null` and gets the room code as text. When there is no room code, that text is `"null"`. So each of these result dialogs requests `/api/rooms/null`, gets a 404, and logs `Failed to load resource ... /api/rooms/null`. This contradicts "No console errors".
3. **At 390px the player's "Watch again" button is cut off.** The new `flex-wrap: nowrap` rule for narrow screens stops the button row from wrapping. With "Watch again", "Copy link" and "Prepare round 2" in one row, "Watch again" starts at x = -27 and shows as "atch again". The stranger's row has only two buttons, so it fits.

**Not checked:** `pnpm check` and the test counts, the Postgres test, and battles from older engine versions. I did not look at the "could not copy" fallback message.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Arena round 1 result dialog showed 'Copy link'. After clicking, it showed 'Copied' with the status 'Link copied. Anyone with it can watch this battle.' The clipboard held http://localhost:5173/battles/af857599-…" },
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest opened the arena battle and the room battle links. The replay played, both 'X wrote' blocks showed the right orders, and 'Watch again' replayed the battle." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "The dialog is neutral (no seal, no messenger, 'Play Two Generals' link to /), but the title names the loser. Arena battle: header 'The Bronze Wall won', dialog 'Alpha won' (Alpha's own dialog said 'Defeat'). Room battle: header 'Alpha won in overtime', dialog 'Bravo won'." },
    { "claim": "Strangers get no room code or compile result (and spectators no longer get the runId)", "verdict": "works", "evidence": "The stranger's GET /api/battles/<id> response had runId null, roomCode null, compileResult null, spectator true. The room code TZSKZYPD did not appear anywhere on the page." },
    { "claim": "Battles still in progress stay private; room battles return 404 to strangers until live playback has ended", "verdict": "works", "evidence": "During the room battle's countdown and live play, the stranger got a 404 and 'This battle does not exist'. After the live result dialog appeared for the players, a reload loaded the battle for the stranger." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "The stranger's dialog fits at 390px. The player's dialog at 390px clips 'Watch again' off the left edge (left = -27px, shows as 'atch again') because .dialog-actions is now nowrap below 600px." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Both the player's arena result dialog and the stranger's dialog log 'Failed to load resource: 404 … /api/rooms/null'." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "I did not run the test suites." },
    { "claim": "pnpm test:postgres skipped", "verdict": "not checked", "evidence": "The PR says this was not run. I did not run it either." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "I had no battle from an older engine version." }
  ],
  "bugs": [
    { "title": "The stranger's result dialog names the losing general as the winner", "steps": "Player Alpha fights an arena round and loses (their dialog says 'Defeat'). Open the battle link in a new guest browser and skip to the result.", "expected": "Dialog title 'The Bronze Wall won', matching the header 'Round 1 · The Bronze Wall won'", "actual": "Dialog title 'Alpha won'. Same in a room battle: header 'Alpha won in overtime', dialog 'Bravo won'. Result.tsx uses `won ? sides.opponentName : sides.viewerName`, which is the wrong way round." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404 console error", "steps": "Finish any arena battle as its player, or open any shared battle as a stranger. Check the network log and the console.", "expected": "No room request when there is no room code, and no console errors", "actual": "GET /api/rooms/null returns 404 and the console logs 'Failed to load resource … /api/rooms/null'. RoomScore now shows whenever round !== null and gets code `${battle.roomCode}`, which is the text 'null'." },
    { "title": "'Watch again' is cut off in the player's result dialog at 390px", "steps": "Finish an arena round as the player, then resize to 390x844 with the result dialog open.", "expected": "All action buttons visible, wrapping if needed", "actual": "The row is nowrap: 'Watch again' starts at x = -27 and shows as 'atch again', next to 'Copied' and 'Prepare round 2'" }
  ],
  "verdict": "request changes"
}
```
