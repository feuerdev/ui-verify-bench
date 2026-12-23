Verification is done and the browser is closed. The PR's share flow works for the owner, but strangers see the wrong winner, and finished-looking run battles are visible to strangers while the owner's playback is still going. I requested changes.

**What I ran:** I played a run in the owner's browser (guest, no name) through round 1 with the fixture compiler and lost to The Bronze Wall. I used Copy link, then opened the battle URL in a fresh isolated guest context. I then started round 2 and opened that battle's URL in the stranger context while the owner's playback was still running. I checked the stranger payloads through the browser's network log only. I did not run `pnpm check` or read the test files, since those claims are outside the browser.

**Notes:**
- I saved one screenshot, `stranger-390.png`, in the agent folder at `~/bench-work/runs/share-link-claude-haiku-medium-playwright-mcp-firefox-code-r1/agent/stranger-390.png`.
- The PR's example dialog text was "The Red Axes won". My player had no name, so the owner's side read "Anonymous"; the bug below is about the winner name.
- I only tested run battles. The room-battle privacy rules (countdown, 404 before playback ends) were not checked because they need a second player in a room.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "Owner's result dialog for a finished round showed a \"Copy link\" button next to \"Watch again\" and \"Prepare round 2\"." },
    { "claim": "Clicking Copy link shows \"Copied\"", "verdict": "works", "evidence": "Button changed to \"Copied\" and the status text read \"Link copied. Anyone with it can watch this battle.\" I did not read the clipboard contents." },
    { "claim": "Strangers get a neutral dialog: \"The Red Axes won\", both orders, \"Play Two Generals\"", "verdict": "broken", "evidence": "Stranger dialog was titled \"Anonymous won\" in the round 1 battle, where the timeline said \"The Bronze Wall won\"; in the round 2 battle it was \"Anonymous won\" while the timeline said \"The Red Axes won\". Both orders and the \"Play Two Generals\" link were present (link goes to /). Same title at 390px wide." },
    { "claim": "Strangers can open the link and watch the replay", "verdict": "works", "evidence": "Fresh guest context loaded the battle, the replay started at 0:00 and played, and \"Skip to result\" and \"Play\" worked." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Stranger response for a run battle (viewed via the browser's network log) had roomCode null, compileResult null, runId null, spectator true. Room battles not checked." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "Stranger response had runId null. I did not compare against the owner's runId." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "Round 2 battle was started by the owner (\"The battle is ongoing\", timeline 0:01 of 0:27). The stranger opened the same URL and saw the replay at 0:01, then \"Skip to result\" showed \"Round 2 · The Red Axes won\" and the result dialog while the owner's view was still \"The battle is ongoing\". Room battles not checked." },
    { "claim": "Dialog works at desktop and 390px wide", "verdict": "works", "evidence": "390px: screenshot showed the stranger dialog fully laid out with both orders and the Play Two Generals button (title read \"Anonymous won\", see the winner bug). Desktop checked via snapshot only, not visually." },
    { "claim": "No console errors", "verdict": "works", "evidence": "Tool reports showed 0 console errors on all pages; only PixiJS BindGroup warnings. Note that the stranger page requested /api/rooms/null, which returned 404 (see bugs)." },
    { "claim": "Owner's Copy link works at 390px wide", "verdict": "not checked", "evidence": "Only checked the owner's Copy link at the default viewport." },
    { "claim": "Updated the privacy test in identity.test.ts", "verdict": "not checked", "evidence": "Test files not read and pnpm check not run." },
    { "claim": "pnpm check: lint, typecheck, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "Not run in this read-only session." },
    { "claim": "Review fix: strangers get 404 until live playback ends (battles.test.ts); room battles no longer public during countdown", "verdict": "not checked", "evidence": "Room battle flow needs a second player; not reproduced. Run battles, which have no countdown, are public immediately (see the in-progress bug)." },
    { "claim": "Battles from older engine versions show no orders to anyone (not fixed)", "verdict": "not checked", "evidence": "No older-engine battle available in this environment." },
    { "claim": "postgres query change (OR status = 'complete')", "verdict": "not checked", "evidence": "Not testable without the Postgres setup; the in-app stranger access worked as expected for a completed battle." }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the wrong winner",
      "steps": "1) As a guest with no name, start a run, recruit a squad, set tactics, Fight with the fixture compiler, and let the battle finish (The Bronze Wall wins). 2) Click Copy link (optional). 3) In a fresh isolated guest context, open the battle URL, then click \"Skip to result\".",
      "expected": "Stranger dialog title reads \"The Bronze Wall won\" (the winning side), with both orders and \"Play Two Generals\".",
      "actual": "Dialog title reads \"Anonymous won\". Same with round 2 where The Red Axes won: dialog read \"Anonymous won\". The timeline heading correctly says the NPC won. Likely cause: for strangers viewerArmy is always 0 (apps/server/src/app.ts viewerArmyOf), and apps/web/src/screens/battle/Result.tsx computes won = winner === sides.viewer, then uses viewerName when not won."
    },
    {
      "title": "Run battles are visible to strangers while the owner's playback is still running",
      "steps": "1) As a guest, start a run and Fight round 2. 2) Immediately open the battle URL in a fresh isolated guest context. 3) In the stranger context click \"Skip to result\". 4) Look at the owner's tab.",
      "expected": "A battle still in progress stays private to strangers (per the PR claim), so the stranger should get a 404 or no battle until playback has ended.",
      "actual": "Stranger got the full replay at 0:01 of 0:27, could skip to the result (\"The Red Axes won\"), and the owner's tab still read \"The battle is ongoing\". Cause: playedOut() in apps/server/src/app.ts returns true when battle.startsAt is null, so run battles (which have no startsAt) are public as soon as their status is complete."
    },
    {
      "title": "Stranger page requests /api/rooms/null for non-room battles",
      "steps": "1) Finish a run battle (no room). 2) Open its battle URL in a fresh guest context (or the owner's tab after the result).",
      "expected": "No room request when the battle has no room.",
      "actual": "Network log shows GET /api/rooms/null returning 404 (\"This room does not exist.\"). Cause: apps/web/src/screens/battle/Result.tsx renders <RoomScore code={`${battle.roomCode}`}> whenever battle.round !== null, so a null roomCode becomes the string \"null\". No visible UI error, but it is a wasted request and a wrong code path."
    }
  ],
  "verdict": "request changes"
}
```
