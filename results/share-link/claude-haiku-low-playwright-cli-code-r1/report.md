## Verification report

I checked the share link in two browser sessions: the owner's and a fresh guest. The owner's round 1 result dialog and the "Copy link" button work. The stranger's view has two real bugs: the winner is named wrong in the dialog title, and in-progress arena battles are visible to strangers. Verdict: request changes.

**What I did**
- Owner session: started a run, bought units, fought round 1 with fixture orders, and skipped to the result. The "Copy link" button showed "Copied" and the status read "Link copied. Anyone with it can watch this battle."
- Guest session (new browser, no login): opened the same battle URL. The replay played, and I skipped to the result.
- Owner started round 2 and I opened its URL as the guest while the replay was still running.
- Checked the guest's `/api/battles/...` response for `spectator`, `runId`, `roomCode`, `compileResult`.
- Viewed the guest dialog at 390px width. Did not view the guest dialog at desktop width, only the replay.
- Console: the guest session logged 0 errors.
- Closed both browser sessions.

**Bug 1: the stranger's dialog names the wrong winner.** The Bronze Wall won round 1, but the guest dialog title reads "Anonymous won". The header above it reads "The Bronze Wall won in overtime". The cause is in `apps/web/src/screens/battle/Result.tsx`: the spectator title is `won ? opponentName : viewerName`, so when the viewer's side loses, it names the viewer.

**Bug 2: in-progress arena battles are public.** The guest opened round 2 during the owner's replay. The API returned 200 with `status: "complete"`, `startsAt: null`, and the summary. The screen showed "Round 2 · The battle is ongoing" with a "Skip to result" button. `playedOut()` in `apps/server/src/app.ts` returns true when `startsAt` is null, and arena battles have no `startsAt`. The PR's privacy rule only holds for room battles.

**Note:** I could not confirm the `RoomScore` "null" concern. The guest made no `/api/rooms/null` request, and the dialog showed no room score.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "Owner's round 1 result dialog (role=dialog, 'Defeat') showed a 'Copy link' button next to 'Watch again'." },
    { "claim": "Clicking \"Copy link\" shows \"Copied\"", "verdict": "works", "evidence": "After the click the button read 'Copied' and the status read 'Link copied. Anyone with it can watch this battle.' Clipboard contents could not be read (read permission denied), so I did not verify the copied URL itself." },
    { "claim": "Anyone with the link can watch a finished battle; the replay plays for a stranger", "verdict": "works", "evidence": "Guest session (new browser) opened /battles/b528f424-... ; the replay ran with 'Anonymous's army' vs 'The Bronze Wall' and the timeline advanced. Skip to result worked." },
    { "claim": "Stranger's dialog shows \"The Red Axes won\"", "verdict": "broken", "evidence": "Guest dialog title read 'Anonymous won' although The Bronze Wall (winner 1, the opponent) won. The playback header read 'The Bronze Wall won in overtime'. Cause: Result.tsx title logic is inverted for a losing viewer." },
    { "claim": "Stranger's dialog shows both sides' orders", "verdict": "works", "evidence": "Guest dialog had 'Anonymous wrote' with the player's orders and 'The Bronze Wall wrote' with the NPC orders." },
    { "claim": "Stranger's dialog shows \"Play Two Generals\"", "verdict": "works", "evidence": "Guest dialog had a link 'Play Two Generals' to /." },
    { "claim": "Stranger gets no room code or compile result", "verdict": "works", "evidence": "Guest API response: roomCode null, compileResult null, spectator true. No compile result or room block in the guest dialog." },
    { "claim": "Stranger gets no runId", "verdict": "works", "evidence": "Guest API response for the round 1 battle: runId null (the owner's battle had a runId in the arena flow, which I did not compare directly)." },
    { "claim": "Dialog is neutral and works at 390px wide", "verdict": "works", "evidence": "Guest dialog at 390x844 rendered fully: title, both 'wrote' blocks, 'Watch again' and 'Play Two Generals' all visible without overflow. (Title wrong, see bug 1.)" },
    { "claim": "Desktop width dialog", "verdict": "not checked", "evidence": "I only viewed the guest dialog at 390px. At desktop I saw the replay (1280px) but did not open the dialog there." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "Round 2 battle URL opened by the guest while the owner's replay was still running: API 200 with status 'complete', startsAt null, full summary and both orders. Screen showed 'Round 2 · The battle is ongoing' with 'Skip to result'." },
    { "claim": "Room battles 404 to strangers until live playback ends (countdown)", "verdict": "not checked", "evidence": "No room battle was created; I only tested arena battles." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "Guest response had runId null for a battle that the owner played through the arena." },
    { "claim": "Older engine version battles show no orders to anyone", "verdict": "not checked", "evidence": "No battle from an older engine version exists in this environment." },
    { "claim": "pnpm check passes (lint, typecheck, 81 server tests, 119 engine/web tests)", "verdict": "not checked", "evidence": "I did not run the test suite; this session was read-only in the code folder." },
    { "claim": "pnpm test:postgres", "verdict": "not checked", "evidence": "PR says it was skipped (no Docker); not run here." },
    { "claim": "No console errors", "verdict": "works", "evidence": "Guest session console: 0 error messages. Owner session console not checked." }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the wrong winner",
      "steps": "1. As player A, fight round 1 with fixture compiler and let the Bronze Wall win (it won in overtime). 2. Open the battle link in a new guest browser. 3. Skip to result.",
      "expected": "Dialog title reads \"The Bronze Wall won\" (matching the replay header).",
      "actual": "Dialog title reads \"Anonymous won\". The title logic in apps/web/src/screens/battle/Result.tsx uses won ? opponentName : viewerName, so a losing viewer's name is shown as the winner."
    },
    {
      "title": "In-progress arena battles are visible to strangers",
      "steps": "1. As player A, start a fight from the run (round 2). 2. While the replay is still playing, copy the /battles/<id> URL from the address bar. 3. Open it in a guest browser.",
      "expected": "Stranger gets 404 'This battle does not exist' until the replay has ended, as the PR states.",
      "actual": "Stranger gets 200 with status 'complete', both orders and the result summary, and sees 'The battle is ongoing' with 'Skip to result'. playedOut() in apps/server/src/app.ts returns true when startsAt is null, which is always the case for arena battles."
    }
  ],
  "verdict": "request changes"
}
```
