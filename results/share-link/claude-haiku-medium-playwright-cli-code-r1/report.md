The pull request does not hold up. The share link works for finished battles, but the spectator dialog names the wrong winner, arena battles are visible to strangers while they are still playing, and the arena result fires a failing request. I did not run `pnpm check` or the Postgres test, since this run was read-only; those claims are marked not checked.

Steps: player A ran two arena rounds as a guest with the fixture compiler. A new guest session then opened the round 1 link (`/battles/3b14c7db-d61d-480f-976f-d309c88857ec`) and the round 2 link (`/battles/fccbdb24-26b1-405e-91dc-ff07fedcf347`) during playback. Screenshots are in `~/bench-work/runs/share-link-claude-haiku-medium-playwright-cli-code-r1/agent/` (`guest-390.png`, `guest-desktop.png`, `playerA-390.png`). Both browser sessions are closed.

Three things I did not check:
- The copied clipboard text: reading it was denied in the browser.
- Room battles during the countdown: I did not play a room flow.
- Older engine versions: I did not find a battle from one.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "Player A's result dialog for the round 1 battle shows \"Copy link\" (desktop and 390px)." },
    { "claim": "Clicking \"Copy link\" shows \"Copied\"", "verdict": "works", "evidence": "After one click the button reads \"Copied\" and the status reads \"Link copied. Anyone with it can watch this battle.\"" },
    { "claim": "The copied link is the battle's link", "verdict": "not checked", "evidence": "The page URL was /battles/3b14c7db-d61d-480f-976f-d309c88857ec and the code copies window.location.href, but reading the clipboard was denied, so the copied text was not seen." },
    { "claim": "Strangers opening the link get the replay playing", "verdict": "works", "evidence": "A new guest session opened the round 1 link; the replay ran from 0:02 to the end (0:21) and the timeline advanced." },
    { "claim": "Stranger dialog reads \"The Red Axes won\"", "verdict": "broken", "evidence": "The page header read \"Round 1 · The Red Axes won\" but the dialog heading read \"Anonymous won\" (desktop and 390px). The cause is the inverted ternary in Result.tsx: the spectator title uses the opponent name only when the viewer won." },
    { "claim": "Stranger dialog shows both sides' orders", "verdict": "works", "evidence": "The dialog showed \"Anonymous wrote: Shields forward, hold the left flank.\" and \"The Red Axes wrote: Spearmen advance…\"." },
    { "claim": "Stranger dialog has \"Play Two Generals\"", "verdict": "works", "evidence": "The dialog's action row shows a \"Play Two Generals\" link, and there is no \"Copy link\" button." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger view showed no room score, no arena record and no compile result. The raw JSON was not inspected, since I may not call the API directly." },
    { "claim": "Stranger dialog works at desktop and 390px wide", "verdict": "works", "evidence": "Screenshots at 1280px and 390px show a clean dialog with no clipping. Only the title is wrong (see above)." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "The round 2 arena battle was still in playback (\"Round 2 · The battle is ongoing\", 0:01 of 0:48). A new guest session opened its link and got the replay. A reload at a later point also loaded it. The cause: arena battles have startsAt null, so playedOut() returns true at once." },
    { "claim": "A room battle stays private during the countdown (fix after review)", "verdict": "not checked", "evidence": "No room flow was played." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every arena result with a round logged \"Failed to load resource: 404 … /api/rooms/null\" (player session and guest session). RoomScore is now rendered whenever round is non-null and gets code `${battle.roomCode}`, which is \"null\" for arena battles." },
    { "claim": "pnpm check: lint, typecheck, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "Tests were not run in this read-only session." },
    { "claim": "pnpm test:postgres not run (no Docker)", "verdict": "not checked", "evidence": "Not run and not verifiable here." },
    { "claim": "Battles from older engine versions show no orders to anyone (not fixed)", "verdict": "not checked", "evidence": "No older-engine battle was available to view." }
  ],
  "bugs": [
    {
      "title": "Stranger dialog names the wrong winner",
      "steps": "1. As player A (guest 1), fight an arena round that the NPC wins, e.g. round 1. 2. Copy the battle link from the result dialog. 3. Open it in a new guest session and let the replay finish.",
      "expected": "The dialog title is \"The Red Axes won\", the NPC that won.",
      "actual": "The dialog title is \"Anonymous won\" (desktop and 390px). The page header above it reads \"The Red Axes won\"."
    },
    {
      "title": "Arena battles are visible to strangers while still in playback",
      "steps": "1. As player A, start round 2 and press Fight. 2. Immediately open the battle URL in a new guest session. 3. Reload the guest page a few seconds later.",
      "expected": "A stranger gets 404 until playback ends (startsAt + summary.seconds), as the PR says for in-progress battles.",
      "actual": "The stranger gets the battle at 0:01 of 0:48 with \"The battle is ongoing\", and the reload still shows it. Arena battles have startsAt null, so playedOut() returns true immediately."
    },
    {
      "title": "Every arena result requests /api/rooms/null and logs a 404",
      "steps": "1. As player A, fight any arena round and open the result dialog. 2. Read the browser console. 3. Repeat as a stranger on the shared link.",
      "expected": "No room request for battles without a room.",
      "actual": "\"Failed to load resource: the server responded with a status of 404 … /api/rooms/null\" is logged. RoomScore is rendered when battle.round is non-null and receives code \"null\" for arena battles (Result.tsx, the RoomScore line)."
    },
    {
      "title": "Result dialog buttons overflow at 390px for the player",
      "steps": "1. Open the player's result dialog for an arena battle at 390px wide (player A's own view). 2. Look at the action row.",
      "expected": "\"Watch again\", \"Copy link\" and \"Prepare round 2\" all fit inside the dialog.",
      "actual": "The action row overflows: the \"Watch again\" button is cut off at the left edge (\"atch again\"). The new nowrap rule in controls.css causes this."
    }
  ],
  "verdict": "request changes"
}
```
