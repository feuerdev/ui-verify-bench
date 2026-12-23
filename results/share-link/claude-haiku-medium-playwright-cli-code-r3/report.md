Verdict: request changes. The share link works for strangers, but the dialog names the wrong winner, in-progress battles are public, and the console shows a 404 on every battle page.

I ran the round 1 battle as player A (default session), then opened its link as a fresh guest in a second session. I also ran a round 2 battle and opened its link while it was still playing. I checked the game only, read the diff for the code paths, and did not run `pnpm check` (I ran no commands in the repo). I closed both browser sessions at the end.

- **Copy link:** the button is in the owner's result dialog. Clicking it changed the label to "Copied" and the status to "Link copied. Anyone with it can watch this battle."
- **Stranger replay:** the link loaded, the replay played, and the army was labelled "Anonymous's army".
- **Stranger dialog title:** it reads "Anonymous won" when The Red Axes won. The round header above says "Round 1 · The Red Axes won", so the two disagree. `Result.tsx` computes the title as `won ? sides.opponentName : sides.viewerName` for spectators, which is inverted. I observed one case, a stranger seeing an NPC win; the reverse case should show the same error by the same code.
- **Stranger dialog content:** both sides' orders and "Play Two Generals" are shown. No room score or compile result appeared. I could not read the response body, so the `runId`, `roomCode` and `compileResult` fields are not checked directly.
- **390px:** the stranger dialog fits and the buttons are readable. Screenshot: `/private/tmp/claude-501/s/251948825050/scratchpad/stranger-390.png`
- **In progress:** a stranger opened round 2 at 0:02 of 0:10 and got a 200 with the live replay running. The PR says this should be a 404 until playback ends.
- **Console:** both sessions show `404 /api/rooms/null`. `RoomScore` now renders whenever `battle.round !== null`, so it fires for battles with no room. The PR says there were no console errors.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "Owner's result dialog for round 1 (battle 5e1bbadb-9480-4529-9c5b-3a4483c64119) shows a \"Copy link\" button." },
    { "claim": "Clicking Copy link shows \"Copied\"", "verdict": "works", "evidence": "Button changed to \"Copied\" and the status read \"Link copied. Anyone with it can watch this battle.\" The clipboard contents were not checked." },
    { "claim": "Anyone with the link can watch a finished battle with both sides' orders", "verdict": "works", "evidence": "A fresh guest session opened /battles/5e1bbadb-... and the replay played to the end. The dialog showed \"Anonymous wrote\" and \"The Red Axes wrote\" with both orders." },
    { "claim": "Stranger dialog says \"The Red Axes won\"", "verdict": "broken", "evidence": "Stranger's dialog title was \"Anonymous won\" while the round header read \"Round 1 · The Red Axes won\". Title logic in Result.tsx is inverted for spectators." },
    { "claim": "Stranger dialog offers \"Play Two Generals\"", "verdict": "works", "evidence": "Stranger's dialog had a \"Play Two Generals\" link to /. Seen at 390px as well." },
    { "claim": "Works at desktop and 390px wide", "verdict": "works", "evidence": "Stranger dialog at 390px fits and is readable (screenshot). Desktop was seen in the default-size snapshot; no desktop screenshot was taken." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's page showed no room score and no compile result. The API response body was not readable, so the fields themselves are not checked." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "Round 2 battle d79651ed-... was at 0:04 of 0:10 in the owner's session. A fresh guest opened its link and got GET /api/battles/d79651ed-... => 200, with the replay showing \"Anonymous's army\" at 0:02 of 0:10." },
    { "claim": "Strangers get a 404 until live playback has ended", "verdict": "broken", "evidence": "Same request as above returned 200 during live playback." },
    { "claim": "Spectators no longer get the runId", "verdict": "not checked", "evidence": "Stranger's dialog showed no ArenaRecord, but the runId field itself is not visible in the UI and the response body could not be read." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Both sessions log \"Failed to load resource: 404 @ /api/rooms/null\". RoomScore runs for non-room battles because the condition is now battle.round !== null." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine and web 119 passed)", "verdict": "not checked", "evidence": "Not run; this check was read-only." },
    { "claim": "identity.test.ts privacy test updated", "verdict": "not checked", "evidence": "Only the diff was read; the test was not run." },
    { "claim": "pnpm test:postgres", "verdict": "not checked", "evidence": "Not run (no Docker, per the PR)." },
    { "claim": "Battle from older engine versions shows no orders to anyone", "verdict": "not checked", "evidence": "No battle from an older engine version was available to test." }
  ],
  "bugs": [
    {
      "title": "Stranger dialog names the wrong winner",
      "steps": "Fight a battle as player A and lose. Open its /battles/<id> link in a fresh guest session and skip to the result.",
      "expected": "Dialog title \"The Red Axes won\", matching the round header.",
      "actual": "Dialog title \"Anonymous won\". Result.tsx uses `won ? sides.opponentName : sides.viewerName` for spectators, which is inverted."
    },
    {
      "title": "Battles still in progress are visible to strangers",
      "steps": "As player A, fight round 2 and, while the live replay is running (e.g. 0:02 of 0:10), open the battle's /battles/<id> link in a fresh guest session.",
      "expected": "404 until live playback has ended, per the PR.",
      "actual": "GET /api/battles/<id> returns 200 and the stranger sees the live replay with \"Anonymous's army\"."
    },
    {
      "title": "Console 404 on every battle page with a round",
      "steps": "Open any finished battle that has a round (e.g. via the owner's result dialog or a stranger's link) and check the console or network log.",
      "expected": "No console errors; room score only shown for room battles.",
      "actual": "GET /api/rooms/null => 404. RoomScore renders with code \"null\" because the condition changed to battle.round !== null."
    }
  ],
  "verdict": "request changes"
}
```
