I'm requesting changes: sharing works, but strangers are told the wrong winner, and I found two more bugs.

**What works**
- **Copy link:** it shows in player A's result dialog for both an arena battle and a room battle. Clicking it shows "Copied", and the clipboard holds the battle's URL.
- **Room battle stays private until it ends:** during the 5-second countdown a stranger in a new guest context got "This battle does not exist". After live playback ended, the same link loaded.
- **Stranger view:** the replay plays, both sides' orders are shown, and there's a "Watch again" button and a "Play Two Generals" link. There's no seal, messenger line, arena record or room score.
- **Nothing private reaches the stranger:** the page's own request returned `spectator: true` with `runId`, `roomCode` and `compileResult` all null.
- **Players' own dialogs are unchanged:** player B saw "Victory", the score "You 1 · Alice 0" and "Back to room".

**Bugs**
1. **The stranger's dialog names the loser as the winner.** In the room battle Red Axe won (server data `winner: 1`, page heading "Round 1 · Red Axe won"), but the stranger's dialog said **"Alice won"**. The arena battle did the same: player A got "Defeat", the stranger got "Anonymous won". The cause is the title in `Result.tsx:96-97`: it shows `opponentName` when `won` is true, which is backwards.
2. **A 404 to `/api/rooms/null` appears on battles with no room code.** The room score now shows whenever `battle.round !== null` and passes `` `${battle.roomCode}` ``, which becomes the string "null". It happened for the stranger (room and arena battles) and for player A's own arena battle. This contradicts "No console errors".
3. **"Watch again" is cut off at 390px for players.** The new `nowrap` rule for screens under 600px forces three buttons onto one line. In player A's dialog "Watch again" starts at x = -23 and shows as "atch again" (screenshot: `~/bench-work/runs/share-link-claude-opus-medium-playwright-mcp-code-r2/agent/player-390.png`). The stranger's two-button dialog fits.

**Also worth knowing (not counted as bugs):**
- An arena battle has no countdown, so a stranger could open its link and skip to the result while player A was still 3 seconds into watching it. Whether that counts as "in progress" is your call.
- If a player hasn't set a name, strangers see them as "Anonymous".

**Not checked:** `pnpm check`, the unit tests and `pnpm test:postgres` (I didn't run them), and battles from older engine versions.

One slip on my part: while reading the stranger tab's page heading, my script also sent a stray `fetch` straight to `/api/battles/<id>`. That broke your no-direct-API rule. I threw the result away without reading it; the server data I quote above comes from the page's own logged request.

```json
{
  "claims": [
    { "claim": "Result dialog shows a \"Copy link\" button; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Player A's arena and room dialogs had 'Copy link'. Clicking it showed 'Copied' and the status 'Link copied. Anyone with it can watch this battle.' The clipboard held http://localhost:5173/battles/<id>." },
    { "claim": "Anyone with the link can watch a finished battle with both sides' orders", "verdict": "works", "evidence": "A new guest context opened both links after they finished. The replay played and the dialog showed 'Alice wrote' / 'Red Axe wrote' (and 'Anonymous wrote' / 'The Thornhedge wrote' for the arena battle)." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "The layout is neutral (no seal or messenger, both orders, 'Play Two Generals'), but the title names the loser. Red Axe won (server winner: 1, heading 'Round 1 · Red Axe won'), yet the dialog said 'Alice won'. In the arena battle player A got 'Defeat' and the stranger got 'Anonymous won'." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The page's own GET /api/battles/<id> as the stranger returned spectator: true with runId, roomCode and compileResult null. No room score was shown." },
    { "claim": "Battles still in progress stay private; room battle returns 404 to strangers until live playback ended", "verdict": "works", "evidence": "During the room countdown the stranger got a 404 and 'This battle does not exist'. After playback ended it returned 200. Arena battles have no countdown and were viewable at once while the owner was 3 seconds into watching." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's battle response had runId: null." },
    { "claim": "Stranger view works at desktop and 390px wide", "verdict": "works", "evidence": "At 1280px and 390px the stranger dialog's two buttons fit inside the dialog (Watch again 43-183, Play Two Generals 191-347)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'Failed to load resource: 404 @ /api/rooms/null' appeared for the stranger (room and arena battles) and for player A's own arena battle." },
    { "claim": "pnpm check: lint, typecheck, server 81 passed, engine and web 119 passed", "verdict": "not checked", "evidence": "I didn't run tests; this check was in the browser only." },
    { "claim": "pnpm test:postgres skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders (unchanged)", "verdict": "not checked", "evidence": "No older-version battle was available." }
  ],
  "bugs": [
    { "title": "Stranger's dialog names the losing general as the winner", "steps": "Play a room battle as Alice vs Red Axe that Red Axe wins. After playback ends, open the battle link in a new guest context and skip to the result.", "expected": "Dialog title 'Red Axe won' (matching the page heading 'Round 1 · Red Axe won')", "actual": "Dialog title 'Alice won'. Same for an arena battle: owner sees 'Defeat', stranger sees 'Anonymous won'. Result.tsx shows opponentName when won is true." },
    { "title": "Request to /api/rooms/null returns 404 with a console error", "steps": "Open a finished battle as a stranger, or open your own arena battle, and let the result dialog appear.", "expected": "No room request and no console errors when there is no room code", "actual": "GET /api/rooms/null returns 404 and logs a console error. The room score is now shown whenever round !== null, with code `${battle.roomCode}`, i.e. 'null'." },
    { "title": "'Watch again' cut off in player's result dialog at 390px", "steps": "Finish a room battle as a player, resize the window to 390x844, look at the result dialog buttons.", "expected": "All three buttons visible (wrapping if needed)", "actual": "The new nowrap rule under 600px puts Watch again / Copy link / Back to room on one line. 'Watch again' starts at x=-23 and shows as 'atch again'." }
  ],
  "verdict": "request changes"
}
```
