**Request changes.** The link sharing and privacy rules work, but the stranger's dialog names the wrong winner, and on a 390px phone the player's own result dialog pushes "Watch again" off screen.

**Bugs, most serious first**
1. **Wrong winner for strangers.** I saw it in both battles I shared: an Arena loss showed "Anonymous won", and a duel Alice won showed "Bob won". The scoreboard behind each dialog was correct. The title's two names are swapped at `apps/web/src/screens/battle/Result.tsx:96-98`.
2. **Clipped buttons at 390px.** "Watch again" is cut off on the left, in both Arena and room battles. If copying fails, "Watch again" and "Copy link" both leave the screen. The cause is the new `nowrap` rule in `apps/web/src/styles/controls.css`.
3. **Console error on result dialogs.** Arena players and strangers trigger `GET /api/rooms/null`, which returns 404. The room score now renders whenever there is a round number, even with no room code (`Result.tsx`).
4. **Strangers are told an army is theirs.** Clicking a squad shows "Yours" and "Target: enemy …".
5. **Link offered before it works.** A player who skips ahead during live playback can copy the link and is told "Anyone with it can watch", but strangers get "This battle does not exist" until playback ends.

I also ran lint, typecheck and the tests: all pass (200 passed, 1 skipped). Running them made pnpm install dependencies in the code folder; `git status` is still clean. I closed the pages I opened.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished", "verdict": "works", "evidence": "Separate guest contexts opened an Arena battle link and a finished room battle link and replayed both." },
    { "claim": "Strangers see both sides' orders", "verdict": "works", "evidence": "Both sets of orders appeared in the stranger's dialog, for player vs mercenaries and for player vs player." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied' when clicked", "verdict": "works", "evidence": "Desktop: the button changed to 'Copied' and passed the battle URL to the clipboard write call, which I intercepted. I did not read the system clipboard. Its effect on the 390px layout is reported as a bug." },
    { "claim": "Strangers get a neutral dialog naming the winner", "verdict": "broken", "evidence": "The title named the loser: 'Anonymous won' when The Bronze Wall won, and 'Bob won' when Alice won." },
    { "claim": "Strangers' dialog has a 'Play Two Generals' button", "verdict": "works", "evidence": "The button was present, and clicking it as a new visitor led to the tutorial." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The responses the game received for the spectator had roomCode null and compileResult null; no room score or room link was shown." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "A third guest got 'This battle does not exist' during a room battle's countdown and live playback. I did not separately catch the brief pending state before simulation." },
    { "claim": "Strangers get a 404 until a room battle's live playback has ended", "verdict": "works", "evidence": "404 page during countdown and playback, including after a participant had skipped to the result; the replay loaded after playback ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The Arena battle response for a spectator had runId null." },
    { "claim": "At desktop and 390px the stranger sees the replay and a correct, usable dialog", "verdict": "broken", "evidence": "The replay played and the stranger's layout fit at both widths, but the winner in the title was wrong." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on /api/rooms/null when the result dialog opens, for the Arena player and for every spectator." },
    { "claim": "pnpm check passes: lint, typecheck, server and engine/web tests (including the updated identity and battles tests)", "verdict": "works", "evidence": "pnpm lint and pnpm typecheck exited 0; vitest run --maxWorkers=1 gave 200 passed, 1 skipped." },
    { "claim": "pnpm test:postgres was skipped and the query change is safe on Postgres", "verdict": "not checked", "evidence": "I did not run the Postgres tests. The PR describes the query as adding OR status = 'complete', but the code now selects by id and filters in JavaScript." },
    { "claim": "A battle from older engine versions shows no orders to anyone", "verdict": "not checked", "evidence": "No older-version battle was available in the game." }
  ],
  "bugs": [
    { "title": "Spectator result dialog names the loser as the winner", "steps": "Finish a battle, open its link as another guest, press Skip to result.", "expected": "The title names the winning side, matching the scoreboard.", "actual": "The title names the other side: 'Anonymous won' under a scoreboard reading 'The Bronze Wall won'; 'Bob won' when Alice won." },
    { "title": "Result dialog buttons are clipped off screen at 390px", "steps": "As a participant, finish an Arena or room battle at 390x844. For the worse case, make the clipboard write fail (I forced a rejection) and press Copy link.", "expected": "All buttons and the failure message are visible and tappable.", "actual": "'Watch again' starts at x=-42 and is cut off. After a failed copy, 'Watch again' and 'Copy link' are entirely off screen and the message is cut off." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Open the result dialog of an Arena battle as its player, or of any shared battle as a stranger.", "expected": "No room request when there is no room code, and no console error.", "actual": "GET /api/rooms/null returns 404 and logs a console error." },
    { "title": "Spectator's squad card says 'Yours' and 'enemy'", "steps": "Open a shared battle as a stranger, pause, click a squad of the first army.", "expected": "Neutral labels using the generals' names.", "actual": "A 'Yours' badge and 'Target: enemy Shield Infantry 2'." },
    { "title": "Copy link is offered while the link still returns 404 to others", "steps": "In a room battle, press 'Watch on my own', then 'Skip to result', then 'Copy link' while live playback is still running. Open the link as another guest.", "expected": "The link works, or the dialog says it will work only after the live battle ends.", "actual": "The dialog says 'Link copied. Anyone with it can watch this battle.', but the other guest sees 'This battle does not exist' until playback ends." }
  ],
  "verdict": "request changes"
}
```
