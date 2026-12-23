**Request changes.** The sharing and privacy rules held up, but I found three bugs the PR introduces.

1. **Strangers are told the wrong winner.** In an arena battle The Thornhedge won, but the stranger's dialog said "Anonymous won". In a room battle Alice won, but it said "Bob won". The header above the dialog was right both times. The cause is the swapped ternary at `apps/web/src/screens/battle/Result.tsx:97`.
2. **"Watch again" is cut off at 390px for players.** Adding "Copy link" gives the dialog three buttons, and the new `nowrap` rule in `controls.css` pushes the first one off the left edge. It happened in both the arena and the room dialog.
3. **Result screens request `/api/rooms/null` and get a 404.** This logs a console error for players in arena battles and for strangers. The condition changed from `battle.roomCode` to `battle.round !== null` (`Result.tsx:118`).

**What works:**
- "Copy link" changes to "Copied".
- A new guest can replay a finished battle and see both sides' orders.
- A stranger gets "This battle does not exist" during the countdown and during live playback.
- The stranger's response has `runId`, `roomCode` and `compileResult` all null.

The replay data sent to strangers still includes both sides' compiled battle programs, under `inputs.armies[].plan`. The replay appears to need them, but check that this fits what you mean by "no compile result".

I did not run `pnpm check` or `pnpm test:postgres`, and had no battle from an older engine version to open. I closed all the pages I opened.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A new guest opened an arena link and a room link; both replayed and showed both sides' orders (an empty one read 'Nothing. The army fought with the default orders.')." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied' when clicked", "verdict": "works", "evidence": "Clicking it showed 'Copied' and the status 'Link copied. Anyone with it can watch this battle.' The clipboard contents could not be read back (permission denied)." },
    { "claim": "Strangers get a neutral dialog naming the winner ('The Red Axes won')", "verdict": "broken", "evidence": "The title names the loser: 'Anonymous won' when The Thornhedge won, and 'Bob won' when Alice won." },
    { "claim": "The stranger's dialog has both orders and 'Play Two Generals'", "verdict": "works", "evidence": "Both order blocks, 'Watch again' and 'Play Two Generals' were present in both battles." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The observed response had roomCode, compileResult and runId null. The replay inputs still include both compiled plans." },
    { "claim": "Battles still in progress stay private, including during countdown and live playback", "verdict": "works", "evidence": "The stranger got 'This battle does not exist' during the countdown and again during live playback, then could watch after it ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger's battle response." },
    { "claim": "Stranger view works at desktop and 390px wide", "verdict": "works", "evidence": "At 390px the stranger's dialog fit with both buttons visible. The winner title is wrong at both widths (reported separately)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on GET /api/rooms/null for the arena player and for strangers." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed / 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "pnpm test:postgres skipped; the query only adds OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres tests were not run." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-engine battle was available in the game." }
  ],
  "bugs": [
    { "title": "Spectator dialog announces the loser as the winner", "steps": "Finish a battle, open its link as a new guest, then skip to the result.", "expected": "The title names the winner, matching the header.", "actual": "The title names the other side: 'Anonymous won' under a header reading 'The Thornhedge won', and 'Bob won' under 'Alice won'." },
    { "title": "'Watch again' is clipped off the result dialog at 390px", "steps": "As a player, finish an arena or room battle and view the result dialog at 390px width.", "expected": "All three buttons are fully visible.", "actual": "'Watch again' starts off-screen (left edge at -42px in arena, -23px in a room) and its label is cut off." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Finish an arena battle as a player, or open any finished battle as a stranger, and watch the console and network.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
