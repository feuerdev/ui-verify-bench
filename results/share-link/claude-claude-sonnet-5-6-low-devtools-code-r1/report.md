**Request changes.** Sharing and privacy mostly work, but I found three bugs in the running game.

1. **The stranger's dialog names the loser.** In a friend battle Alice won 56–0, the page header said "Alice won" and the dialog said **"Bob won"**. In an arena battle the header said "The Red Axes won" and the dialog said **"Anonymous won"**. The cause is the swapped ternary in `apps/web/src/screens/battle/Result.tsx`: it should be `won ? sides.viewerName : sides.opponentName`.
2. **"Watch again" is cut off at 390px.** In the player's result dialog the three buttons don't fit, and the label reads "atch again". The new `flex-wrap: nowrap` rule in `controls.css` causes this.
3. **`GET /api/rooms/null` returns 404, with a console error.** It happens for strangers on a friend battle, and in arena result dialogs for both the player and strangers. The score block is now shown whenever `battle.round !== null`, but arena battles and strangers have no room code. Restoring the `battle.roomCode &&` condition fixes it.

Lint and typecheck pass, and the tests show 200 passed and 1 skipped, which matches 81 + 119. Running them made pnpm install dependencies first; `git status` stayed clean.

**Not checked:**
- `pnpm test:postgres`.
- Battles from older engine versions.
- What "Copy link" actually put on the clipboard. I only saw "Copied" and opened the same URL by hand.
- A stranger opening the link during live playback. I only tried during the countdown.

I closed the three game pages I opened.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A third guest watched a finished friend battle and saw Alice's and Bob's orders; another guest watched a finished arena battle and saw both sides' orders." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "Button changed to 'Copied' with status 'Link copied. Anyone with it can watch this battle.' Clipboard contents were not read." },
    { "claim": "Strangers get a neutral dialog naming the winner, both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Orders and 'Play Two Generals' are shown, but the title names the loser: 'Bob won' when Alice won, 'Anonymous won' when The Red Axes won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's battle response for a friend battle had roomCode null and compileResult null." },
    { "claim": "Battles still in progress stay private; strangers get 404 until live playback has ended", "verdict": "works", "evidence": "During the countdown a stranger got 'This battle does not exist' (404). Mid-playback was not tried." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's friend-battle response had runId null. The arena battle response body was not inspected." },
    { "claim": "Replay plays for a second browser at desktop and 390px wide", "verdict": "works", "evidence": "Replay played and reached the result at desktop width; at 390px the stranger skipped to the result and the dialog fit." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 console errors from GET /api/rooms/null for strangers and in arena result dialogs." },
    { "claim": "Lint and typecheck pass; server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "Lint and typecheck passed; vitest run showed 200 passed, 1 skipped." },
    { "claim": "pnpm test:postgres skipped; the query change is safe", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-version battle was available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as winner", "steps": "Finish a friend or arena battle, open its link as another guest, let the replay end.", "expected": "Title names the winner, e.g. 'Alice won' or 'The Red Axes won'.", "actual": "Title says 'Bob won' or 'Anonymous won', contradicting the page header." },
    { "title": "'Watch again' clipped in player's result dialog at 390px", "steps": "As a player in a finished friend battle, set the viewport to 390x844 and open the result.", "expected": "All three buttons fully visible.", "actual": "The left button is cut off and reads 'atch again'." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Finish an arena battle and view the result, or open any finished battle's link as a stranger.", "expected": "No room request and no console error.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
