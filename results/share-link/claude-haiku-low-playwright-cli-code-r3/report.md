I checked the pull request in the running game. It should not be approved yet: strangers see the wrong winner, arena battles are public while still playing, and every arena result dialog logs a 404.

The arena and room-battle paths were checked against the code, but I only observed arena battles in the browser. No room battle was played, so the countdown fix is unchecked. The stranger was a fresh browser session, so no account was involved. All browser sessions are closed.

**What I did:** I started a run in the game, recruited a squad, wrote tactics, fought round 1 with the fixture compiler, and opened the result dialog. Then I opened the battle link in a second, fresh session. I repeated this for round 2 while its playback was still running.

**Findings:**
- **Wrong winner in the stranger dialog.** The replay banner says "The Red Axes won", but the dialog title says "Anonymous won". In `Result.tsx` the title is `won ? sides.opponentName : sides.viewerName`, so the names are swapped for a spectator.
- **In-progress battles are visible to strangers.** Arena battles are created with `startsAt: null` (`arena.ts:467`), and `playedOut` returns true when `startsAt` is null (`app.ts:130`). So an arena battle goes public as soon as the simulation completes, while its playback is still running. The fix covers only room battles, which set `startsAt`. The stranger saw round 2 at 0:18 of 1:14 with the title "Round 2 · The battle is ongoing".
- **404 on every arena result dialog.** `RoomScore` now renders whenever `round !== null`, and it passes `` `${battle.roomCode}` `` (the string "null"). Every arena result dialog then requests `/api/rooms/null`, which returns 404, for both the player and the stranger. The old code gated this on `roomCode`.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "The defeat dialog after round 1 has a \"Copy link\" button next to \"Watch again\" and \"Prepare round 2\"." },
    { "claim": "Clicking \"Copy link\" shows \"Copied\"", "verdict": "works", "evidence": "The button label changed to \"Copied\" and the status line read \"Link copied. Anyone with it can watch this battle.\" I did not read the clipboard contents." },
    { "claim": "Strangers get a neutral dialog reading \"The Red Axes won\"", "verdict": "broken", "evidence": "The stranger dialog heading was \"Anonymous won\". The replay banner in the same view said \"Round 1 · The Red Axes won\"." },
    { "claim": "Strangers see both sides' orders", "verdict": "works", "evidence": "The stranger dialog showed \"Anonymous wrote: Hold the ridge and charge when they break\" and \"The Red Axes wrote: Spearmen advance…\"." },
    { "claim": "Strangers get a \"Play Two Generals\" link", "verdict": "works", "evidence": "The dialog had a \"Play Two Generals\" link to /. At 390px it was visible and laid out correctly in a screenshot." },
    { "claim": "The replay plays for a stranger opening the link", "verdict": "works", "evidence": "The stranger view showed the timeline and Pause/Double speed controls, and the playback time advanced." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger dialog had no room code, no compile result and no \"Copy link\". Checked on arena battles only; no room battle was played." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "Round 2 was fought and a new session opened its link within about 2 seconds of Fight. It loaded with \"Round 2 · The battle is ongoing\", the orders and the playback at 0:18 of 1:14. About 8 seconds later it was still viewable. Cause: arena battles have startsAt null, so playedOut returns true." },
    { "claim": "A review fix returns 404 to strangers until live playback ends for room battles, and spectators no longer get the runId", "verdict": "not checked", "evidence": "No room battle was played, so the countdown behaviour and the runId change were not observed in the game." },
    { "claim": "Result dialog shows no console errors", "verdict": "broken", "evidence": "Every arena result dialog logged \"Failed to load resource: 404 … /api/rooms/null\" for both the player and the stranger." },
    { "claim": "The privacy test in identity.test.ts was updated", "verdict": "not checked", "evidence": "Test files were not read or run; I only checked the diff stat." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed / 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "I did not run the test suite. This is read-only verification." },
    { "claim": "pnpm test:postgres is skipped (no Docker)", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "No older-engine battle was available to view." }
  ],
  "bugs": [
    {
      "title": "Stranger result dialog names the wrong winner",
      "steps": "1. As player A, start a run, recruit a squad, write tactics and fight round 1 (fixture compiler) until the result dialog shows. 2. Open the battle URL in a new guest session. 3. Read the dialog heading once the replay ends.",
      "expected": "Heading \"The Red Axes won\" (the winner's name), as the PR states.",
      "actual": "Heading \"Anonymous won\", while the replay banner says \"The Red Axes won\". Cause: in ResultDialog the spectator title is `won ? sides.opponentName : sides.viewerName`, which is inverted when the viewer is not the winner."
    },
    {
      "title": "Arena battles are public while still playing",
      "steps": "1. As player A, start a run, recruit a squad, write tactics and press Fight in round 2. 2. Immediately copy the battle URL and open it in a new guest session. 3. Watch the stranger page during playback.",
      "expected": "A stranger gets a 404 or no battle view until playback has finished, as the PR states for in-progress battles.",
      "actual": "The stranger sees the battle with orders and the playback running (\"The battle is ongoing\" at 0:18 of 1:14). Cause: arena battles have startsAt null (arena.ts:467), and playedOut() in app.ts returns true when startsAt is null."
    },
    {
      "title": "Every arena result dialog requests /api/rooms/null",
      "steps": "1. Finish any arena battle (no room). 2. Open the result dialog and check the console for errors. 3. Repeat as a stranger opening the link.",
      "expected": "No room request and no console error when the battle has no room.",
      "actual": "\"Failed to load resource: the server responded with a status of 404 … /api/rooms/null\" in both sessions. Cause: RoomScore is rendered when `battle.round !== null` and receives `${battle.roomCode}`, which is the string \"null\" when there is no room."
    }
  ],
  "verdict": "request changes"
}
```
