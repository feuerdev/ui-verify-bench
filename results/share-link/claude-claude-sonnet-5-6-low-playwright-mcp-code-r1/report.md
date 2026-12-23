**Request changes.** I found three bugs in the running game. The worst is that everyone who opens a shared link is told the loser won.

1. **The stranger's dialog names the wrong winner.** In an arena battle Alice lost, the dialog said "Alice won" while the banner behind it said "The Grey Fletchers won". In a room battle Alice won, it said "Bob won". The cause is the reversed ternary at `apps/web/src/screens/battle/Result.tsx:96-97`.
2. **The result buttons overflow on phones.** At 390px, "Watch again" is cut off at the dialog's left edge, and at 320px only "in" is left of it. If copying fails, the error message pushes the Copy link button out of view and is itself cut off. The likely cause is the new `flex-wrap: nowrap` rule in `controls.css`.
3. **A 404 console error on result dialogs.** `/api/rooms/null` is requested on the arena result dialog and on a stranger's view of a room battle. `Result.tsx` now shows the room score whenever `round !== null` and turns a missing room code into the string `"null"`.

Privacy held where I tested it: a third guest got "This battle does not exist" during a room battle's countdown and live playback, then could watch it afterwards.

I didn't edit any repository files or call the API directly. My screenshots are in the `agent` folder, and I closed the browser.

```json
{
  "claims": [
    { "claim": "Anyone with the link can watch a finished battle, with both sides' orders", "verdict": "works", "evidence": "New guests opened an arena and a room battle link, saw the replay and both sides' orders. The winner title is wrong (see bugs)." },
    { "claim": "A 'Copy link' button sits in the result dialog; clicking it shows 'Copied'", "verdict": "works", "evidence": "Button showed 'Copied' and the clipboard held the battle URL. Layout breaks at phone widths (see bugs)." },
    { "claim": "Strangers get a neutral dialog ('The Red Axes won', both orders, 'Play Two Generals')", "verdict": "broken", "evidence": "Dialog has both orders and the button, but names the loser as winner in both battles tested." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Neither appeared in the stranger's UI. I did not inspect the API response body. The page requests /api/rooms/null, not the real code." },
    { "claim": "Battles still in progress stay private; room battles 404 until live playback ends", "verdict": "works", "evidence": "A third guest saw 'This battle does not exist' during the countdown and again about 10s later mid-playback, then could watch after it ended. An arena battle, which has no live countdown, was viewable while its owner was still watching the replay." },
    { "claim": "Spectators no longer get the runId", "verdict": "not checked", "evidence": "No arena record in the spectator dialog, but I did not inspect the response. The code returns null for spectators." },
    { "claim": "Replay plays for a second guest at desktop and 390px", "verdict": "works", "evidence": "Timeline advanced, 'Watch again' restarted it, and the stranger's dialog fit at both widths." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null on the arena result dialog and on the stranger's room battle view." },
    { "claim": "Privacy test in identity.test.ts updated", "verdict": "works", "evidence": "The diff shows it now expects a spectator view with compileResult null. I did not run it." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "test:postgres skipped; the query only adds OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres tests not run. The description doesn't match the diff: the query now selects by id alone, and the participant and completion checks are done in code." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No such battle was available." }
  ],
  "bugs": [
    { "title": "Spectator result dialog names the loser as winner", "steps": "Finish a battle, open its link as a new guest, click 'Skip to result'.", "expected": "The dialog title names the actual winner, matching the banner.", "actual": "'Alice won' when The Grey Fletchers won; 'Bob won' when Alice won." },
    { "title": "Result dialog buttons overflow on narrow screens", "steps": "As a participant, open a result dialog at 390px or 320px wide and click 'Copy link'. For the failure case, make the clipboard write reject.", "expected": "All buttons and messages stay inside the dialog.", "actual": "'Watch again' is clipped off the left edge (mostly hidden at 320px). On copy failure, the error text is clipped and Copy link is pushed out of view." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Open the result of an arena battle as its owner, or of a room battle as a stranger, and check the console.", "expected": "No room request and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
