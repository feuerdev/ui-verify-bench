I'm requesting changes. Sharing mostly works, but strangers see the wrong winner, the player's result dialog is cut off at 390px wide, and every result dialog now logs a console error.

**What works**
- **Copy link:** in player A's result dialog, "Copy link" changes to "Copied" and announces "Link copied. Anyone with it can watch this battle."
- **Stranger view:** a stranger in a separate guest context can open the link, play the replay and use "Watch again". They see both sides' orders and "Play Two Generals", and no Pip, seal, run record or room score.
- **Hidden fields:** the stranger's battle response has `spectator: true` with `runId`, `roomCode` and `compileResult` all null.
- **Room privacy:** during a room battle's countdown and live playback, the stranger got "This battle does not exist". After playback ended, a reload showed the battle.
- **Players unaffected:** both room players still see Victory/Defeat, "Score after round 1" and "Back to room".

**Bugs**
1. **The stranger's title names the loser.** In an arena battle the dialog said "Anonymous won" while the banner said "The Iron Lances won" and Anonymous had 0 soldiers left. In a room battle it said "Alda won" while the server's own result had Red Axes as the winner. The cause is in `Result.tsx`: the title uses `won ? sides.opponentName : sides.viewerName`, which is the wrong way round.
2. **"Watch again" is cut off at 390px wide.** The new `flex-wrap: nowrap` rule for narrow screens pushes the first of the player's three buttons off the left edge (it starts at x = -27). The stranger's dialog has only two buttons and fits.
3. **A failed request on every result dialog.** `RoomScore` now shows whenever `battle.round !== null` and asks for `` `${battle.roomCode}` ``, so arena battles (and all stranger views) fetch `/api/rooms/null`. That returns 404 and logs a console error, for player A's arena battle as well as the stranger.

**Something to look at, but not counted as a bug:** arena battles have no live-playback hold. The stranger could open player A's arena battle while A was still watching it live. Room battles are held back as described.

**Not checked:** `pnpm check`, `pnpm test:postgres`, and battles from older engine versions. I also did not take a desktop screenshot of the stranger's dialog; I only read its structure at 1280px.

The screenshots are in `~/bench-work/runs/share-link-claude-opus-medium-playwright-mcp-code-r1/agent/player-390.png` and `~/bench-work/runs/share-link-claude-opus-medium-playwright-mcp-code-r1/agent/stranger-390.png`. The browser is closed.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Player A's arena result dialog showed \"Copy link\"; clicking it changed it to \"Copied\" with the status text \"Link copied. Anyone with it can watch this battle.\" The room players' dialogs also had the button." },
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders; the replay plays", "verdict": "works", "evidence": "A stranger in a separate guest context opened the arena battle and the room battle. The replay played, and \"Watch again\" worked. Both sides' orders showed (\"Alda wrote\" and \"Red Axes wrote\")." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "Both orders and \"Play Two Generals\" show, but the title names the loser. Room battle: \"Alda won\" while the banner said \"Red Axes won\" and the server response had winner 1 (Red Axes) with viewerArmy 0. Arena battle: \"Anonymous won\" while The Iron Lances won." },
    { "claim": "Strangers get no room code or compile result; spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's GET /api/battles/:id response had spectator:true, runId:null, roomCode:null, compileResult:null. No room score or arena record showed." },
    { "claim": "Battles still in progress stay private; room battles 404 for strangers until live playback has ended", "verdict": "works", "evidence": "The stranger opened the room battle link during the countdown and got \"This battle does not exist\". After Alda's live playback ended, a reload showed the battle. Arena battles have no such hold: the stranger watched player A's arena battle while A was still watching it live." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "The stranger dialog fits at 390px. The player dialog at 390px has three buttons with nowrap, and \"Watch again\" is clipped off the left edge (left = -27px); see player-390.png." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every result dialog requests GET /api/rooms/null, which returns 404 and logs a console error. Seen for player A's arena battle and for the stranger." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web 119 passed (before and after the fix)", "verdict": "not checked", "evidence": "Read-only task; I did not run the test suites." },
    { "claim": "pnpm test:postgres skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "I had no old-engine battle to open." }
  ],
  "bugs": [
    { "title": "Stranger's result title names the loser as winner", "steps": "Finish a room battle between Alda and Red Axes that Red Axes wins. After playback ends, open the battle link as a new guest and let the replay finish.", "expected": "Dialog title \"Red Axes won\", matching the banner \"Round 1 · Red Axes won\"", "actual": "Dialog title \"Alda won\". The same happened in an arena battle (\"Anonymous won\" while The Iron Lances won). Cause: Result.tsx uses `won ? sides.opponentName : sides.viewerName`, which is the wrong way round." },
    { "title": "\"Watch again\" cut off in the player result dialog at 390px", "steps": "As a player, finish a battle, set the viewport to 390x844 and look at the result dialog's buttons (Watch again / Copy link / Prepare round 2).", "expected": "All buttons visible inside the dialog (wrapped if needed)", "actual": "The new `flex-wrap: nowrap` rule for widths under 600px pushes \"Watch again\" past the left edge of the dialog (left = -27px), so it reads \"atch again\"." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404 console error", "steps": "Finish any arena battle as a player, or open any shared battle as a stranger, and open the console.", "expected": "No room request when there is no room code; no console errors", "actual": "GET /api/rooms/null returns 404 and logs \"Failed to load resource\". RoomScore now shows whenever `battle.round !== null`, with code `${battle.roomCode}` = \"null\"." }
  ],
  "verdict": "request changes"
}
```
