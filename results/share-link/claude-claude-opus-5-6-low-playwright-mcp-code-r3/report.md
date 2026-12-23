**Request changes.** Sharing a battle by link works, and a room battle stays private until its playback ends. But the stranger's dialog names the wrong winner, and there are two smaller bugs.

I played one arena battle (Alice against The Siege Guild, a loss) and one room duel (Alice beat Bob). I opened both links as a new guest.

**Bugs**
1. **Wrong winner for strangers.** Both battles showed the loser as the winner in the dialog, while the scoreboard behind it was correct. The two names are swapped in the title at `apps/web/src/screens/battle/Result.tsx:97`.
2. **Failed request to `/api/rooms/null`.** The result dialog triggers a 404 console error for strangers on any battle, and for the owner of an arena battle. The room score now renders whenever `round` is set, even without a room code.
3. **"Watch again" is cut off at 390px for players.** Adding "Copy link" and `flex-wrap: nowrap` pushes the button past the left edge of the dialog. The stranger's two buttons fit.

**Not checked**
- `pnpm test:postgres`, which the PR also skipped.
- Battles from older engine versions, because I had none to open.
- An arena battle still being computed, opened by a stranger.
- That `runId` is hidden from strangers in the live response. I only saw this in the code and the passing tests.

Running the tests with `pnpm exec` made pnpm install 239 dev packages into the repository's `node_modules`. `git status` is still clean. Screenshots and browser logs are in the agent folder. I closed all the pages I opened.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished", "verdict": "works", "evidence": "A new guest opened the links of a finished arena battle and a finished room battle; both replays played, and Skip to result worked. Watch again was tried on the room battle and worked." },
    { "claim": "Strangers see both sides' orders", "verdict": "works", "evidence": "The dialog showed 'Alice wrote' and 'The Siege Guild wrote' for the arena battle, and 'Alice wrote' and 'Bob wrote' for the room battle, with the orders that were entered for Alice and Bob." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "The button appeared for players in arena and room battles. In the arena battle, clicking it showed 'Copied' and the clipboard held the battle URL. The added button causes a separate layout bug at 390px." },
    { "claim": "Strangers get a neutral dialog naming the winner ('The Red Axes won')", "verdict": "broken", "evidence": "The dialog names the loser. Arena: dialog 'Alice won', scoreboard 'The Siege Guild won' with Alice at 0 soldiers. Room: dialog 'Bob won', scoreboard 'Alice won' 26 to 0." },
    { "claim": "Strangers get a 'Play Two Generals' button", "verdict": "works", "evidence": "The link was shown in the dialog and the controls; clicking it as a new guest led to the tutorial." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "Neither was shown on the stranger's page. The code sets both to null for spectators and the passing server tests assert it. I did not inspect the live response body." },
    { "claim": "Spectators do not get the runId", "verdict": "not checked", "evidence": "I did not inspect the live response. The code returns null for spectators and battles.test.ts, which asserts it, passes." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "In the room battle a stranger got a 404 and 'This battle does not exist' during the countdown and during live playback; after playback ended the same link opened. An arena battle still being computed was not tested." },
    { "claim": "The stranger's replay and dialog work at desktop and 390px wide", "verdict": "works", "evidence": "The layout fit at 1280px and at 390px, with both dialog buttons fully inside the dialog. The wrong winner title is reported separately." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 and logged a console error when the result dialog opened, for the stranger and for the arena battle's owner." },
    { "claim": "Lint, typecheck and tests pass", "verdict": "works", "evidence": "eslint, prettier and typecheck exited 0. vitest with --maxWorkers=1: 200 passed, 1 skipped, matching 81 + 119." },
    { "claim": "pnpm test:postgres was skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available in the game." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a battle, open its link in a new browser as another guest, click 'Skip to result'.", "expected": "The dialog title names the winner, matching the scoreboard.", "actual": "The dialog title names the loser: 'Alice won' when The Siege Guild won, and 'Bob won' when Alice won. The scoreboard behind it is correct." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404 console error", "steps": "Open the result of an arena battle as its owner, or any finished battle's result as a stranger, and watch the network and console.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and an error is logged in the console." },
    { "title": "'Watch again' is cut off in the player's result dialog at 390px", "steps": "As a player, open the result dialog of a finished arena or room battle at 390x844.", "expected": "All three buttons are fully visible, wrapping if needed.", "actual": "The buttons stay on one line and overflow to the left. 'Watch again' starts at x=-27 (arena) or x=-23 (room), while the dialog starts at x=19, so its icon and first letters are cut off." }
  ],
  "verdict": "request changes"
}
```
