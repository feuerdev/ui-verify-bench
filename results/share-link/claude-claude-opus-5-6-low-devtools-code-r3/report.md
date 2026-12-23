**Request changes.** Sharing and its privacy rules work, but strangers are told the wrong army won. I found two smaller bugs as well. I played one arena battle and one room battle, then opened both links as a separate guest.

**Bugs**
1. **Wrong winner for strangers:** the dialog names the loser in both battles. For example, it said "Cleo won" while the scoreboard behind it said "Bob won". The two names are swapped in the title in `apps/web/src/screens/battle/Result.tsx`.
2. **Failed request and console error:** the result dialog requests `/api/rooms/null` and gets a 404. This happens for the owner of an arena battle and for strangers on any battle. `RoomScore` now shows whenever `battle.round !== null`, not only when there is a room code.
3. **"Watch again" cut off on phones:** at 390px wide, the arena owner's button starts 42px off the left edge of the screen, and the dialog can't scroll to it. The new `nowrap` rule in `controls.css` leaves no room for three buttons.

**What works**
- "Copy link" changes to "Copied".
- Strangers can watch the replay, see both sides' orders and use "Play Two Generals".
- A room battle's link showed "This battle does not exist" during live playback, then opened once playback had ended.
- For the room battle, the data sent to the stranger had no room code, compile result or run ID.

**Also seen:** the losing player's room score briefly read 0–0 before correcting to 0–1. I didn't count it as a bug, because I didn't check whether it happened before this pull request.

**Not checked**
- **Automated tests:** dependencies aren't installed in the repository copy, so I couldn't run `pnpm check` or the Postgres tests.
- **Battles from older engine versions:** I had none to open.
- **Clipboard contents:** I saw the "Copied" confirmation but didn't read the clipboard.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A separate guest opened a finished arena battle and a finished room battle. Both replays played and both sides' orders were shown." },
    { "claim": "A Copy link button sits in the result dialog and shows Copied when clicked", "verdict": "works", "evidence": "The button appeared in the arena and room result dialogs. Clicking it in the arena dialog changed it to 'Copied' with the status 'Link copied. Anyone with it can watch this battle.' Clipboard contents were not read." },
    { "claim": "Strangers get a neutral dialog naming the winner", "verdict": "broken", "evidence": "The dialog named the loser both times: 'Anonymous won' while the scoreboard said 'The Siege Guild won', and 'Cleo won' while the scoreboard said 'Bob won'." },
    { "claim": "Strangers see both orders and Play Two Generals", "verdict": "works", "evidence": "Both orders and the link were shown. Clicking the link as a new guest led to the tutorial." },
    { "claim": "Strangers get no room code, compile result or runId", "verdict": "works", "evidence": "The room battle response for the stranger had roomCode null, compileResult null and runId null, and the dialog showed none of them. The arena response body was not readable, so runId was not confirmed on an arena battle." },
    { "claim": "Battles in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "The stranger got a 404 and 'This battle does not exist' while the room battle was live. After playback ended the same link opened the replay." },
    { "claim": "The stranger's view works at desktop and 390px wide", "verdict": "broken", "evidence": "The replay and dialog layout fit at both sizes, but the dialog title named the wrong winner at both sizes." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "A 404 for GET /api/rooms/null was logged when the result dialog opened, for the arena owner and for strangers on arena and room battles." },
    { "claim": "pnpm check passes (lint, typecheck, server, engine and web tests)", "verdict": "not checked", "evidence": "Dependencies are not installed in the repository copy, so the checks were not run." },
    { "claim": "The privacy test in identity.test.ts was updated and the 404 rule is covered in battles.test.ts", "verdict": "not checked", "evidence": "Both changes are in the diff, but the tests were not run." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "1. Finish an arena or room battle. 2. Open its link as another guest once playback has ended. 3. Press 'Skip to result'. 4. Compare the dialog title with the scoreboard.", "expected": "The dialog names the army that won, matching the scoreboard ('Bob won').", "actual": "The dialog names the loser ('Cleo won') while the scoreboard says 'Bob won'. The same happened on the arena battle. The names are swapped in the title in Result.tsx." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404 console error", "steps": "1. Finish an arena battle as its owner, or open any finished battle's link as a stranger. 2. Let the result dialog open. 3. Check the network requests and console.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and is logged as a console error. RoomScore is shown whenever battle.round is not null." },
    { "title": "Watch again is cut off in the owner's result dialog at 390px", "steps": "1. Set the viewport to 390px wide. 2. Finish an arena battle as its owner. 3. Look at the buttons in the result dialog.", "expected": "Watch again, Copy link and Prepare round 2 are all fully visible.", "actual": "The buttons stay on one line and overflow to the left. Watch again starts at x = -42px, shows only 'h again', and cannot be scrolled into view." }
  ],
  "verdict": "request changes"
}
```
