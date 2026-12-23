**Request changes.** Sharing and privacy work, but strangers are told the wrong side won. I saw this in both battles I shared.

1. **Winner is reversed for strangers.** In the duel, Alice won 80 soldiers to 0 and the stranger's dialog said "Bob won". In the Arena battle, the Grey Fletchers won and it said "Anonymous won". The two names are swapped in the title at `apps/web/src/screens/battle/Result.tsx:97`.
2. **The result dialog logs a 404.** It requests `/api/rooms/null` for strangers, and also for the owner of an Arena battle. The likely cause is that `Result.tsx:118` now checks `battle.round !== null` instead of `battle.roomCode`.
3. **Buttons go off screen for players at 390px.** "Watch again" is cut off on the left. If copying fails, the error message pushes both "Watch again" and "Copy link" out of view. The likely cause is the new `nowrap` rule in `controls.css`.

I also noticed that on desktop, the stranger's scoreboard cuts "Round 1 …" down to "R..." next to "Anonymous's army". I haven't listed it as a bug.

`pnpm check` passed with 200 tests and 1 skipped, which matches your 81 + 119. No tracked files changed, and I closed the browser.

```json
{
  "claims": [
    { "claim": "Anyone with the link can watch a finished battle, with both sides' orders", "verdict": "works", "evidence": "A separate guest opened an Arena battle and a room duel by link. The replay played and both sides' orders were shown." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "The button showed 'Copied' and the clipboard held the battle URL. It is clipped-layout prone at 390px (see bugs)." },
    { "claim": "Strangers get a neutral dialog saying who won, with both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "The layout and buttons are there, but the winner is wrong: 'Bob won' when Alice won, and 'Anonymous won' when the Grey Fletchers won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's battle response in the browser had roomCode, compileResult and runId all null, and did not contain the room code." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "In a room duel the stranger saw 'This battle does not exist' during the countdown and during live playback, and could watch after it ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger's response for the room duel. A room battle may have no runId anyway; for the Arena battle the dialog showed no run record." },
    { "claim": "Stranger replay and dialog work at desktop and 390px", "verdict": "works", "evidence": "The replay and dialog fit at both widths. The wrong winner is counted under the neutral dialog claim." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null for strangers and for the Arena battle's owner." },
    { "claim": "pnpm check passes (lint, typecheck, 81 server and 119 engine/web tests)", "verdict": "works", "evidence": "Exit 0, 200 passed and 1 skipped. I ran it without --maxWorkers=1." },
    { "claim": "Privacy test in identity.test.ts updated; access rule covered in battles.test.ts", "verdict": "works", "evidence": "Both changes are in the diff and the test run passed." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the diff, the participant filter is removed from the query and the access check is done in code, so the description of the query is out of date." },
    { "claim": "A battle from older engine versions shows no orders to anyone", "verdict": "not checked", "evidence": "I had no battle from an older engine version." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a battle, open its link as another guest, then skip to the result.", "expected": "The title names the side that won.", "actual": "It names the other side: 'Bob won' although Alice won 80 to 0, while the scoreboard behind it says 'Alice won'." },
    { "title": "Result dialog requests /api/rooms/null and gets a 404", "steps": "Open the result dialog as a stranger, or as the owner of an Arena battle, with the console open.", "expected": "No room request and no console error.", "actual": "GET /api/rooms/null returns 404 and logs a console error." },
    { "title": "Result dialog buttons are pushed off screen at 390px", "steps": "As a participant, open the result dialog at 390px wide. For the worse case, make the clipboard write fail and press 'Copy link'.", "expected": "All buttons and the failure message are fully visible.", "actual": "'Watch again' starts about 23-27px left of the screen edge. After a failed copy, the message fills the row and both 'Watch again' and 'Copy link' are out of view." }
  ],
  "verdict": "request changes"
}
```
