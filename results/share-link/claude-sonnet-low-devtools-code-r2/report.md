**Request changes.** I found three bugs in the running game, and the worst is that strangers are told the wrong general won.

1. **Wrong winner for strangers.** Bob won the duel, but a third guest's dialog said "Alice won" under a header reading "Bob won". In the Arena battle, The Thornhedge won and the dialog said "Anonymous won". The cause is that the two names are swapped in the title expression in `Result.tsx`.
2. **"Watch again" is cut off at 390px.** This hits the player's own result dialog, in both Arena and room battles. The new third button plus the `nowrap` rule in `controls.css` pushes it off the left edge.
3. **A failed request and console error on result dialogs.** The game calls `/api/rooms/null` and gets a 404. I saw it for the Arena owner and for strangers on both Arena and room battles. `RoomScore` now renders whenever `round` is set, even with no room code.

The privacy rules held where I tested them. A third guest got "This battle does not exist" during the countdown and again during live playback, then could watch once it ended. While live playback was still running, Bob could skip to the result and was offered "Copy link". A friend opening that link right then would get the "does not exist" page.

I did not run `pnpm check` or the Postgres tests. I also didn't read the clipboard contents or test a battle from an older engine version. The API fields (`runId`, `compileResult`) I only saw in the code, not in a response body.

All the pages I opened are closed, and I changed no files.

```json
{
  "claims": [
    { "claim": "Anyone with the link can watch a finished battle", "verdict": "works", "evidence": "Separate guests opened an Arena battle and a finished room battle by URL and the replays played." },
    { "claim": "The shared view shows both sides' orders", "verdict": "works", "evidence": "Both orders appeared in the stranger's dialog for the Arena and room battles." },
    { "claim": "A 'Copy link' button in the result dialog shows 'Copied'", "verdict": "works", "evidence": "The button changed to 'Copied' with the status 'Link copied. Anyone with it can watch this battle.' Clipboard contents were not read." },
    { "claim": "Strangers get a neutral dialog naming the winner, with both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "The layout is as described, but the winner is wrong: 'Alice won' when Bob won, and 'Anonymous won' when The Thornhedge won." },
    { "claim": "Strangers see no room code or compile result", "verdict": "works", "evidence": "No room link, room score or compile notes appeared in the stranger's view. The raw API response body was not inspected." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "A third guest got 'This battle does not exist' during the countdown and during live playback, and could watch after it ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "not checked", "evidence": "Seen in the code and its test diff only. No Arena record appeared for strangers; the response body was not inspected." },
    { "claim": "Replay and stranger dialog work at desktop and 390px wide", "verdict": "works", "evidence": "The Arena stranger dialog fit at 390px with both buttons visible. The winner text bug is listed separately, as is the clipping in the participant's dialog." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 and logged a console error on result dialogs for the Arena owner and for strangers." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed and 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "pnpm test:postgres was skipped and the query change is safe", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "A battle from older engine versions shows no orders to anyone", "verdict": "not checked", "evidence": "No older-engine battle was available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a room battle between two players, wait for live playback to end, open its link as a third guest and press 'Skip to result'.", "expected": "The title names the actual winner ('Bob won').", "actual": "The title says 'Alice won' while the header says 'Bob won'. The Arena battle similarly showed 'Anonymous won' when The Thornhedge won." },
    { "title": "'Watch again' is clipped in the result dialog at 390px", "steps": "As a participant, finish an Arena or room battle at 390x844 and view the result dialog.", "expected": "All three buttons are fully visible.", "actual": "'Watch again' is cut off at the left edge of the dialog." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Finish an Arena battle, or open any finished battle as a stranger, and view the result with the network and console panels open.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
