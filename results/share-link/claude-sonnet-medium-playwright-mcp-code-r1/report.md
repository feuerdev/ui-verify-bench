**Request changes.** The stranger's result dialog names the loser as the winner. I saw this in both battles I opened as a stranger.

**Bugs**
1. **Wrong winner for strangers.** In the room battle Ada won, and the banner said "Ada won", but the dialog said "Bob won". In the arena battle the banner said "The Bronze Wall won" and the dialog said "Anonymous won". The cause is the swapped ternary at `apps/web/src/screens/battle/Result.tsx:97`.
2. **"Watch again" is cut off at 390px for players.** The third button, "Copy link", no longer fits, and the new `nowrap` rule in `controls.css` stops the row from wrapping. The stranger's two-button dialog fits.
3. **Console error on `/api/rooms/null`.** `Result.tsx:118-119` now shows the room score whenever `round` is set, so arena players and strangers request a room called "null" and get a 404.

**What holds up:** the link copies correctly, strangers can replay and see both sides' orders, and a room battle returned "does not exist" to a stranger during countdown and live playback. `pnpm check` passed with 200 tests and 1 skipped.

**Also worth knowing**
- A player who picks "Watch on my own" during live playback gets the "Copy link" button, but strangers can't open the link yet. I didn't click it in that state, but its message says anyone with the link can watch.
- Running `pnpm check` made pnpm install dependencies in the code folder first. `git status` showed no changes afterwards.
- My screenshots are in `~/bench-work/runs/share-link-claude-sonnet-medium-playwright-mcp-code-r1/agent/`.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A new guest opened an arena battle link and a room battle link. Both replayed and showed both sides' orders." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied' when clicked", "verdict": "works", "evidence": "In the round 1 arena dialog the button changed to 'Copied' and the clipboard held the battle URL. Its layout at 390px is broken (see bugs)." },
    { "claim": "Strangers get a neutral dialog naming the winner, both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Orders and button are present, but the winner is wrong: 'Bob won' when Ada won, and 'Anonymous won' when The Bronze Wall won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger page's own battle response had roomCode null and compileResult null, and the dialog showed no room code." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "The stranger got 'This battle does not exist' for the room battle during countdown and live playback. I did not observe a battle in the server's 'pending' state." },
    { "claim": "Room battles return 404 to strangers until live playback has ended, then open", "verdict": "works", "evidence": "404 responses during countdown and live playback, including after a participant had skipped to the result. The battle loaded after live playback ended." },
    { "claim": "Spectators do not get the runId", "verdict": "works", "evidence": "The stranger's battle response had runId null. This was checked on a room battle, which has no run; the arena stranger dialog showed no run record." },
    { "claim": "Stranger view works at desktop and 390px wide", "verdict": "works", "evidence": "Replay ran and the two-button dialog fit at both widths. The wrong winner is reported separately." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'Failed to load resource: 404 /api/rooms/null' appeared for the arena owner and for strangers." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "pnpm check passed lint and typecheck, with 200 tests passed and 1 skipped in total, which matches 81 + 119. It was run without --maxWorkers=1." },
    { "claim": "Updated the privacy test in identity.test.ts, and battles.test.ts covers the live playback rule", "verdict": "works", "evidence": "Both changes are in the commit and the test run passed." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the code, findBattle now selects by id only and filters in JavaScript, so there is no SQL OR as described." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-engine battle was available in the game." }
  ],
  "bugs": [
    { "title": "Stranger result dialog names the loser as winner", "steps": "Finish a battle. Open its link as a different guest and click 'Skip to result'.", "expected": "The dialog title names the actual winner, matching the banner.", "actual": "It names the other side: 'Bob won' under a banner reading 'Ada won', and 'Anonymous won' under 'The Bronze Wall won'." },
    { "title": "'Watch again' clipped in the player's result dialog at 390px", "steps": "As a participant, open a finished arena or room battle at 390x844 and skip to the result.", "expected": "All three buttons are fully visible inside the dialog.", "actual": "The button row overflows to the left and 'Watch again' is cut off, reading 'atch again'." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "Finish an arena battle and open its result dialog, or open any finished battle as a stranger, with the console open.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and is logged as a console error." }
  ],
  "verdict": "request changes"
}
```
