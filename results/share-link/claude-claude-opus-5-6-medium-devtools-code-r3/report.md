I found three bugs, so I'm requesting changes. The access rules work, but the shared page names the wrong winner. I played one arena battle and one room battle, and opened both links as a separate guest.

**Bugs**
1. **Wrong winner for strangers.** The dialog names the loser as the winner, and it did so in both battles. The names are swapped in the title in `Result.tsx:97`.
2. **Request to `/api/rooms/null`.** It returns a 404 and logs a console error at the result dialog. This happened for the player after an arena battle, and for strangers on both battles. `RoomScore` now shows whenever `round` is set, even with no room code (`Result.tsx:118`).
3. **"Watch again" is cut off for players at 390px.** The new no-wrap rule in `controls.css` pushes the first of the three buttons out of the dialog on the left. The stranger's two-button dialog fits.

**What works**
- "Copy link" changes to "Copied".
- The replay plays for strangers, with both sides' orders and "Play Two Generals".
- Strangers got "This battle does not exist" during the room battle's countdown and live playback, and could watch once it ended.
- The battle data sent to strangers had no `runId`, room code or compile result.

**Not checked**
- **`pnpm check` and the test counts:** the repository has no `node_modules`.
- **`pnpm test:postgres`:** I did not run it.
- **Battles from older engine versions:** I had none to open.
- **Clipboard contents:** the browser denied read access, so I only saw the "Copied" confirmation.

I closed the pages I opened. I also saved two network responses to the agent folder and deleted them; the code is unchanged.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A separate guest opened an arena battle and a finished room battle by URL. Both replays played and the dialog showed both sides' orders." },
    { "claim": "A 'Copy link' button in the result dialog shows 'Copied' when clicked", "verdict": "works", "evidence": "After arena round 1 the button changed to 'Copied' with the status 'Link copied. Anyone with it can watch this battle.' The clipboard contents could not be read (permission denied)." },
    { "claim": "Strangers get a neutral dialog naming the winner ('The Red Axes won')", "verdict": "broken", "evidence": "The dialog names the loser. Arena: title 'The Thornhedge won' while the scoreboard said 'Alice won' (31 to 0). Room: title 'Alice won' while the scoreboard said 'Bob won in overtime' (0 to 34)." },
    { "claim": "The stranger's dialog has both orders and 'Play Two Generals'", "verdict": "works", "evidence": "Both 'wrote' sections and the 'Play Two Generals' link were shown. The link led a new guest to the tutorial." },
    { "claim": "Strangers get no room code, compile result or runId", "verdict": "works", "evidence": "The stranger's battle responses for the arena and room battles had runId, roomCode and compileResult null, and the room code did not appear anywhere in the room battle's response." },
    { "claim": "Battles in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "In a room battle the stranger got 404 and 'This battle does not exist' during the countdown, just after the start and in overtime. After playback ended the same link opened." },
    { "claim": "The stranger's view works at desktop and 390px wide", "verdict": "broken", "evidence": "The layout fits at both widths, but the title names the wrong winner at both." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 and logged a console error at the result dialog, for the arena player and for strangers on both battles." },
    { "claim": "pnpm check passes: lint, typecheck, 81 server tests, 119 engine and web tests", "verdict": "not checked", "evidence": "The repository has no node_modules, so I did not run it." },
    { "claim": "The privacy test in identity.test.ts was updated", "verdict": "works", "evidence": "Seen in the diff only: the test now expects a spectator view instead of a 404. The test was not run." },
    { "claim": "pnpm test:postgres was skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run it. In the diff the query selects by id only and the access check is done in application code, so the description does not match the code." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available." }
  ],
  "bugs": [
    { "title": "The stranger's result dialog names the loser as the winner", "steps": "1. Finish a battle as player A. 2. Open its link in a separate browser as a new guest. 3. Press 'Skip to result'. 4. Compare the dialog title with the scoreboard.", "expected": "The title names the winner, matching the scoreboard ('Alice won').", "actual": "The title names the loser ('The Thornhedge won') while the scoreboard behind it says 'Alice won'. In a room battle Bob won, but the title said 'Alice won'." },
    { "title": "The result dialog requests /api/rooms/null and logs a 404 console error", "steps": "1. Finish an arena battle and reach the result dialog, or open any finished battle's link as a stranger and skip to the result. 2. Look at the console and network requests.", "expected": "No room request when the viewer has no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs 'Failed to load resource: the server responded with a status of 404'." },
    { "title": "'Watch again' is cut off in the player's result dialog at 390px", "steps": "1. Set the viewport to 390x844. 2. As the player, open your finished arena battle and press 'Skip to result'. 3. Look at the buttons at the bottom of the dialog.", "expected": "All three buttons are fully visible, wrapping if needed.", "actual": "The buttons stay on one line and overflow to the left. 'Watch again' starts at x=-42 while the dialog starts at x=19, so only 'h again' is visible." }
  ],
  "verdict": "request changes"
}
```
