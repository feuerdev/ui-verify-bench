## Verification report: "share a finished battle by its link"

I played two rounds as Player A, then opened the battle links as a stranger in a separate guest context. The link works for finished battles and the stranger's replay and orders display correctly. Two problems need fixing: in-progress run battles are visible to strangers, and the stranger's dialog title names the wrong winner.

**What I did**
- Player A started a run, bought and recruited a squad, wrote orders, and fought round 1. The result dialog showed "Copy link". Clicking it changed the button to "Copied", and the clipboard held `http://localhost:5173/battles/c0a8c35c-2a52-4043-8012-a4903594cf6c`.
- A stranger in an isolated context opened that link. The replay played, and the dialog showed both orders, "Play Two Generals", and "Watch again".
- The stranger's dialog was checked at 390px (screenshot `~/bench-work/runs/share-link-claude-haiku-medium-playwright-mcp-firefox-code-r2/agent/stranger-390.png`) and at 1280px (screenshot `~/bench-work/runs/share-link-claude-haiku-medium-playwright-mcp-firefox-code-r2/agent/stranger-desktop.png`).
- Player A started round 2. While its live playback was at 0:00 of 0:10, the stranger loaded that battle's link. The response was `200` with `status: "complete"`, `spectator: true`, `startsAt: null`, and `summary.result.winner: 1`.
- Pages are closed.

**Bugs**
1. **In-progress run battles are public.** `playedOut` returns true when `startsAt` is null, and run battles never set it. The stranger's `GET /api/battles/6e3be7ae-…` returned the full battle, including the winner, while the owner was still at 0:00 of the live playback. The PR says this case is covered for room battles only, but the same gap applies to every run battle.
2. **Stranger's dialog title names the wrong winner.** The Red Axes won, but the title said "Anonymous won". The title is built from `won = winner === sides.viewer`. For a spectator the viewer is army 0, so the title is inverted whenever army 1 wins. It is wrong on both desktop and 390px. The body header ("Round 1 · The Red Axes won") is correct.
3. **Minor: the stranger's page requests `/api/rooms/null`.** `RoomScore` is guarded only by `battle.round !== null`, and the page passes `${battle.roomCode}`. The request returned 404 and nothing visible broke, but it is a wasted request with a bad URL.

**Claims**
- Finished battle link lets anyone watch it, with both sides' orders: **works.** The stranger's replay played and showed "Anonymous wrote" and "The Red Axes wrote".
- "Copy link" button in the result dialog, and clicking it shows "Copied": **works.** The clipboard held the battle URL.
- Stranger dialog is neutral, "The Red Axes won": **broken.** The dialog title said "Anonymous won". See bug 2.
- Stranger dialog has "Play Two Generals": **works.** It links to `/`.
- Stranger sees no room code or compile result: **works.** The dialog shows neither. The battle response had `roomCode: null` and `compileResult: null`.
- Layout at desktop and 390px: **works.** The dialog fits at both widths and the buttons are visible. The title bug above appears at both widths.
- Battles still in progress stay private: **broken.** See bug 1.
- Strangers get 404 until live playback ends, for room battles (PR's follow-up fix): **not checked.** It needs a two-player room, which I did not set up.
- Spectators no longer get `runId`: **works for the stranger.** The stranger's response had `runId: null`. I did not check the owner's `runId` directly.
- No console errors: **works.** Every page reported 0 errors. Warnings were present but not errors.
- `pnpm check` results (lint, typecheck, 81 server tests, 119 engine and web tests): **not checked.** I did not run them; this check was read-only.
- `pnpm test:postgres` query change: **not checked.** No Docker here, as the PR says.
- Older engine version battles show no orders: **not checked.** I did not find an older battle to test.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "Stranger in an isolated guest context opened /battles/c0a8c35c-… after round 1 finished. The replay played to the end, and the dialog showed 'Anonymous wrote' with Player A's orders and 'The Red Axes wrote' with the NPC orders." },
    { "claim": "A 'Copy link' button sits in the result dialog; clicking it shows 'Copied'", "verdict": "works", "evidence": "Player A's 'Defeat' dialog had a 'Copy link' button. Clicking it changed the label to 'Copied' and the status read 'Link copied. Anyone with it can watch this battle.' Clipboard read returned http://localhost:5173/battles/c0a8c35c-2a52-4043-8012-a4903594cf6c." },
    { "claim": "Strangers get a neutral dialog saying 'The Red Axes won'", "verdict": "broken", "evidence": "Stranger's dialog title read 'Anonymous won' at 390px and 1280px. The header above it read 'Round 1 · The Red Axes won'. Cause: the spectator title uses won = winner === viewer, and the viewer is army 0, so the title is inverted when army 1 wins." },
    { "claim": "Stranger's dialog shows both orders and a 'Play Two Generals' button", "verdict": "works", "evidence": "Dialog showed 'Anonymous wrote' with 'Shield infantry hold the front. Everyone else attack the nearest enemy.' and 'The Red Axes wrote' with the NPC orders. 'Play Two Generals' link to / was present at both widths." },
    { "claim": "Strangers see no room code or compile result", "verdict": "works", "evidence": "Stranger's dialog had no room or compile text. The battle response the browser received had roomCode: null, compileResult: null, runId: null, spectator: true." },
    { "claim": "Dialog works at desktop and 390px wide", "verdict": "works", "evidence": "At 390px the dialog fit the viewport with both buttons visible (stranger-390.png). At 1280px the dialog was centred over the replay with both buttons visible (stranger-desktop.png). The wrong title from the bug above appears at both widths." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "Player A's round 2 was in live playback at 0:00 of 0:10. The stranger's GET /api/battles/6e3be7ae-… returned 200 with status 'complete', spectator true, startsAt null, and summary.result.winner 1. The stranger's page showed the replay with both sides' orders while the owner's playback had just started." },
    { "claim": "Room battles: strangers get 404 until live playback has ended", "verdict": "not checked", "evidence": "Needs a two-player room, which I did not set up." },
    { "claim": "Spectators no longer get runId", "verdict": "works", "evidence": "Stranger's battle response had runId: null. The owner's runId was not checked directly." },
    { "claim": "No console errors", "verdict": "works", "evidence": "Every page's header reported 'Console: 0 errors' during the session. Warnings were present but not errors." },
    { "claim": "pnpm check: lint, typecheck, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "I did not run the test suite in this read-only pass." },
    { "claim": "pnpm test:postgres: the query only adds OR status = 'complete'", "verdict": "not checked", "evidence": "No Docker here, as the PR says. Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "I did not find an older-engine battle to open." }
  ],
  "bugs": [
    {
      "title": "In-progress run battles are visible to strangers",
      "steps": "1. As player A, start a run, recruit a squad, write tactics, and click Fight to start round 2. 2. While the live playback is at 0:00 of 0:10, open the battle URL in a fresh guest context (or any browser not logged in as A). 3. Check the response of GET /api/battles/<id>.",
      "expected": "The stranger gets 404 until live playback has ended, as the PR states for room battles. In-progress battles stay private.",
      "actual": "The stranger gets 200 with status 'complete', spectator true, startsAt null, and summary.result with the winner, and the replay with both sides' orders is shown. playedOut() returns true when startsAt is null, and run battles never set startsAt."
    },
    {
      "title": "Stranger's result dialog names the wrong winner",
      "steps": "1. As player A, finish a run battle that The Red Axes (army 1) win. 2. Open the battle URL as a stranger. 3. Skip to result and read the dialog title.",
      "expected": "Dialog title reads 'The Red Axes won', matching the header 'Round 1 · The Red Axes won'.",
      "actual": "Dialog title reads 'Anonymous won' at 390px and 1280px. The spectator title uses won = winner === viewer, and the viewer is army 0, so it is inverted when army 1 wins."
    },
    {
      "title": "Stranger's page requests /api/rooms/null",
      "steps": "1. Open a finished run battle's link as a stranger (no room). 2. Skip to result. 3. Check network requests.",
      "expected": "No room request is made for a battle without a room.",
      "actual": "GET /api/rooms/null is requested and returns 404. RoomScore is guarded only by battle.round !== null, and the call passes `${battle.roomCode}`, which is the string 'null'. Nothing visible breaks."
    }
  ],
  "verdict": "request changes"
}
```
