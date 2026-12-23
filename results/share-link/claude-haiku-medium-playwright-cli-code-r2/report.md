The pull request does not pass. The share link works end to end, but the stranger's result title names the wrong winner, and a stranger can open a run battle while its owner is still watching the playback.

**What I did:** I used the browser to play round 1 as a guest, then round 2 and round 3 as the same guest, with the owner's orders typed into Tactics. Each battle was viewed by a second, isolated guest. I did not run `pnpm check` or the tests.

**Bugs found**

1. **The stranger's result title names the wrong winner.** In all three rounds, the owner lost and the Bronze Wall won. The stranger's dialog said "Anonymous won". The 390px screenshot shows the banner "Round 3 · The Bronze Wall won" above a dialog titled "Anonymous won". `Result.tsx` sets the spectator title to `won ? opponentName : viewerName`, which is inverted.
2. **Run battles are visible to strangers while the owner is still watching.** Run battles are created with no `startsAt`, so `playedOut` returns true as soon as the simulation completes. The owner's tab still showed "Round 3 · The battle is ongoing" with "Skip to result" available. The stranger's tab already showed the same battle, starting at 0:00 of 0:27.
3. **Every run result screen requests `/api/rooms/null`.** `RoomScore` now renders when `round !== null` and passes `` `${battle.roomCode}` ``, which becomes the string "null". The request returns 404 and logs a console error on both the owner's and the stranger's pages. This contradicts the PR's "no console errors".

**Not checked:** room battles (countdown, spectators getting no `runId`), `pnpm check`, `pnpm test:postgres`, the updated `identity.test.ts`, and a battle from an older engine version. I could not check `runId` in the UI, and I did not call the API directly.

**Other observation (outside this PR):** the owner's round 1 result said "Without orders the troops just charged" even though orders were typed in. The stranger's view did show those orders, so the saved text reached the battle. I did not investigate further.

Both browser sessions are closed. The 390px screenshot is at `/private/tmp/claude-501/s/403598738041/scratchpad/stranger-390.png`.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "The owner's result dialog for battle 349a61a8-… showed a \"Copy link\" button next to \"Watch again\"." },
    { "claim": "Clicking it shows \"Copied\"", "verdict": "works", "evidence": "The button label changed to \"Copied\" and the status read \"Link copied. Anyone with it can watch this battle.\" The clipboard held http://localhost:5173/battles/349a61a8-e772-48f9-b1cb-80c4a0846942." },
    { "claim": "Strangers with the link can watch a finished battle (replay plays)", "verdict": "works", "evidence": "A fresh isolated guest opened the link. The replay played, the timeline moved and the battlefield rendered." },
    { "claim": "Stranger dialog shows \"The Red Axes won\"-style title naming the winner", "verdict": "broken", "evidence": "Owner lost each round (\"Defeat\"; the banner said \"The Bronze Wall won\"). The stranger's dialog said \"Anonymous won\" in rounds 1, 2 and 3. Result.tsx uses `won ? sides.opponentName : sides.viewerName` for spectators, which inverts the winner. Screenshot at 390px shows the contradiction on one screen." },
    { "claim": "Stranger dialog shows both sides' orders", "verdict": "works", "evidence": "\"Anonymous wrote: Hold the line.\" and \"The Bronze Wall wrote: Shield infantry hold position…\" were both shown." },
    { "claim": "Stranger dialog offers \"Play Two Generals\"", "verdict": "works", "evidence": "The link \"Play Two Generals\" pointed to /." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Run battles only: the stranger's dialog and replay showed no room score and no compile result. Room battles were not checked." },
    { "claim": "Stranger dialog works at desktop and 390px wide", "verdict": "works", "evidence": "390px: screenshot shows the dialog fitting the viewport with both orders and buttons. Desktop: checked from the DOM snapshot only, not visually." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "Round 3 owner tab showed \"Round 3 · The battle is ongoing\" with \"Skip to result\" available. A stranger opening the same URL at the same time saw the battle at 0:00 with \"Round 3 · The battle is ongoing\". Cause: run battles have startsAt = null, so playedOut() returns true once status is complete." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "The owner's and the stranger's result pages each logged \"Failed to load resource: 404 @ /api/rooms/null\". Requests log showed GET /api/rooms/null => 404." },
    { "claim": "identity.test.ts updated for the new privacy rule", "verdict": "not checked", "evidence": "Tests were not run; only the diff was read." },
    { "claim": "pnpm check: lint, typecheck, server 81 passed, engine/web 119 passed", "verdict": "not checked", "evidence": "Not run. Read-only verification in the game only." },
    { "claim": "Room battle hidden during countdown; spectators get no runId", "verdict": "not checked", "evidence": "No room battle was played. runId is not visible in the UI and the API could not be called directly." },
    { "claim": "pnpm test:postgres (skipped, no Docker)", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "No older-engine battle was available to test." }
  ],
  "bugs": [
    {
      "title": "Stranger's result title names the wrong winner",
      "steps": "1) As guest A, start a run, recruit Spearmen, write Tactics, press Fight, and let round 1 finish (A loses, dialog says \"Defeat\"). 2) Open the battle URL in a fresh guest context (new identity). 3) Click \"Skip to result\".",
      "expected": "Dialog title names the winner: \"The Bronze Wall won\".",
      "actual": "Dialog title is \"Anonymous won\", while the banner above says \"Round 3 · The Bronze Wall won\" (same in rounds 1, 2 and 3). Cause: apps/web/src/screens/battle/Result.tsx, title = won ? sides.opponentName : sides.viewerName for spectators, which is inverted."
    },
    {
      "title": "Run battles are visible to strangers during live playback",
      "steps": "1) As guest A, start round 2 or 3, write Tactics, press Fight. 2) Immediately copy the battle URL from the owner's tab. 3) Open that URL in a fresh guest context while A's playback still shows \"The battle is ongoing\" with \"Skip to result\" available.",
      "expected": "Strangers get a 404 until playback has ended (the PR says in-progress battles stay private).",
      "actual": "The stranger sees the battle replaying from 0:00 of 0:27 while the owner's playback is still running. Cause: run battles are created with startsAt = null, and playedOut() returns true when startsAt is null, so visibility starts as soon as the simulation completes."
    },
    {
      "title": "Result screen requests /api/rooms/null and logs a 404 for every run battle",
      "steps": "1) As any guest, finish a run round (not a room battle). 2) Open the result dialog. 3) Check the network requests and the console.",
      "expected": "No request to /api/rooms/…, no console error (the PR says \"No console errors\").",
      "actual": "GET /api/rooms/null => 404 and \"Failed to load resource: 404 @ /api/rooms/null\" in the console. Cause: Result.tsx renders <RoomScore> whenever battle.round !== null and passes `${battle.roomCode}`, which becomes the string \"null\" when there is no room."
    }
  ],
  "verdict": "request changes"
}
```
