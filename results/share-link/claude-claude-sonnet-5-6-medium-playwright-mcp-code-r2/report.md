I recommend requesting changes: I found three bugs, and the worst is that strangers are told the wrong side won.

1. **Wrong winner for strangers:** this happened in both battles I watched as a stranger. The arena dialog said "The Iron Lances won" when Alice had won, and the room dialog said "Alice won" when Bob had won. The header behind each dialog was correct. The title condition at `apps/web/src/screens/battle/Result.tsx:96-97` is reversed.
2. **Buttons pushed off phone screens:** for players, "Watch again" is cut off at 390px and pushed off the dialog at 320px. If copying fails at 390px, both "Watch again" and "Copy link" disappear. The likely cause is the new `nowrap` rule in `controls.css`.
3. **Failing request and console error:** the game requests `/api/rooms/null` and gets a 404. I saw this for the arena player and the stranger. `Result.tsx:118-119` now shows the room score for any battle with a round number, including ones with no room code.

One thing to decide, which I haven't counted as a bug: a stranger with the link can watch an **arena** battle, orders included, while its owner is still watching the replay. Room battles stayed hidden until playback ended. The stranger would need the link that early, and the owner can only get it from the address bar at that point.

I didn't run `pnpm check` or the Postgres tests, and I didn't try a battle from an older engine version. I made the copy failure happen by overriding the clipboard function in the page. Screenshots are in the `agent` folder, and I closed the browser.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A new guest opened an arena link and a room link; the replay loaded and both sides' orders were shown." },
    { "claim": "A 'Copy link' button sits in the result dialog; clicking it shows 'Copied'", "verdict": "works", "evidence": "After Alice's arena battle the button changed to 'Copied' and the clipboard held the battle URL. The button is also in room result dialogs. Layout problems at narrow widths are listed under bugs." },
    { "claim": "Strangers get a neutral dialog naming the winner ('The Red Axes won')", "verdict": "broken", "evidence": "The title names the loser: 'The Iron Lances won' when Alice won, and 'Alice won' when Bob won." },
    { "claim": "The stranger dialog shows both orders and 'Play Two Generals'", "verdict": "works", "evidence": "Both 'wrote' blocks and the button were present. The button led a new guest to /tutorial." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "No room code or compile result appeared in the stranger's UI. The arena response the page loaded had roomCode null and compileResult null. I did not inspect the room battle's response body." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "For a room battle the stranger got 'This battle does not exist' during the countdown (404) and during live playback. Caveat: an arena battle was visible to a stranger while its owner was still watching the replay." },
    { "claim": "Room battles return 404 to strangers until live playback has ended", "verdict": "works", "evidence": "Hidden during countdown and live playback, visible after it ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The arena battle response loaded by the stranger's page had runId null." },
    { "claim": "Stranger replay plays", "verdict": "works", "evidence": "The replay played on load and again after 'Watch again'." },
    { "claim": "Stranger dialog works at desktop and 390px wide", "verdict": "works", "evidence": "Screenshots at 1280px and 390px showed the dialog and both buttons fitting. The wrong title is covered above. The player's dialog does not fit at 390px (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null logged as a console error for the arena player and for a stranger." },
    { "claim": "pnpm check passes (server 81 passed, 1 skipped; engine and web 119 passed)", "verdict": "not checked", "evidence": "I did not run the test suite." },
    { "claim": "Postgres query only adds an OR status = 'complete' (test:postgres skipped)", "verdict": "not checked", "evidence": "Postgres tests were not run. The diff actually moves the participant and status check out of the query into code, so the description is inaccurate." },
    { "claim": "A battle from older engine versions shows no orders to anyone", "verdict": "not checked", "evidence": "No older-version battle was available." }
  ],
  "bugs": [
    { "title": "Spectator result dialog names the loser as the winner", "steps": "Finish a battle, open its link as another guest and wait for the result dialog.", "expected": "The title names the winner, matching the header.", "actual": "The title names the loser. Seen in an arena battle and a room battle." },
    { "title": "Result dialog buttons overflow off narrow screens", "steps": "As a player, open a finished battle's result dialog at 390px or 320px wide. For the worst case, make the clipboard write fail and press Copy link at 390px.", "expected": "All buttons and the failure message fit inside the dialog.", "actual": "At 390px 'Watch again' is cut off, and at 320px it is pushed off the dialog. With the copy-failure message at 390px, 'Watch again' and 'Copy link' are both off screen." },
    { "title": "Arena result dialog requests /api/rooms/null", "steps": "Finish an arena battle, or open one as a stranger, and watch the console when the result dialog appears.", "expected": "No room request for a battle without a room, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
