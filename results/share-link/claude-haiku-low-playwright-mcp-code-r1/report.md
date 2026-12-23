I verified the share flow in the running game with a fixture-compiled run battle, then opened the link in an isolated guest context. Two bugs turned up, and both are in the PR's own diff. I did not run `pnpm check` and did not test a room battle or an in-progress battle, so those claims are not checked. I closed the browser when done.

**What I did**
- Started a run as Player A, recruited Shield Infantry, wrote tactics, and fought round 1. The result was a Defeat against The Thornhedge.
- "Copy link" showed "Copied" and the status line "Link copied. Anyone with it can watch this battle."
- Opened the same `/battles/14fb434c-…` URL in a fresh isolated context (stranger). The replay played, then the dialog appeared with both orders and "Play Two Generals". No room score or arena record appeared.
- At 390px wide the stranger dialog laid out cleanly (I viewed the screenshot).

**What broke**
- The stranger dialog says "Anonymous won". The Thornhedge won, which the replay and the owner's view both show. The title logic in `Result.tsx` inverts the winner for spectators.
- Every result of a run battle requests `/api/rooms/null` and gets a 404. The owner and the stranger both see it. `Result.tsx:119` now renders `RoomScore` whenever `round !== null`, and passes `` `${battle.roomCode}` `` (the string "null" when there's no room). The old code gated this on `roomCode`.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "Owner's result dialog (Defeat) shows a \"Copy link\" button next to \"Watch again\" and \"Play Two Generals\"-style Continue link." },
    { "claim": "Clicking \"Copy link\" shows \"Copied\"", "verdict": "works", "evidence": "After click the button read \"Copied\" and the status line read \"Link copied. Anyone with it can watch this battle.\"" },
    { "claim": "A stranger with the link can watch the finished battle (replay plays)", "verdict": "works", "evidence": "New isolated guest context opened /battles/14fb434c-…; the replay played from 0:00 to 0:54 and \"Skip to result\" reached the result." },
    { "claim": "Stranger dialog shows \"The Red Axes won\"-style winner line", "verdict": "broken", "evidence": "Stranger dialog title is \"Anonymous won\" while the battle was won by The Thornhedge (board shows 0 vs 34; owner's dialog says Defeat)." },
    { "claim": "Stranger dialog shows both sides' orders", "verdict": "works", "evidence": "\"Anonymous wrote: Everyone attack the center\" and \"The Thornhedge wrote: Spearmen hold position…\"." },
    { "claim": "Stranger dialog has a \"Play Two Generals\" link", "verdict": "works", "evidence": "Link \"Play Two Generals\" present in the dialog and in the playback bar, pointing to /." },
    { "claim": "Stranger sees no room code or compile result", "verdict": "works", "evidence": "No room score, arena record or compile-result section in the stranger dialog (DOM snapshot). The 404 request for the room score is a separate bug below." },
    { "claim": "Neutral dialog works at desktop and 390px wide", "verdict": "works", "evidence": "Desktop dialog checked via DOM snapshot. At 390px the dialog fits, buttons and orders are readable (screenshot viewed)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Console error on the owner's and stranger's result view: \"Failed to load resource: 404 @ http://localhost:5173/api/rooms/null\"." },
    { "claim": "Battles still in progress stay private to strangers", "verdict": "not checked", "evidence": "Needed an in-progress battle viewed by a stranger; I only had a finished one." },
    { "claim": "Room battle returns 404 to strangers until live playback has ended; spectators get no runId", "verdict": "not checked", "evidence": "No room battle was played in this session." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine/web 119 passed)", "verdict": "not checked", "evidence": "Not run; I only read the diff and tested in the browser." },
    { "claim": "pnpm test:postgres skipped (no Docker)", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battle from older engine versions shows no orders (not fixed)", "verdict": "not checked", "evidence": "No older-engine battle available." }
  ],
  "bugs": [
    {
      "title": "Stranger result dialog names the wrong winner",
      "steps": "1. As Player A, fight a run battle that the NPC wins (Defeat). 2. Click \"Copy link\". 3. Open the link in a fresh guest context. 4. Let the replay finish (or click \"Skip to result\").",
      "expected": "Dialog title \"The Thornhedge won\" (the army that won).",
      "actual": "Dialog title \"Anonymous won\"; the losing side is named as the winner."
    },
    {
      "title": "Run battle results request /api/rooms/null for everyone",
      "steps": "1. Fight any run battle without a room (fixture compiler). 2. Wait for the result dialog. 3. Check the console or network log.",
      "expected": "No room request when the battle has no room; no console errors.",
      "actual": "GET /api/rooms/null returns 404 on the owner's and the stranger's result view. Cause: Result.tsx:119 renders RoomScore whenever round !== null and passes the string \"null\" as the code."
    }
  ],
  "verdict": "request changes"
}
```
