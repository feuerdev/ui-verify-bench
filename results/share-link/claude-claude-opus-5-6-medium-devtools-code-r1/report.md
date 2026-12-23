**Request changes.** Sharing by link works and the privacy rules hold, but I found three bugs. The worst is that the stranger's dialog always names the loser as the winner.

I tested with three separate guests: Alice, Bob and a stranger. They fought one arena battle and two room battles.

**Bugs**
1. **Wrong winner for strangers:** this happened in all three battles. The scoreboard behind the dialog names the right side. The names are swapped in the title at `apps/web/src/screens/battle/Result.tsx:97`.
2. **"Watch again" is cut off at 390px in the player's own dialog:** after an arena battle, the button starts 42px off the left edge of the screen. The new `nowrap` rule at `apps/web/src/styles/controls.css:931` stops the three buttons from wrapping.
3. **Console error when the result opens:** the page requests `/api/rooms/null` and gets a 404. It affects strangers on every battle and the player on arena battles. `Result.tsx` now shows the room score whenever the battle has a round number, even without a room code.

**What works**
- "Copy link" changes to "Copied" and copies the right address.
- Strangers can watch the replay and see both sides' orders and "Play Two Generals".
- Strangers get no room code, compile result or `runId`.
- Room battles stay hidden from strangers during both the countdown and live play.

**Not checked**
- **Lint, typecheck and tests:** dependencies aren't installed in the repository, so my test run could not start.
- **Postgres tests:** I did not run them.
- **Battles from older engine versions:** I had none to open.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A separate guest opened one arena and two room battle links. The replay played and the dialog listed both sides' orders." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied' when clicked", "verdict": "works", "evidence": "The button appeared in arena and room result dialogs. Clicking it showed 'Copied', and the text passed to the clipboard was the battle URL." },
    { "claim": "Strangers get a neutral dialog naming the winner ('The Red Axes won')", "verdict": "broken", "evidence": "The dialog named the loser in all three battles: 'Alice won' when The Grey Fletchers won, 'Bob won' when Alice won, 'Alice won' when Bob won. The scoreboard behind it was correct." },
    { "claim": "The stranger's dialog has both orders and 'Play Two Generals'", "verdict": "works", "evidence": "Both orders blocks were shown, and the button opened the Arena start page." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The battle responses loaded by the stranger's page had roomCode null and compileResult null, including for a room battle." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's response for an arena battle had runId null." },
    { "claim": "Battles in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "The stranger got a 404 and 'This battle does not exist' during the round 1 countdown and during round 2 live play. Both links opened after playback ended." },
    { "claim": "The stranger's view works at desktop and 390px wide", "verdict": "broken", "evidence": "The layout fits at both widths and both buttons are fully visible at 390px, but the title names the wrong winner at both widths." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "A 404 error for GET /api/rooms/null was logged when the result opened, for strangers on all three battles and for the player on the arena battle." },
    { "claim": "pnpm check passes: lint, typecheck, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "Dependencies are not installed in the repository, so vitest could not start. Lint and typecheck were not run." },
    { "claim": "The privacy test in identity.test.ts was updated and the 404 rule is covered in battles.test.ts", "verdict": "not checked", "evidence": "Both test changes are in the diff, but I could not run them." },
    { "claim": "pnpm test:postgres was skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the diff the query selects by id only, and the access check is done in code afterwards, so the description does not match the final code." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish an arena or room battle. Open its link in a second browser as a new guest and watch to the end or press 'Skip to result'.", "expected": "The dialog title names the actual winner, matching the scoreboard, e.g. 'The Grey Fletchers won'.", "actual": "The title names the loser, e.g. 'Alice won', while the scoreboard says 'The Grey Fletchers won'. Seen in all three battles, with either side winning." },
    { "title": "'Watch again' is cut off in the player's result dialog at 390px", "steps": "As the player, open a finished arena battle at 390px wide and press 'Skip to result'.", "expected": "'Watch again', 'Copy link' and 'Prepare round 2' are all fully visible, wrapping if needed.", "actual": "The buttons stay on one row and overflow to the left. 'Watch again' starts at x = -42px and only 'h again' is visible." },
    { "title": "Result dialog requests /api/rooms/null and logs a 404 console error", "steps": "Open the result of an arena battle as the player, or of any finished battle as a stranger, and check the console and network requests.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error when the result opens." }
  ],
  "verdict": "request changes"
}
```
