**Request changes.** I found three bugs. The worst is that a stranger's result dialog names the loser as the winner.

1. **Wrong winner for strangers.** It happened in both battles I opened as a stranger. In the arena battle the header said "The Grey Fletchers won" and the dialog said "Anonymous won". In the room battle the header said "Alice won on a tiebreak" and the dialog said "Bob won". The cause is the swapped ternary at `apps/web/src/screens/battle/Result.tsx:96`.
2. **"Watch again" is cut off at 390px.** With "Copy link" added, the three buttons no longer fit and the left one runs off the dialog. The new `nowrap` rule in `controls.css` stops them wrapping.
3. **404 on `/api/rooms/null`.** It logs a console error for the arena player and for strangers. `Result.tsx` now shows the room score whenever `round !== null`, even without a room code.

**What works:** copying the link, the replay for a second guest, and both sides' orders. A room battle also stayed private during its countdown and live playback.

**One thing to decide:** an arena battle's link worked for a stranger while the owner's replay was still playing. The server has already finished that battle, so I did not count it as a bug.

I did not run `pnpm check` or any tests.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "New guests opened an arena link and a room link, got the replay, and saw both sides' orders." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "Clicking it changed the label to 'Copied', with the status 'Link copied. Anyone with it can watch this battle.' I did not read the clipboard contents." },
    { "claim": "Strangers get a neutral dialog naming the winner, both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Orders and button are shown, but the title names the loser: 'Anonymous won' when The Grey Fletchers won, and 'Bob won' when Alice won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Neither is shown in the UI. The page's own battle response for a stranger had roomCode null and compileResult null." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "A room battle showed 'This battle does not exist' to a stranger during the countdown and live playback. An arena link was viewable while the owner's replay was still playing." },
    { "claim": "A room battle returns 404 to strangers until live playback has ended", "verdict": "works", "evidence": "The stranger was blocked during the countdown and while live, and could watch afterwards. I saw the 'does not exist' page, not the status code itself." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The page's own battle response for a stranger had runId null (checked on the room battle only, which has no arena run, so this is weak evidence)." },
    { "claim": "Second browser: replay and dialog work at desktop and 390px wide", "verdict": "broken", "evidence": "The layout fits at both widths for the stranger, but the dialog names the wrong winner." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null for the arena player and for strangers. The room participant I checked had none." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed and 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "The privacy test in identity.test.ts was updated for the new rule", "verdict": "not checked", "evidence": "The commit changes the file, but I did not review or run the test." },
    { "claim": "pnpm test:postgres skipped; the query only adds OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres tests were not run. In the code, findBattle now selects by id and filters in JavaScript, so the description of the query is not accurate." },
    { "claim": "A battle from older engine versions shows no orders to anyone", "verdict": "not checked", "evidence": "No older-version battle was available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a battle, open its link as a new guest, then skip to the result.", "expected": "The title names the winner, matching the header.", "actual": "The title names the other side: 'Anonymous won' under the header 'The Grey Fletchers won', and 'Bob won' under 'Alice won on a tiebreak'." },
    { "title": "'Watch again' is clipped in the result dialog at 390px", "steps": "As a participant, finish an arena or room battle and view the result dialog at 390x800.", "expected": "All three buttons are fully visible.", "actual": "'Watch again' runs off the left edge and reads 'atch again'." },
    { "title": "Result dialog requests /api/rooms/null and gets a 404", "steps": "Finish an arena battle, or open any finished battle as a stranger, and watch the console.", "expected": "No room request and no console errors.", "actual": "'Failed to load resource: 404' for /api/rooms/null." }
  ],
  "verdict": "request changes"
}
```
