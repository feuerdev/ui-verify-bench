The pull request does not hold up. The share link works for a finished battle, but the spectator dialog names the wrong general as the winner, strangers can open a battle that is still playing, and every arena result now sends a 404 request. I did not edit files, commit, or comment, and I closed the guest page I opened (the original tab is back on `about:blank`).

**What I ran:** I played an arena run (recruited two squads, wrote tactics, fought round 1 and round 2) as one browser, and opened the battle links in a second browser as a new guest. The owner's round 1 result was a Defeat, with the Red Axes winning. I checked the spectator view at 1280px and at 390px.

**Claims:**
- The "Copy link" button and the "Copied" state work. I did not read the clipboard contents.
- A finished battle can be watched by a stranger, with both sides' orders, and "Play Two Generals" links to `/`.
- The stranger's dialog title is wrong. It reads "Anonymous won" at both widths, while the page header reads "Round 1 · The Red Axes won".
- Battles still in progress are not private. The guest's request was served while the owner's playback was at 0:03 of 0:27.
- "No console errors" is false. Every arena result (owner and guest) requests `/api/rooms/null` and gets a 404.
- The room-code and compile-result claim holds in the UI, but I could not read the response body in DevTools, so the JSON itself is unverified.
- Not checked: the room (Friends) flow, `runId` in the spectator response, the test suite, `pnpm test:postgres`, and older-engine battles.

**Cause (from reading the diff, not confirmed by a debugger):** `Result.tsx` sets `title = won ? opponentName : viewerName` for spectators. A spectator's `viewerArmy` is always 0, so the title always names the loser. `RoomScore` now renders with `` `${battle.roomCode}` ``, which is the string `"null"` when there is no room. In `app.ts`, `findBattle` only checks `status === "complete" && playedOut(...)`, which apparently allowed the in-progress battle through, though I did not pin down why.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "The owner's round 1 result dialog (arena battle /battles/111ad524-…) shows a \"Copy link\" button next to \"Watch again\"." },
    { "claim": "Clicking \"Copy link\" shows \"Copied\"", "verdict": "works", "evidence": "After the click the button reads \"Copied\" and a status line reads \"Link copied. Anyone with it can watch this battle.\" The clipboard contents were not read." },
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest in an isolated context opened /battles/111ad524-… , played the replay, and the dialog showed \"ANONYMOUS WROTE\" with the owner's orders and \"THE RED AXES WROTE\" with the opponent's orders." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "Both orders and \"Play Two Generals\" are present, but the dialog heading reads \"Anonymous won\" at 1280px and at 390px. The page header on the same screen reads \"Round 1 · The Red Axes won\"." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's dialog and page show no room score and no compile result. The stranger's page requested /api/rooms/null, which means the battle's roomCode was null. The response body was not readable in DevTools, so the JSON was not inspected directly." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "The owner's round 2 battle (/battles/0390f954-…) was at 0:03 of 0:27 when a new guest opened its link. The request returned 200 and the guest's page loaded and played (\"The battle is ongoing\", \"Anonymous's army\" vs \"The Red Axes\"). The owner's playback later reached 0:13 of 0:27." },
    { "claim": "Replay plays for a stranger", "verdict": "works", "evidence": "The guest's timeline advanced on both the 390px and 1280px views, and \"Skip to result\" opened the result dialog." },
    { "claim": "Dialog works at desktop and 390px wide", "verdict": "works", "evidence": "At 390px the \"Watch again\" and \"Play Two Generals\" buttons fit inside the dialog with no overflow. At 1280px the layout is correct. Both show the wrong title (see the title bug)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every arena result logs \"Failed to load resource: 404\" for GET /api/rooms/null, both for the owner (reqid 341) and for the stranger (reqid 163)." },
    { "claim": "Strangers get a 404 until live playback has ended (room battles, per the review fix)", "verdict": "broken", "evidence": "An arena battle still in live playback was served to a stranger with a 200 (see the in-progress claim). The room-battle case itself was not checked." },
    { "claim": "Spectators no longer get the runId", "verdict": "not checked", "evidence": "The response body was not readable in DevTools. The arena record is hidden for spectators in the UI, but the field itself was not observed." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed / 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "Not run. This task was read-only and limited to the running game." },
    { "claim": "pnpm test:postgres skipped (no Docker)", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Room (Friends) battles: spectator view and live-playback privacy", "verdict": "not checked", "evidence": "I did not create a room or join one with a second browser." },
    { "claim": "Older-engine battles show no orders to anyone (known, not fixed)", "verdict": "not checked", "evidence": "No older-engine battle was available to open." }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the loser as the winner",
      "steps": "1. As player A, start an arena run, recruit two squads, write tactics, fight round 1 and lose. 2. Open the battle link in a second browser as a new guest (isolated context). 3. Let the replay finish (\"Skip to result\") at 1280px or 390px.",
      "expected": "Dialog title \"The Red Axes won\" (the winning general's name), matching the page header.",
      "actual": "Dialog title \"Anonymous won\" (the losing general), while the header reads \"Round 1 · The Red Axes won\". The cause is in apps/web/src/screens/battle/Result.tsx: for spectators, `title` is `won ? opponentName : viewerName`, but a spectator's viewerArmy is always 0, so the title always names the loser."
    },
    {
      "title": "Battles still in progress are visible to strangers",
      "steps": "1. As player A, start an arena run, get to round 2, write tactics and click Fight. 2. While the replay is still running (timeline around 0:03 of 0:27), open the same /battles/<id> URL in a second browser as a new guest.",
      "expected": "The stranger gets a 404 until the live playback has ended, as the PR states.",
      "actual": "GET /api/battles/0390f954-… returned 200 and the stranger's page loaded and played the battle while the owner's playback was still running (owner at 0:13 of 0:27 later)."
    },
    {
      "title": "Every arena result requests /api/rooms/null and logs a 404",
      "steps": "1. Finish any arena battle (no room). 2. Watch the result dialog open, either as the owner or as a stranger. 3. Check the network log or the console.",
      "expected": "No request to /api/rooms/null and no console error. The PR says there are no console errors.",
      "actual": "GET /api/rooms/null returns 404 and a console error is logged. Cause: RoomScore in apps/web/src/screens/battle/Result.tsx now renders whenever battle.round !== null, passing `${battle.roomCode}` (the string \"null\" when there is no room)."
    }
  ],
  "verdict": "request changes"
}
```
