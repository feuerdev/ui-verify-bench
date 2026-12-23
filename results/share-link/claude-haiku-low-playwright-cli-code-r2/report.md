I checked the PR in the running game with two browsers (owner and a fresh guest). Two bugs found: the stranger's result title names the wrong side, and in-progress battles are visible to strangers. The owner-side claims held up.

**What I did**
- Owner: started a run, bought two squads, entered tactics, fought round 1 (result: Defeat, "The Siege Guild won"). Clicked "Copy link", which showed "Copied".
- Guest (separate session): opened the copied link. The replay played, and the dialog showed "Anonymous won", both orders, and "Play Two Generals". Checked at desktop and 390px.
- Owner: "Prepare round 2" and fought again. While that battle was still playing back (0:04 of 0:42), the guest opened its link. The guest saw "Round 2 · The battle is ongoing" with the replay running, and the API returned 200.

**Bugs**
1. The stranger's dialog names the wrong winner. The battle was won by The Siege Guild (the owner's dialog and the replay header both say so), but the guest's dialog says "Anonymous won". `ResultDialog` in `apps/web/src/screens/battle/Result.tsx` uses `won ? opponentName : viewerName`, and for a spectator `viewer` is an arbitrary army, so the title names the loser half the time. The PR's own example ("The Red Axes won") would show the same error.
2. Battles still in progress are visible to strangers. The PR says they stay private. A run battle in round 2 returned 200 and played back for a guest. The likely cause is `playedOut` in `apps/server/src/app.ts`, which returns true when `startsAt` or `summary` is null. I did not confirm the cause in code.

**Other observation**
- Both the owner and the guest get a `GET /api/rooms/null` → 404 on every finished run battle. `RoomScore` is now rendered when `battle.round !== null` and uses `` `${battle.roomCode}` ``, so it requests "null". This contradicts the PR's "No console errors" claim.

**Not checked**
- `pnpm check` and the test counts: I did not run them (read-only).
- `pnpm test:postgres`: no Docker here.
- Room battles and the countdown fix (strangers get 404 until live playback ends, no `runId` for spectators): I did not play a room battle.
- Older engine versions showing no orders: not tested.

**Cleanup**
- Both browser sessions are closed.
- Screenshots `stranger-load.png` and `stranger-390.png`, and the `.playwright-cli/` logs, are in the agent folder. I did not edit any repo files.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "Owner's Defeat dialog showed a \"Copy link\" button next to \"Watch again\" and \"Play Two Generals\"." },
    { "claim": "Clicking \"Copy link\" shows \"Copied\"", "verdict": "works", "evidence": "After clicking, the button label changed to \"Copied\" and the status read \"Link copied. Anyone with it can watch this battle.\"" },
    { "claim": "Anyone with the battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "Guest session (fresh, no login) opened /battles/b149b5b5-4c03-4349-82d8-52d52857ee01; replay played to 0:39 / 0:39 and both orders were shown (\"Shields forward, spearmen hold the line\" and the Siege Guild's orders)." },
    { "claim": "Stranger dialog reads \"The Red Axes won\"-style result with both orders and \"Play Two Generals\"", "verdict": "broken", "evidence": "Dialog title read \"Anonymous won\", but The Siege Guild won (owner's dialog and replay header both say \"The Siege Guild won\"). Both orders and \"Play Two Generals\" were present, at desktop and 390px." },
    { "claim": "Stranger gets no room code or compile result", "verdict": "not checked", "evidence": "Only a non-room run battle was tested; no room code or compile result was visible to the guest, but a room battle was not played." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "Round 2 battle cfde7b1a-8f9e-41b3-a711-567f67da87b7 was opened by the guest mid-playback (0:04 / 0:42): the page showed \"Round 2 · The battle is ongoing\" and the battle endpoint returned 200 OK." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Owner and guest pages both logged \"Failed to load resource: 404\" for /api/rooms/null on every finished run battle." },
    { "claim": "Works at 390px wide", "verdict": "works", "evidence": "Guest dialog at 390x844 showed the title, both orders and \"Watch again\" / \"Play Two Generals\" without overflow." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed / 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "Not run; read-only task." },
    { "claim": "pnpm test:postgres not run (no Docker)", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Room battle no longer goes public during the countdown; strangers get 404 until live playback ends; spectators get no runId", "verdict": "not checked", "evidence": "No room battle was played. The in-progress run battle was visible to strangers (see the privacy claim), so the 404 behaviour did not hold for that case." },
    { "claim": "Battles from older engine versions show no orders to anyone (not fixed)", "verdict": "not checked", "evidence": "No older-engine battle was available." }
  ],
  "bugs": [
    {
      "title": "Stranger result dialog names the wrong winner",
      "steps": "1) As player A, start a run, recruit two squads, enter tactics, fight round 1 and skip to the result (The Siege Guild wins). 2) Click \"Copy link\". 3) In a fresh guest session, open the copied link and wait for the replay to finish.",
      "expected": "Dialog title names the actual winner, e.g. \"The Siege Guild won\", as the owner's dialog and the replay header do.",
      "actual": "Dialog title reads \"Anonymous won\" (the loser's name)."
    },
    {
      "title": "In-progress battles are visible to strangers",
      "steps": "1) As player A, fight round 2 of a run. 2) While playback is running (before \"Skip to result\" or the end of playback), open the battle URL in a fresh guest session.",
      "expected": "Guest gets a 404 until the battle is finished and playback has ended.",
      "actual": "Guest sees \"Round 2 · The battle is ongoing\", the replay plays, and GET /api/battles/<id> returns 200 OK."
    },
    {
      "title": "Finished run battles request /api/rooms/null, producing a 404 console error",
      "steps": "1) As player A, finish round 1 of a run (not a room battle). 2) Open the console on the result dialog. The same happens for a guest opening the link.",
      "expected": "No room request for a battle that has no room; no console errors (as the PR claims).",
      "actual": "\"Failed to load resource: the server responded with a status of 404\" for /api/rooms/null. RoomScore is rendered whenever battle.round is non-null and uses `${battle.roomCode}`, which is the string \"null\" when there is no room."
    }
  ],
  "verdict": "request changes"
}
```
