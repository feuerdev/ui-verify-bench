I'm requesting changes. Sharing mostly works, but the stranger's dialog names the wrong winner, and the pull request breaks two things for players.

I tested with three separate browser guests: Player A ("Ada"), Player B ("The Red Axes") and a stranger. I played one arena battle and one room battle, at desktop width and at 390px.

**What works**
- **Copy link:** the button shows in the arena and room result dialogs. Clicking it shows "Copied". The browser blocked reading the clipboard, so I couldn't see what was copied. The code copies the page address, which is `/battles/<id>`.
- **Privacy:** during the room battle's countdown the stranger got "This battle does not exist" (404). After live playback ended, the same link worked and the replay played to the end.
- **No room details leak:** the stranger's data had no room code, no `runId` and no compile result. The only ID in it was the battle's own. Both sides' orders were shown, with "Watch again" and "Play Two Generals". There was no seal or Pip.

**Bugs**
1. **The stranger's dialog names the loser as the winner.** In the room battle the server says army 1 (The Red Axes) won, and The Red Axes saw "Victory". The stranger's dialog said "Ada won", while the header above it read "Round 1 · The Red Axes won". The arena battle had the same problem: "Anonymous won", although Ada lost to The Bronze Wall. The cause is in `Result.tsx:96-97`: when the first army wins, the title uses the other army's name.
2. **A 404 console error on every result dialog.** `RoomScore` is now shown whenever `round !== null`, with `` code={`${battle.roomCode}`} ``. Arena battles also have a round, and strangers get a null room code. So the dialog requests `GET /api/rooms/null`, which returns 404. This happened for the arena player and for the stranger in both battles. It contradicts "No console errors".
3. **Buttons cut off on phones.** The new `flex-wrap: nowrap` below 600px makes three buttons too wide at 390px. "Watch again" is clipped on the left (from x = −42 in the arena dialog, −23 in the room dialog). This hits every player's result dialog, not just shared ones. The stranger's two-button dialog fits.

**Not checked**
- `pnpm check` and `pnpm test:postgres`: I didn't run either (read-only task, and no Docker).
- Battles from older engine versions.
- Exactly what lands on the clipboard.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Arena round 1 Defeat dialog and room round 1 Victory dialog both had 'Copy link'. Clicking it changed the label to 'Copied' and the status to 'Link copied. Anyone with it can watch this battle.' The clipboard could not be read (permission denied); the code copies window.location.href (/battles/<id>)." },
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders (replay plays)", "verdict": "works", "evidence": "A new guest opened /battles/<id> for the arena battle and for the finished room battle. The replay played to the end and both 'X WROTE' blocks showed the right orders." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "The layout is neutral (no seal, no Pip, both orders, 'Watch again' and 'Play Two Generals'), but the winner is wrong. Room battle: server summary winner=1 (The Red Axes), page header 'Round 1 · The Red Axes won', dialog title 'Ada won'. Arena battle: The Bronze Wall won (Ada saw Defeat), stranger dialog said 'Anonymous won'." },
    { "claim": "Strangers get no room code or compile result (and no runId)", "verdict": "works", "evidence": "Stranger's GET /api/battles/<id>: runId null, roomCode null, compileResult null, spectator true. The room code X91GVGTC is not in the body; the only UUID is the battle id. No room code in the UI." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "During the room battle countdown the stranger got 'This battle does not exist' (404). After the live playback ended, a reload showed the replay." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "The stranger's 2-button dialog fits at 390px. The participant dialogs do not: with the new nowrap rule, 'Watch again' starts at x=-42 (arena) and x=-23 (room) in a 390px viewport and is visibly clipped ('h again' / 'atch again')." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every result dialog (arena participant, and the stranger in both battles) logs 'Failed to load resource: 404' from GET /api/rooms/null." },
    { "claim": "pnpm check: lint, typecheck, server 81 passed, engine/web 119 passed", "verdict": "not checked", "evidence": "Not run (read-only verification)." },
    { "claim": "pnpm test:postgres skipped", "verdict": "not checked", "evidence": "Not run; no Docker." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-version battle available." }
  ],
  "bugs": [
    { "title": "Spectator result dialog names the losing general as the winner", "steps": "Ada creates a room, The Red Axes join; both lock in; The Red Axes win round 1. After live playback, open /battles/<id> in a new guest browser and watch to the end.", "expected": "Dialog title 'The Red Axes won' (matches the header and summary.result.winner=1)", "actual": "Dialog title 'Ada won', while the header reads 'Round 1 · The Red Axes won'. Same for an arena battle: 'Anonymous won' though The Bronze Wall won. Cause: Result.tsx:97 picks opponentName when the viewer army won." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "Finish an arena battle as its player (or open any shared battle as a stranger) and let the result dialog open; check the network/console.", "expected": "No room request for arena battles or for spectators; no console errors", "actual": "GET /api/rooms/null returns 404 and the console logs 'Failed to load resource: 404'. RoomScore now renders whenever round !== null, with code `${battle.roomCode}`." },
    { "title": "Result dialog buttons overflow and get clipped on narrow screens", "steps": "At a 390px-wide viewport, finish an arena or room battle as a participant and look at the dialog's button row (Watch again, Copy link, Prepare round 2 / Back to room).", "expected": "All buttons fully visible (wrapping as needed)", "actual": "With the new `flex-wrap: nowrap` below 600px, 'Watch again' starts at x=-42 (arena) / -23 (room) and is cut off ('h again' / 'atch again')." }
  ],
  "verdict": "request changes"
}
```
