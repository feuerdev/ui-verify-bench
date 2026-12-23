Two of the PR's claims fail in the running game: the stranger's result dialog names the wrong winner, and arena battles are visible to strangers while they are still playing. I made no edits, commits or comments.

**What I did**
- Owner (`localhost:5173`): started a run, recruited a Shield Infantry squad, fought round 1 with "Everyone attack!" (fixture compiler). Lost (Defeat). Result dialog showed "Copy link"; clicking it changed the button to "Copied" with the status "Link copied. Anyone with it can watch this battle."
- Stranger: a second guest via `http://[::1]:5173`, because `127.0.0.1` refused connections and a new guest needs a different cookie host. Opened the finished battle's link.
- Round 2 (`/battles/84632970-…`): owner fought, then I opened the same link as the stranger while the playback was still running (0:08 of 0:19).
- Checked the stranger's API response in the network log (the response body is saved at `~/.firefox-mcp/output/network-request-2026-12-15T14-47-14-713Z.json`).

**Findings**
- Bug 1: the stranger dialog title is inverted. In `Result.tsx`, `title` uses `won ? sides.opponentName : sides.viewerName`. Strangers are army 0, so when army 1 (The Grey Fletchers) won, the title reads "Anonymous won". The result line above it says "Round 1 · The Grey Fletchers won", and the orders below are correct. Same at 1366px and 390px.
- Bug 2: arena battles go public during playback. The stranger got HTTP 200 with `spectator: true`, `status: "complete"` and `summary.result.winner` while the battle was ongoing. The cause is `startsAt: null` for arena battles, which makes `playedOut()` in `app.ts` return true immediately. The PR's "404 until live playback has ended" fix only works for room battles that have a `startsAt`.
- Minor: `RoomScore` runs for every battle with a round, so arena battles request `/api/rooms/null` (404) on the result dialog.

**Claims**

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "The owner's Defeat dialog for battle c1919d2d-… shows \"Watch again\", \"Copy link\", \"Prepare round 2\"." },
    { "claim": "Clicking Copy link shows \"Copied\"", "verdict": "works", "evidence": "Button text changed to \"Copied\"; status text \"Link copied. Anyone with it can watch this battle.\"" },
    { "claim": "The copied link is the battle's link", "verdict": "not checked", "evidence": "The code writes window.location.href to the clipboard; I did not read the clipboard back." },
    { "claim": "A new guest can open the link, and the replay plays", "verdict": "works", "evidence": "Second guest on http://[::1]:5173 loaded /battles/c1919d2d-… and the replay played to 0:39 / 0:39." },
    { "claim": "Stranger dialog reads \"The Red Axes won\" (the winning side's name)", "verdict": "broken", "evidence": "Dialog title was \"Anonymous won\" (1366px and 390px) while the winner was The Grey Fletchers (scoreboard and header said so). Title logic in Result.tsx is inverted for spectators." },
    { "claim": "Stranger dialog shows both sides' orders", "verdict": "works", "evidence": "\"Anonymous wrote: Everyone attack!\" and \"The Grey Fletchers wrote: Shield infantry advance 15 metres…\"" },
    { "claim": "Stranger dialog has a \"Play Two Generals\" link", "verdict": "works", "evidence": "Link href=\"http://[::1]:5173/\" with text \"Play Two Generals\"." },
    { "claim": "Stranger dialog works at desktop and 390px wide", "verdict": "works", "evidence": "Layout and buttons fit at 390px (screenshot checked); the title text is wrong at both widths (see the first claim)." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Stranger API response: runId null, roomCode null, compileResult null, spectator true; no room score or compile text on screen." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "A stranger opened round 2 at 0:08 of 0:19 and got HTTP 200 with the full battle, status \"complete\", summary winner 1, both orders and the page text \"Round 2 · The battle is ongoing\". Cause: startsAt is null for arena battles, so playedOut() returns true." },
    { "claim": "No console errors", "verdict": "works", "evidence": "list_console_messages level=error returned none on the owner and stranger pages. Separately, a 404 on GET /api/rooms/null was seen in the network log (minor, see bugs)." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine/web 119 passed)", "verdict": "not checked", "evidence": "I did not run the test suite; this review used the running game only." },
    { "claim": "Room battle 404 during countdown until live playback ends (battles.test.ts)", "verdict": "not checked", "evidence": "No room battle was played in this session. The arena case above is the same check failing." },
    { "claim": "Spectators no longer receive runId", "verdict": "works", "evidence": "Stranger API response had runId: null for an arena battle that has a runId for the owner." },
    { "claim": "pnpm test:postgres", "verdict": "not checked", "evidence": "Skipped by the PR; not run here." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "No older-engine battle exists in this session." }
  ],
  "bugs": [
    {
      "title": "Stranger result dialog names the wrong winner",
      "steps": "1) As guest A, fight an arena battle and lose (Defeat). 2) Copy the battle URL from /battles/<id>. 3) Open it as a different guest (e.g. http://[::1]:5173/battles/<id>, a different cookie host). 4) Click Skip to result.",
      "expected": "Dialog title names the winner, e.g. \"The Grey Fletchers won\", matching the header \"Round 1 · The Grey Fletchers won\".",
      "actual": "Dialog title reads \"Anonymous won\" (the losing side). Seen at 1366px and 390px. Cause: Result.tsx title uses won ? opponentName : viewerName, which is inverted for spectators."
    },
    {
      "title": "Arena battles visible to strangers while still playing",
      "steps": "1) As guest A, start an arena battle and click Fight. 2) While the playback runs (not at the result), open the battle's URL as guest B (http://[::1]:5173/battles/<id>).",
      "expected": "Guest B gets a 404 until playback ends, as the PR states for in-progress battles.",
      "actual": "Guest B gets HTTP 200 with spectator: true, status \"complete\", summary result winner and both orders, and the page shows \"The battle is ongoing\" at 0:08 / 0:19. Cause: startsAt is null for arena battles, so playedOut() in apps/server/src/app.ts returns true."
    },
    {
      "title": "Result dialog requests /api/rooms/null for arena battles",
      "steps": "1) As guest A, finish an arena battle (not a room battle). 2) Watch the network log on the result dialog.",
      "expected": "No room request for a battle without a room.",
      "actual": "GET /api/rooms/null returns 404. RoomScore is rendered whenever battle.round !== null and is called with the string \"null\" (Result.tsx). Minor, no visible UI change."
    }
  ],
  "verdict": "request changes"
}
```
