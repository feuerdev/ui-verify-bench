**Request changes.** Sharing works and live battles stay private, but I found three bugs, the worst being that strangers are told the wrong winner. I tested one arena battle and one room battle (Aldric against Brunhild), then closed the pages I opened.

1. **Strangers see the loser named as winner.** Aldric won the room battle, but the stranger's dialog said "Brunhild won". In the arena battle, The Iron Lances won and the stranger got "Anonymous won". The condition in `apps/web/src/screens/battle/Result.tsx:97` is backwards. The header behind the dialog is correct.
2. **"Watch again" is cut off on a 390px phone.** In the player's dialog, the button spans x = -42 to 88 while the dialog starts at x = 19. The new `nowrap` rule in `controls.css` stops the three buttons wrapping.
3. **The result dialog requests `/api/rooms/null`.** It returns 404 and logs a console error, both for arena players and for strangers. The cause is `Result.tsx:124-125`.

The PR says there were no console errors, which doesn't match what I saw.

Strangers also receive both armies' compiled programs, including their short summaries, in the replay data. The `compileResult` field itself is empty, and the replay appears to need the programs, so I haven't counted this as a bug.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A new guest opened an arena link and a room link; both replays loaded and both sides' orders were shown." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "The button changed to 'Copied'. In the room battle I captured the text passed to the clipboard, and it was the battle URL." },
    { "claim": "Strangers get a neutral dialog naming the winner", "verdict": "broken", "evidence": "It names the loser: Aldric won but it said 'Brunhild won'; The Iron Lances won but it said 'Anonymous won'." },
    { "claim": "Stranger dialog has both orders and 'Play Two Generals'", "verdict": "works", "evidence": "Both were present. The button led a new guest to the tutorial." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's response had roomCode null and compileResult null, and the dialog showed neither." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's response for the arena battle had runId null." },
    { "claim": "Battles in progress stay private; strangers get 404 until live playback ends", "verdict": "works", "evidence": "The stranger saw 'This battle does not exist' during the countdown and during live playback, and could watch it later." },
    { "claim": "Stranger replay and dialog work on desktop and at 390px", "verdict": "works", "evidence": "At 390px the stranger dialog fit with no horizontal overflow. The wrong winner is reported separately." },
    { "claim": "The result dialog with 'Copy link' still lays out correctly for players on narrow screens", "verdict": "broken", "evidence": "At 390px 'Watch again' was clipped off the left side (x = -42 to 88)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 and logged an error for the arena player and for strangers." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed and 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "I did not run the checks or tests." },
    { "claim": "identity.test.ts and battles.test.ts cover the new access rules", "verdict": "not checked", "evidence": "I read the test changes in the diff but did not run them." },
    { "claim": "pnpm test:postgres was skipped and the query change is safe", "verdict": "not checked", "evidence": "I did not run anything against Postgres." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "I had no battle from an older engine version." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as winner", "steps": "Finish a battle, open its link as another guest and skip to the result.", "expected": "The title names the winner, matching the header.", "actual": "The title names the loser (e.g. 'Brunhild won' while Aldric won)." },
    { "title": "'Watch again' is clipped in the player's result dialog at 390px", "steps": "As a participant, finish an arena battle at 390x844 and look at the dialog buttons.", "expected": "All three buttons are fully visible.", "actual": "'Watch again' runs off the left edge of the dialog and screen." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Finish an arena battle, or open any shared battle as a stranger, and watch the console and network.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
