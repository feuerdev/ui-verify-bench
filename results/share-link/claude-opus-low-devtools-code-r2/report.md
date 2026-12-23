I'm requesting changes. Sharing mostly works, but people who open the link are told the wrong winner.

**How I tested:** I made a room with two guests, Alice and Bob. Alice brought 2 Spearmen ("Spearmen hold the line") and Bob brought 3 Cavalry ("Cavalry charge the archers"). A third guest in a separate browser context opened the battle's link.

**What works:**
- **Private while running:** while the battle was still playing, the third guest got "This battle does not exist".
- **Copy link:** Alice's dialog showed "Victory", the score and "Copy link". Clicking it changed the button to "Copied" with "Link copied. Anyone with it can watch this battle."
- **Neutral dialog:** after playback ended, the third guest got both generals' orders, "Watch again" and "Play Two Generals". There was no room score or Pip message.
- **No leaked data:** the battle data the page loaded had `spectator: true` and an empty `runId`, `roomCode` and `compileResult`.
- **390px wide:** the replay screen loaded and laid out fine.

**Bugs I found:**
1. **The stranger is told the loser won.** Alice won (her dialog said "Victory"), but the stranger's dialog said "Bob won". In `Result.tsx` the spectator title swaps the two names: when the winner is the viewing side, it shows the other general's name.
2. **A request for room "null" fails with an error.** The room score is now drawn whenever the battle has a round, and its code is built as `${battle.roomCode}`. Strangers have no room code, so the page requests `/api/rooms/null`, gets a 404, and logs a console error. The PR says there are no console errors.

**Not checked:**
- **Tests:** I didn't run `pnpm check` or the test suites, because this was a read-only task.
- **Dialog at 390px:** the viewport change reloaded the page, so I only saw the replay screen at that width, not the result dialog.
- **Older engine versions:** I didn't try a battle from an older version.

```json
{
  "claims": [
    { "claim": "Result dialog shows 'Copy link', clicking it shows 'Copied'", "verdict": "works", "evidence": "Alice's Victory dialog had a 'Copy link' button; after clicking it read 'Copied' with the status 'Link copied. Anyone with it can watch this battle.'" },
    { "claim": "Strangers get a neutral dialog ('The Red Axes won', both orders, 'Play Two Generals')", "verdict": "broken", "evidence": "The stranger saw both orders, 'Watch again' and 'Play Two Generals', but the title said 'Bob won' although Alice won (her dialog said 'Victory'). The spectator title uses the wrong general's name." },
    { "claim": "Strangers get no room code or compile result; spectators no longer get the runId", "verdict": "works", "evidence": "The battle data the stranger's page loaded had spectator:true, runId:null, roomCode:null, compileResult:null." },
    { "claim": "Battles still in progress stay private (404 until live playback ends)", "verdict": "works", "evidence": "While the battle was playing, the stranger got 'This battle does not exist'. After playback ended, the stranger could load it." },
    { "claim": "Replay plays for a stranger, at desktop and 390px wide", "verdict": "works", "evidence": "Replay loaded with 'Alice's army' against 'Bob's army' and a 0:14 timeline, at desktop and at 390px. At 390px only the replay screen was seen, not the result dialog." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "The stranger's page requested GET /api/rooms/null, got a 404 and logged a console error." },
    { "claim": "pnpm check, server, engine and web tests pass", "verdict": "not checked", "evidence": "Not run; this was a read-only task." },
    { "claim": "Updated privacy test in identity.test.ts", "verdict": "not checked", "evidence": "Read the diff only; the test was not run." },
    { "claim": "Older-engine battles show no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-version battle was available." }
  ],
  "bugs": [
    { "title": "Spectator result title names the losing general as the winner", "steps": "Two guests play a room round (Alice won). A third guest opens /battles/<id> after playback ends.", "expected": "Dialog titled 'Alice won'", "actual": "Dialog titled 'Bob won'. Result.tsx shows opponentName when the winner is the viewer's side, and the other way round." },
    { "title": "Spectator page requests /api/rooms/null and logs a 404", "steps": "A third guest opens a finished room battle link and waits for the result dialog.", "expected": "No room request and no console error for strangers", "actual": "RoomScore is drawn whenever battle.round !== null, with code `${battle.roomCode}` = 'null'. GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
