**Request changes.** The sharing itself works, but strangers are told the wrong side won.

1. **Wrong winner for strangers.** In both battles I watched, the dialog named the loser. The arena battle was won by The Red Axes, but the dialog said "Anonymous won". In the room battle Alice won, but it said "Bob won". The banner behind the dialog was correct both times. The cause is that the two names are swapped in the `title` expression in `Result.tsx`.
2. **New 404 in the console.** Arena result dialogs, for both the owner and a stranger, request `/api/rooms/null`. A stranger's view of a room battle does the same. `RoomScore` now renders whenever `round !== null`, even with no room code.
3. **"Watch again" is cut off at 390px.** In the owner's dialog the button starts 23px off the left edge and reads "atch again". This comes from the new `nowrap` rule in `controls.css`.
4. **Minor: the result line is truncated for strangers on desktop.** The longer army names squeeze it to "Roun…" or "Round 1 · Ali…", which hides who won. I saw this behind the open dialog.

**Also worth deciding:** a stranger could open an arena battle's link and watch it while its owner was still watching the replay. The server already counts it as complete, and only room battles have the live-playback delay. I haven't counted this as a bug, but check it matches what you mean by "in progress".

`pnpm check` passed with 200 tests and 1 skipped, which matches 81 + 119. Running it made pnpm install dependencies in the code folder; `git status` stayed clean. I closed all the browsers.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "New guest sessions opened an arena battle link and a room battle link. The replay played and both sides' orders were shown." },
    { "claim": "A 'Copy link' button sits in the result dialog; clicking it shows 'Copied'", "verdict": "works", "evidence": "Arena dialog showed 'Copied' and the clipboard held the battle URL. In the room dialog the button was present and the clipboard held the battle URL after clicking." },
    { "claim": "Strangers get a neutral dialog ('The Red Axes won', both orders, 'Play Two Generals')", "verdict": "broken", "evidence": "Orders and 'Play Two Generals' are shown, but the title names the loser: 'Anonymous won' when The Red Axes won, and 'Bob won' when Alice won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's browser received roomCode: null and compileResult: null for the room battle, and the dialog showed neither." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's room battle response had runId: null. A room battle has no run, so this was not observed on an arena battle response." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "For a room battle, a stranger got 'This battle does not exist' about 2s after lock-in and again about 20s later. An arena battle was viewable while its owner was still watching the replay." },
    { "claim": "Strangers get a 404 for a room battle until live playback has ended", "verdict": "works", "evidence": "Not-found page during the countdown or live playback; the replay loaded after it ended." },
    { "claim": "A second browser opening the link sees the replay and the correct dialog at desktop and 390px wide", "verdict": "broken", "evidence": "Replay plays and the stranger dialog fits at both widths (390px checked on the arena battle), but the winner in the title is wrong." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null in the arena owner's session and in stranger sessions." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "pnpm check passed: lint, format and typecheck clean, 200 tests passed and 1 skipped. I did not use --maxWorkers=1 or split the count by package." },
    { "claim": "pnpm test:postgres was skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the code, the participant filter was removed from the query and the status check is now done in application code, so the description of the query is out of date." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a battle, then open its link as a different guest and wait for the result dialog.", "expected": "The title names the winning side, matching the banner, e.g. 'The Red Axes won'.", "actual": "The title names the other side: 'Anonymous won' for a Red Axes win, 'Bob won' for an Alice win." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "Finish an arena battle and view the result dialog, or open any shared battle as a stranger, then check the console.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." },
    { "title": "'Watch again' is clipped in the owner's result dialog at 390px", "steps": "Finish a battle as a participant and view the result dialog at 390x844.", "expected": "All three buttons are fully visible, wrapping if needed.", "actual": "The row does not wrap. 'Watch again' starts at x = -23 and reads 'atch again'." },
    { "title": "Result line is truncated in the stranger's desktop scoreboard (minor)", "steps": "Open a shared finished battle as a stranger at 1280x720.", "expected": "'Round 1 · <name> won' is readable.", "actual": "It is cut to 'Roun…' with 'Anonymous's army', or 'Round 1 · Ali…' with 'Alice's army'." }
  ],
  "verdict": "request changes"
}
```
