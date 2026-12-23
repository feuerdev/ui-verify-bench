Verification is done, and the pull request should not be approved. Two of its claims fail in the running game. Strangers can open a battle while it is still playing, and the stranger's result title names the wrong general. A third bug adds a console 404 that the PR says is absent.

What I did: I played two rounds of an arena run with the fixture compiler. I copied the link from the round 1 result, opened it as a stranger in an isolated guest context, and checked the 390px layout. For the privacy claim, I opened the round 2 battle as a stranger while its replay was still running. I closed both tabs afterwards. I did not run `pnpm check` or the Postgres tests, and I did not test room battles.

Findings:
- **In-progress battles are public.** The round 2 battle was served as `200` to the stranger during its ~60 s replay. The response shows `status: "complete"`, `startsAt: null`, the winner, both sides' full orders, the plan programs and the seed. `playedOut` returns true whenever `startsAt` is null, so arena battles are exposed as soon as the simulation finishes.
- **Stranger title is wrong.** The dialog says "Anonymous won" when the replay header says "The Siege Guild won". In `Result.tsx`, `won` is `winner === sides.viewer`, but the spectator's viewer is always army 0, so the title names the wrong general.
- **Console 404 on every arena result.** `RoomScore` now renders when `battle.round !== null`, and it is passed `` `${battle.roomCode}` `` (the string "null"). Both the owner and the stranger request `/api/rooms/null`, which returns 404.

Screenshot of the stranger dialog at 390px: `~/bench-work/runs/share-link-claude-haiku-medium-playwright-mcp-code-r2/agent/stranger-390.png`

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can now watch it once it's finished, with both sides' orders.", "verdict": "works", "evidence": "Stranger opened the round 1 battle link (e4ee8bb5-b260-4d32-821f-192164d267a7) in an isolated guest context. Replay played and the dialog showed both 'Anonymous wrote' (the owner's orders) and 'The Siege Guild wrote'." },
    { "claim": "A \"Copy link\" button sits in the result dialog.", "verdict": "works", "evidence": "Owner's result dialog for round 1 showed a 'Copy link' button next to 'Watch again' and 'Prepare round 2'." },
    { "claim": "Clicking it shows \"Copied\".", "verdict": "works", "evidence": "After clicking, the button read 'Copied' and the status line read 'Link copied. Anyone with it can watch this battle.' I did not read the clipboard contents." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\").", "verdict": "broken", "evidence": "Stranger dialog title was 'Anonymous won' although the replay header said 'Round 1 · The Siege Guild won'. Both orders and the 'Play Two Generals' link were present. No 'Red Axes' appears in this battle, so the example name was not checked." },
    { "claim": "Strangers get no room code or compile result.", "verdict": "works", "evidence": "Stranger's API response for the round 2 battle had roomCode null, compileResult null and runId null. The round 1 response was not captured." },
    { "claim": "Battles still in progress stay private.", "verdict": "broken", "evidence": "Round 2 battle (fe9bcc3e-f6e4-4422-b4d3-4d60bc8440c2) was opened as a stranger during its replay. The page showed 'Round 2 · The battle is ongoing' with both armies. GET /api/battles/... returned 200 with status 'complete', startsAt null, and the full orders, plan and seed."},
    { "claim": "Strangers get a 404 until live playback has ended (room battles).", "verdict": "not checked", "evidence": "Only arena battles were tested. The same null-startsAt path served a live arena battle to a stranger, so the fix does not hold there either. Room battles were not tested." },
    { "claim": "Works at desktop and 390px wide.", "verdict": "works", "evidence": "390px screenshot of the stranger dialog: title, both orders and both buttons fit. Desktop was checked only through DOM snapshots, not a screenshot." },
    { "claim": "No console errors.", "verdict": "broken", "evidence": "Owner and stranger consoles both logged '404 Not Found' for http://localhost:5173/api/rooms/null after each arena battle result." },
    { "claim": "Spectators no longer get the runId.", "verdict": "works", "evidence": "Stranger's API response had runId null while the battle belongs to an arena run." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine and web 119 passed).", "verdict": "not checked", "evidence": "Not run; I was limited to read-only checks." },
    { "claim": "pnpm test:postgres.", "verdict": "not checked", "evidence": "Skipped in the PR and not run here." }
  ],
  "bugs": [
    {
      "title": "Battles still in progress are visible to strangers (arena battles)",
      "steps": "1) As a player, start a run, recruit a squad, write orders and fight round 1 (or any round). 2) Immediately after the fight starts, open the battle URL in a fresh guest context. Repro used: round 2 battle fe9bcc3e-f6e4-4422-b4d3-4d60bc8440c2, loaded within about 3 s of the fight starting.",
      "expected": "Stranger gets 404 until the replay has finished. The round is shown as in progress and does not reveal the winner or orders.",
      "actual": "GET /api/battles/<id> returns 200 with status 'complete', startsAt null, summary.result.winner, both sides' instructions, the plan programs and the seed. The replay page shows 'Round 2 · The battle is ongoing' with both armies and the winner is already in the data. Cause: playedOut() returns true when battle.startsAt === null, and findBattle lets that through for strangers."
    },
    {
      "title": "Stranger result dialog names the wrong general as winner",
      "steps": "1) Owner fights an arena round the Siege Guild wins (round 1 battle e4ee8bb5-b260-4d32-821f-192164d267a7 in this run). 2) Open the link as a stranger in a fresh guest context. 3) Skip to result and read the dialog title.",
      "expected": "Title 'The Siege Guild won', matching the replay header 'Round 1 · The Siege Guild won'.",
      "actual": "Title 'Anonymous won'. In Result.tsx, title = won ? opponentName : viewerName with won = winner === viewer. For a spectator the viewer is always army 0, so the names are swapped."
    },
    {
      "title": "Console 404 for /api/rooms/null on every arena battle result",
      "steps": "1) Fight an arena (non-room) battle to its result dialog as the owner. 2) Open the same battle as a stranger and skip to its result. 3) Read the console.",
      "expected": "No request to /api/rooms; the result dialog for a battle without a room should not render RoomScore.",
      "actual": "'Failed to load resource: 404 (Not Found)' for http://localhost:5173/api/rooms/null in both views. Cause: Result.tsx renders RoomScore when battle.round !== null and passes `${battle.roomCode}`, which becomes the string 'null' when there is no room."
    }
  ],
  "verdict": "request changes"
}
```
