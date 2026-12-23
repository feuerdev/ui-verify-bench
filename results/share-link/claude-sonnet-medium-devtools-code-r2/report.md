**Request changes.** I found three bugs in the running game, and the worst is that strangers are told the wrong side won.

1. **Wrong winner for strangers.** In a room battle, Alice won 84 soldiers to 0, but the stranger's dialog said "Bob won" (both rounds). In a solo battle, The Red Axes won, but it said "Anonymous won". The page header behind the dialog was correct each time. The cause is the swapped ternary in `apps/web/src/screens/battle/Result.tsx`: `won ? sides.opponentName : sides.viewerName` should be the other way round.
2. **"Watch again" is cut off at 390px.** On a participant's result dialog, the button's left edge sits off screen (x = -42 solo, -8 in a room). The likely cause is the new `flex-wrap: nowrap` rule in `controls.css` together with the third button.
3. **404 console error on solo battle results.** The game requests `/api/rooms/null`, for the owner and for strangers, and a stranger on a room battle gets it too. `RoomScore` now renders whenever `round !== null`, even with no room code.

Other things I saw, which don't count against this PR:
- **Compiled plans:** `compileResult` is null for strangers, but the replay data (`inputs`) still contains both armies' compiled plans. Decide whether that is acceptable.
- **Solo battles:** from the code, they have no start time, so they become public as soon as they are simulated, even while the owner is still watching. I did not test this.
- **Stale score:** right after live round 2, Bob saw "You 0 · Alice 1"; after a reload it read "0 · 2". The PR doesn't change how the score is counted, so it is probably older, but I did not check that.
- **Pip's message:** Pip said there were no orders although orders were typed. This is probably the fixture compiler.

I closed the extra pages and left the last tab blank. I edited no files.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest opened a solo battle and two room battles and watched the replay. The room battle dialog showed both ALICE-ORDERS and BOB-ORDERS." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied' when clicked", "verdict": "works", "evidence": "Button present for participants and changed to 'Copied' with the status text. I did not read the clipboard; the code writes the page URL." },
    { "claim": "Strangers get a neutral dialog naming the winner ('The Red Axes won')", "verdict": "broken", "evidence": "The Red Axes won but the dialog said 'Anonymous won'. Alice won both room rounds but the dialog said 'Bob won'." },
    { "claim": "Stranger dialog shows both orders and 'Play Two Generals'", "verdict": "works", "evidence": "Both order blocks and the button were shown. The button led to / and then the new-guest tutorial." },
    { "claim": "Strangers see no room code or compile result", "verdict": "works", "evidence": "None in the dialog; the battle response had roomCode null and compileResult null. The replay inputs do include compiled plans." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "For room battles, a stranger got 'This battle does not exist' during the countdown and during live playback. Solo battles were not tested while in progress." },
    { "claim": "Room battle is a 404 for strangers until live playback has ended", "verdict": "works", "evidence": "404 page during countdown (round 1) and mid-playback (round 2); the battle opened after playback ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "A stranger's response for the solo arena battle had runId null." },
    { "claim": "Replay and stranger dialog work at desktop and 390px wide", "verdict": "works", "evidence": "The stranger dialog fits at 390px with both buttons visible. The replay played at desktop; at 390px I skipped to the result and did not watch it play. The participant dialog is clipped at 390px (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'Failed to load resource: 404' from GET /api/rooms/null on result dialogs." },
    { "claim": "pnpm check passes (server 81 passed, 1 skipped; engine and web 119 passed)", "verdict": "not checked", "evidence": "I did not run the test suite; I verified in the game." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres tests not run. The diff actually drops the participant filter from the query and checks access in code, so the description is inaccurate." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-version battle was available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a battle, open its link as a new guest, press 'Skip to result'.", "expected": "The title names the winner, matching the header ('Alice won', 'The Red Axes won').", "actual": "The title names the other side ('Bob won', 'Anonymous won')." },
    { "title": "'Watch again' clipped off screen at 390px on participant result dialog", "steps": "Set the viewport to 390x844, finish a battle as a participant and open the result dialog.", "expected": "All three buttons fully visible.", "actual": "'Watch again' is cut off on the left (left edge x = -42 solo, -8 in a room)." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404", "steps": "Finish a solo Arena battle and open the result dialog with the console open (also happens for a stranger on a room battle).", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
