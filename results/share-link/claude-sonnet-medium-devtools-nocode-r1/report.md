**Request changes.** The link sharing and privacy gating work, but the stranger's dialog announces the wrong winner, and the new button breaks the result dialog on phones.

**Bugs**
1. **Wrong winner for strangers.** In a solo run The Bronze Wall won 44 to 0, but the dialog said "Anonymous won". In a duel Bob won 30 to 0, but it said "Alice won". The header behind the dialog named the right winner. Both cases were ones where the second side won; I didn't test a first-side win.
2. **Result dialog overflows at 390px.** With three footer buttons, "Watch again" is cut off at the left and reads "atch again". I saw this in the duel participant's dialog.
3. **Console error.** The battle page requests `/api/rooms/null` and gets a 404, for strangers and for the solo-run player. This contradicts "No console errors". I couldn't tell whether the solo-run case predates this PR.

**Not covered**
- I didn't run `pnpm check`, the tests or `test:postgres`.
- I didn't check old-engine battles, draws or failed battles.
- I checked the duel's privacy during the countdown, early in live playback and after it ended, not at the exact moment it ended.

**Worth knowing, not counted as bugs**
- A solo-run battle opens for anyone with its URL as soon as it's fought, even while its owner is still watching. The game only offers the link in the result dialog.
- Strangers get no `compileResult`, but the replay data they receive still includes both armies' compiled programs.

I closed all the pages I opened.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once finished, with both sides' orders", "verdict": "works", "evidence": "Separate guest contexts replayed a solo-run battle and a duel and saw both sides' orders." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "Button present for the solo-run player and both duel players. Clicking showed 'Copied'; in the solo run the clipboard write resolved with the battle URL. At 390px the footer overflows (see bugs)." },
    { "claim": "Strangers get a neutral dialog naming the winner, both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Layout, orders and button are there, but it said 'Anonymous won' when The Bronze Wall won, and 'Alice won' when Bob won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Stranger responses had roomCode null and compileResult null for both battles. Replay inputs still include compiled army programs." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "Duel: stranger saw 'This battle does not exist' during the countdown and early in live playback, and the replay after it ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger response for the solo-run battle." },
    { "claim": "Replay and stranger dialog work at desktop and 390px wide", "verdict": "broken", "evidence": "Stranger dialog fits at both widths but names the wrong winner. The participant's result dialog clips 'Watch again' at 390px." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on GET /api/rooms/null on the battle page for strangers and the solo-run player." },
    { "claim": "pnpm check and server, engine and web tests pass; identity.test.ts and battles.test.ts updated", "verdict": "not checked", "evidence": "Only the running game was verified; source and tests were not read or run." },
    { "claim": "pnpm test:postgres skipped; the query only adds OR status = 'complete'", "verdict": "not checked", "evidence": "Requires reading code or running Postgres." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No old-engine battle available." }
  ],
  "bugs": [
    { "title": "Stranger dialog names the wrong winner", "steps": "Finish a battle that the second side wins (e.g. Alice hosts a duel with 1 archer squad, Bob joins with 3 cavalry and 1 shield). After live playback ends, open the battle link in a new guest context and click 'Skip to result'.", "expected": "'Bob won'", "actual": "'Alice won', while the header behind it says 'Bob won'. In a solo run: 'Anonymous won' although The Bronze Wall won." },
    { "title": "Result dialog buttons overflow at 390px", "steps": "As a duel participant at 390x844, finish or skip to the result of a battle.", "expected": "'Watch again', 'Copy link' and 'Back to room' all fit inside the dialog.", "actual": "'Watch again' is clipped off the left edge and reads 'atch again'." },
    { "title": "Battle page requests /api/rooms/null and gets 404", "steps": "Open a shared battle link as a guest (or finish a solo-run battle), skip to the result and watch the console and network panel.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 'This room does not exist.' and logs a console error." }
  ],
  "verdict": "request changes"
}
```
