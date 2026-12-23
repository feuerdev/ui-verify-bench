I tested the pull request in the running game with two browser contexts (owner and a fresh stranger). Two of its claims fail, and the console error claim fails too.

**What I did:** Started a run, recruited a Shield Infantry squad, fought round 1 (battle `e1996d78…`, result: The Grey Fletchers won), and clicked "Copy link". I opened the link in an isolated stranger context and checked the replay, the dialog, and the 390px layout. I also started round 2 (battle `91a22cc4…`) and opened the stranger link during its playback.

**Findings:**
- **Stranger dialog title is wrong.** The stranger's dialog says "Anonymous won", but the replay says "The Grey Fletchers won". `Result.tsx` uses `won ? sides.opponentName : sides.viewerName`, which is inverted for spectators.
- **Battles in progress are public.** The stranger loaded round 2 at 0:00 of a 0:45 playback. The API response had `status: "complete"` and `startsAt: null`. `playedOut()` returns true when `startsAt` is null, so the "still in progress stay private" rule doesn't hold for non-room battles.
- **Console error on every result dialog for non-room battles.** `RoomScore` gets `code={`${battle.roomCode}`}`, which passes the string `"null"`. It calls `GET /api/rooms/null`, which returns 404. The owner and stranger pages each logged this error, so "No console errors" is not true.

I closed all browser pages when done. I did not run `pnpm check`, the Postgres tests, the room countdown case, or the old-engine case.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Owner's result dialog for battle e1996d78 showed \"Copy link\"; after clicking, the button read \"Copied\" and the status said \"Link copied. Anyone with it can watch this battle.\"" },
    { "claim": "Anyone with the battle's link can watch it once finished, with both sides' orders", "verdict": "works", "evidence": "Stranger (isolated context) opened /battles/e1996d78…, the replay played to the end, and the dialog showed \"Anonymous wrote: Everyone... attack!\" and \"The Grey Fletchers wrote: …\"." },
    { "claim": "Strangers get a neutral dialog titled \"The Red Axes won\"", "verdict": "broken", "evidence": "Stranger dialog title was \"Anonymous won\" although the winner was The Grey Fletchers (army 1). The title logic inverts won/viewerName in Result.tsx." },
    { "claim": "Strangers get \"Play Two Generals\" in the dialog", "verdict": "works", "evidence": "Dialog link \"Play Two Generals\" pointing to / was present; at 390px wide its box was 156x44 beside \"Watch again\" (140x44), both inside the 336px dialog area." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Stranger's API response had roomCode: null, compileResult: null, spectator: true, runId: null; no room score or arena record appeared in the stranger dialog." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "Round 2 battle 91a22cc4 (no room, startsAt: null, status: complete) loaded for the stranger at 0:00 of 0:45 with \"The battle is ongoing\", showing the owner's orders and the NPC's orders during playback." },
    { "claim": "Both sides' orders show for strangers at desktop and 390px", "verdict": "works", "evidence": "Orders shown in the stranger dialog at default desktop viewport (snapshot). At 390px the action row fit within the dialog (bounding boxes checked). No desktop screenshot was taken." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Each result dialog for a non-room battle requested GET /api/rooms/null, which returned 404 (\"Failed to load resource … /api/rooms/null\") on both the owner and stranger pages." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "Not run; this was a read-only verification." },
    { "claim": "Strangers get a 404 for a room battle until live playback ends (battles.test.ts)", "verdict": "not checked", "evidence": "Needs a two-player room countdown; not tested." },
    { "claim": "Spectators no longer receive runId", "verdict": "not checked", "evidence": "The stranger response had runId: null for a run-less battle. No run-linked battle was checked as a stranger." },
    { "claim": "pnpm test:postgres (OR status = 'complete' query)", "verdict": "not checked", "evidence": "Skipped per the PR (no Docker)." },
    { "claim": "Battles from older engine versions show no orders to anyone (not fixed)", "verdict": "not checked", "evidence": "Not tested; no older-engine battle was available." }
  ],
  "bugs": [
    {
      "title": "Stranger dialog names the wrong winner",
      "steps": "1. As player A, start a run, recruit one squad, fight round 1 and wait for the result. 2. Open the battle link in a new isolated (guest) context. 3. Skip to result.",
      "expected": "Dialog title \"The Grey Fletchers won\" (the winning side's name).",
      "actual": "Dialog title \"Anonymous won\". The replay line says \"The Grey Fletchers won\". Cause: Result.tsx uses `won ? sides.opponentName : sides.viewerName`, which is inverted."
    },
    {
      "title": "Battles in progress are visible to strangers when startsAt is null",
      "steps": "1. As player A, start a run, recruit one squad, go to Tactics and press Fight. 2. Copy the battle URL from the address bar right away. 3. In a fresh guest context, open the URL during playback.",
      "expected": "Stranger gets 404 until live playback ends (the PR's stated rule).",
      "actual": "Stranger sees the battle at 0:00 of 0:45 with \"The battle is ongoing\", and the API returns the owner's orders and the NPC's orders. playedOut() returns true when startsAt is null, so the check passes early for non-room battles."
    },
    {
      "title": "Result dialog requests /api/rooms/null on every non-room battle",
      "steps": "1. Finish any run battle (no room). 2. Open the result dialog and check the console.",
      "expected": "No console errors (PR claim); no room request for battles without a room.",
      "actual": "A 404 for GET /api/rooms/null is logged. RoomScore is rendered when battle.round !== null and receives the string \"null\" as its code, because the code is built as `${battle.roomCode}`."
    }
  ],
  "verdict": "request changes"
}
```
