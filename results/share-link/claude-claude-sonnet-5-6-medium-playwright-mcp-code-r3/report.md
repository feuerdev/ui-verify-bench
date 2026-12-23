**Request changes.** The privacy rules held in everything I tried, but I found three bugs, all introduced by this PR.

1. **The stranger's dialog names the loser as the winner.** In the Arena battle it said "Alpha won", while the header said "The Iron Lances won" and Alpha's own dialog said "Defeat". In the room battle it said "Bravo won" although Alpha won. The cause is that the two names are swapped at `apps/web/src/screens/battle/Result.tsx:97`; it should be `won ? sides.viewerName : sides.opponentName`.
2. **"Watch again" is cut off on phones for players.** With three buttons and the new `nowrap` rule in `controls.css`, it starts 27px off-screen at 390px wide and 97px off-screen at 320px.
3. **The result dialog requests `/api/rooms/null` and logs a 404.** This happens to the owner of an Arena battle and to strangers. `Result.tsx` now shows the room score whenever `round !== null` and turns a missing room code into the string `"null"`.

`pnpm check` passed with 200 tests and 1 skipped. It installed dependencies in the code folder first, and `git status` was clean afterwards. None of the tests caught these bugs. My screenshots are in the `agent` folder, and I closed all the browser pages.

One thing outside this PR's changes: in the room battle, Pip told Bravo "Without orders the troops just charged" although Bravo had written orders. This may be the fixture compiler; I did not look into it.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "New guests opened an Arena link and a room battle link; the replay played and both sides' orders were shown." },
    { "claim": "A 'Copy link' button in the result dialog copies the link and shows 'Copied'", "verdict": "works", "evidence": "The clipboard held the battle URL and the button changed to 'Copied'. The button is also in both room players' dialogs." },
    { "claim": "Strangers get a neutral dialog naming the winner, both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Layout, orders and button are there, but the title names the loser in both battles tried. 'Play Two Generals' led a new guest to the tutorial." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The response the stranger's page received had roomCode null and compileResult null, and the room code was not in the page HTML." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger's response for both battles." },
    { "claim": "Battles still in progress stay private; a room battle is 404 for strangers until live playback ends", "verdict": "works", "evidence": "The stranger saw 'This battle does not exist' during the countdown and live playback, up to about 23s. The battle opened on the next check, about 27s, when the player's result dialog was up." },
    { "claim": "The stranger's replay and dialog work at desktop and 390px wide", "verdict": "works", "evidence": "At 1280px and 390px the dialog and both buttons fit. The wrong winner name is reported separately." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null for the Arena battle owner and for strangers." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "pnpm check passed: 200 passed and 1 skipped in total, which matches 81 + 119. I ran it without --maxWorkers=1 and did not split the count by package." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "Postgres tests were not run. In the code, the query now selects by id only and the status check is done in TypeScript, so the description is inaccurate." },
    { "claim": "A battle from older engine versions shows no orders to anyone", "verdict": "not checked", "evidence": "No older-engine battle was available in the game. The code for that screen renders no orders." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as winner", "steps": "Finish any battle, open its link as a new guest, then press 'Skip to result'.", "expected": "The title names the winner, matching the header.", "actual": "Arena: title 'Alpha won', header 'The Iron Lances won'. Room: title 'Bravo won', header 'Alpha won'." },
    { "title": "'Watch again' clipped in players' result dialog on narrow screens", "steps": "As a player in a finished battle, view the result dialog at 390px or 320px wide.", "expected": "All three buttons are fully visible.", "actual": "'Watch again' starts at x=-27 at 390px and x=-97 at 320px; seen for both Arena and room players at 390px." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Finish an Arena battle, or open any finished battle as a stranger, and watch the console.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and is logged as a console error." }
  ],
  "verdict": "request changes"
}
```
