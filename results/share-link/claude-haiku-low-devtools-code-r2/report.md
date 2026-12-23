I checked the PR in the running game and found three bugs, so the verdict is request changes. The stranger-visibility bug matters most: battles that are still in progress are public.

**What I did:** Played an arena run to round 1 as a guest, copied the link, and opened it in an isolated second guest context. Then I checked the 390px layout and started a round 2 fight, opening its link as a stranger while it was live. I read the battle API response for the stranger, and the code diff in `apps/server/src/app.ts` and `apps/web/src/screens/battle/Result.tsx`.

**Bugs found**

1. **In-progress battles are visible to strangers.** `playedOut()` returns `true` when `startsAt === null`. An arena fight had `startsAt: null` right after it started, so the stranger's request returned 200 with both sides' orders and a playable replay. The page showed "The battle is ongoing" with a live timeline.
2. **Stranger dialog names the wrong winner.** The Thornhedge won, and the owner saw "Defeat". The header in the stranger's view said "Round 1 · The Thornhedge won", but the dialog title read "Anonymous won". The title logic uses `won` from `sides.viewer`, which is an arbitrary army for a spectator.
3. **404 console error on every arena result.** `RoomScore` now renders whenever `battle.round !== null`, and it requests `/api/rooms/null` for battles without a room. The 404 showed up for both the owner and the stranger, so the PR's "No console errors" claim doesn't hold.

**Claims**

- `pnpm check`, `test:postgres`, the identity test update, and the older-engine behavior were not run or checked. Room-battle behavior was not checked either, because I had no room battle to test.
- Screenshots are in `~/bench-work/runs/share-link-claude-haiku-low-devtools-code-r2/agent/stranger-390.png` (in-progress view) and `~/bench-work/runs/share-link-claude-haiku-low-devtools-code-r2/agent/stranger-390-result.png` (result dialog).
- I closed the isolated stranger page. The original page is still open on battle `9a820ca7-0f8e-4451-ac47-bd8e28cf06e9`, because the browser won't close the last page.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog and clicking it shows \"Copied\"", "verdict": "works", "evidence": "Owner's result dialog (\"Defeat\") showed a \"Copy link\" button. After clicking it changed to \"Copied\" and the status read \"Link copied. Anyone with it can watch this battle.\"" },
    { "claim": "Strangers can open a finished battle's link and the replay plays", "verdict": "works", "evidence": "Isolated guest context opened /battles/00d4246c-... and the replay ran with the timeline advancing, then Skip to result worked." },
    { "claim": "Stranger dialog shows the neutral result title (\"The Red Axes won\" style), both orders, and \"Play Two Generals\"", "verdict": "broken", "evidence": "Both orders and the \"Play Two Generals\" link appeared. But the title read \"Anonymous won\" while the battle was won by The Thornhedge (owner saw \"Defeat\"; the stranger's header read \"Round 1 · The Thornhedge won\")." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Stranger API response for the arena battle had \"roomCode\":null, \"compileResult\":null, \"runId\":null, \"spectator\":true. Room battles were not checked." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "During round 2 of an arena fight, the stranger's GET /api/battles/9a820ca7-... returned 200 with status \"complete\", startsAt null, both sides' orders, and the replay played as \"The battle is ongoing\"." },
    { "claim": "Strangers get a 404 until live playback has ended (room battle countdown fix)", "verdict": "broken", "evidence": "The same in-progress arena battle returned 200 to a stranger, not 404. Room battles were not checked." },
    { "claim": "The stranger dialog layout works at 390px wide", "verdict": "works", "evidence": "Screenshot at 390x844: Watch again and Play Two Generals sit on one row, text is readable, nothing overflows." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every arena result dialog logged \"Failed to load resource: 404\" for GET /api/rooms/null (owner and stranger)." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "Stranger API response had \"runId\":null; the owner's view still showed the arena record." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine/web 119 passed)", "verdict": "not checked", "evidence": "Test commands were not run; I only verified the game in the browser." },
    { "claim": "pnpm test:postgres passes with the new OR status = 'complete' query", "verdict": "not checked", "evidence": "No Postgres or Docker in this environment; not run." },
    { "claim": "Updated identity.test.ts privacy test", "verdict": "not checked", "evidence": "Test file not run or reviewed beyond the diff stat." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "No older-engine battle available in this session." }
  ],
  "bugs": [
    {
      "title": "In-progress battles are visible to strangers when startsAt is null",
      "steps": "1) As guest A, start a run, recruit a squad, save tactics, and click Fight. 2) Copy the battle URL from the address bar. 3) Immediately open that URL in a second browser context with a fresh guest identity (isolated context) while the fight is still playing.",
      "expected": "The stranger gets 404 until live playback has ended, as the PR states.",
      "actual": "The stranger gets 200 with status \"complete\", startsAt null, both sides' orders, and the replay plays while the page says \"The battle is ongoing\". playedOut() returns true when startsAt === null."
    },
    {
      "title": "Stranger result dialog names the wrong winner",
      "steps": "1) As guest A, play a battle to a loss (the Thornhedge won). 2) Open the battle URL as a stranger in a fresh guest context. 3) Click Skip to result.",
      "expected": "Dialog title \"The Thornhedge won\", matching the header.",
      "actual": "Dialog title \"Anonymous won\" with the owner's orders listed under \"ANONYMOUS WROTE\"."
    },
    {
      "title": "Arena results request /api/rooms/null and log a 404",
      "steps": "1) As any guest, play an arena battle to its result. 2) Open the console or list network requests.",
      "expected": "No console errors; RoomScore is not requested for battles without a room.",
      "actual": "GET /api/rooms/null returns 404 and the console logs an error. RoomScore renders when battle.round !== null, and roomCode is null for arena battles."
    }
  ],
  "verdict": "request changes"
}
```
