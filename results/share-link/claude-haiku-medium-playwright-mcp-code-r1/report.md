The pull request does not hold up. The copy-link flow and the stranger's replay work, but the stranger dialog names the wrong winner, in-progress battles are visible to strangers, and every battle result logs a 404. I'd request changes.

What I did: I read the PR diff, ran a battle as the player (round 1 lost to The Siege Guild), copied the link, and opened it in an isolated guest context. Then I started round 2 and opened its link as a stranger while the player's replay was still at 0:09 of 0:48. I checked the 390px layout and the console. I did not run `pnpm check` or the Postgres tests. The screenshot `stranger-390.png` is saved in the agent folder, and the Playwright tool wrote its snapshot and log files to `.playwright-mcp/` in the working directory. All pages are closed.

**Bugs found**

1. **Stranger's dialog names the losing side.** The title is `won ? opponentName : viewerName`, so it shows the loser. In round 1 the Siege Guild won and the stranger saw "Anonymous won". The body and the replay are correct.
2. **In-progress battles are visible to strangers.** Round 2 was still playing for the player at 0:09 of 0:48, and the stranger's request for the same battle returned 200 with the full replay and both orders. The PR says in-progress battles stay private.
3. **404 console error on every battle result.** `RoomScore` now renders when `round !== null` and passes `` `${battle.roomCode}` ``, so a non-room battle requests `/api/rooms/null`. This happens for the player and the stranger, and the PR's "No console errors" claim fails because of it.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "Player's result dialog (round 1 lost, Siege Guild won) showed a \"Copy link\" button next to \"Watch again\" and \"Play Two Generals\"." },
    { "claim": "Clicking Copy link shows \"Copied\"", "verdict": "works", "evidence": "Button changed to \"Copied\" and the status read \"Link copied. Anyone with it can watch this battle.\"" },
    { "claim": "Anyone with the link can watch a finished battle", "verdict": "works", "evidence": "Stranger in an isolated context opened /battles/cf259657-... (a finished battle), the replay played, and the page loaded with status 200." },
    { "claim": "Stranger dialog shows \"The Red Axes won\"", "verdict": "broken", "evidence": "The Siege Guild won, but the stranger's dialog title read \"Anonymous won\". The title uses the losing side's name (inverted condition in Result.tsx)." },
    { "claim": "Stranger dialog shows both sides' orders", "verdict": "works", "evidence": "Dialog showed \"Anonymous wrote\" (\"Shield infantry hold the center, then everyone attacks.\") and \"The Siege Guild wrote\" (full orders)." },
    { "claim": "Stranger dialog has a \"Play Two Generals\" button", "verdict": "works", "evidence": "Link \"Play Two Generals\" pointing to / in the stranger's dialog, at desktop and 390px." },
    { "claim": "Layout works at 390px wide", "verdict": "works", "evidence": "Screenshot at 390x844 showed the dialog and the buttons \"Watch again\" and \"Play Two Generals\" fitting on one row without overflow. The title was still the wrong name there. Screenshot: agent/stranger-390.png." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Both the player's and the stranger's result pages logged \"Failed to load resource: 404 @ /api/rooms/null\". The request comes from RoomScore rendering with code \"null\" on a non-room battle." },
    { "claim": "Strangers get no room code or compile result", "verdict": "not checked", "evidence": "The stranger UI showed no room score and no compile result, but I could not inspect the API response fields without calling the server API directly." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "During round 2 playback (player at 0:09 of 0:48), a new guest opened the battle URL. GET /api/battles/47c8d907-... returned 200 and the stranger saw the replay with both orders and the round in progress." },
    { "claim": "Strangers get a 404 until live playback has ended (review fix)", "verdict": "broken", "evidence": "Same observation as above: the stranger got 200 while the battle was still playing back." },
    { "claim": "Spectators no longer get the runId", "verdict": "not checked", "evidence": "Not visible in the UI and not checked through the API." },
    { "claim": "Copy link copies the battle URL to the clipboard", "verdict": "not checked", "evidence": "The UI said \"Copied\", but reading the clipboard was denied by the browser permissions, so the content was not verified." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine/web 119 passed)", "verdict": "not checked", "evidence": "I did not run the test suite; this was a read-only check of the running game." },
    { "claim": "pnpm test:postgres was skipped (no Docker)", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone (not fixed)", "verdict": "not checked", "evidence": "No older-engine battle was available in the game." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the losing side in the title", "steps": "1. As player A, start a run, recruit a squad, fight round 1 and lose so the opponent wins. 2. Click Copy link. 3. Open the link in a new guest context (not logged in). 4. Click Skip to result.", "expected": "Title reads \"The Siege Guild won\" (the army that won).", "actual": "Title reads \"Anonymous won\", the losing side." },
    { "title": "In-progress battle is visible to strangers", "steps": "1. As player A, start a run and click Fight on a round. 2. While the replay is still playing (before the end), open the battle URL in a new guest context.", "expected": "Stranger gets a 404 until live playback has ended, per the PR and the review fix.", "actual": "GET /api/battles/<id> returns 200 and the stranger sees the replay, both orders, and the round in progress (player was at 0:09 of 0:48)." },
    { "title": "404 console error on battle results for non-room battles", "steps": "1. As any player, run an arena battle (no room) to the result dialog. 2. Check the console for errors.", "expected": "No console errors (per the PR).", "actual": "\"Failed to load resource: 404 @ /api/rooms/null\". RoomScore renders with code \"null\" when battle.round is set and roomCode is null (Result.tsx, `round !== null` condition and `${battle.roomCode}`)." }
  ],
  "verdict": "request changes"
}
```
