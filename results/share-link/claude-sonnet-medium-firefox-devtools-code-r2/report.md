I recommend **requesting changes**. Strangers who open a shared link are told that the wrong side won, and the owner's result dialog is cut off on phones.

**Bugs**

1. **The stranger's dialog names the loser as the winner.** This happened on both battles I tried:
   - In the arena battle, Alice lost to The Siege Guild, but the stranger's dialog said "Alice won" while the header behind it said "The Siege Guild won".
   - In the room battle, Alice won with 36 soldiers to 0, but the dialog said "Bob won".
   - The cause is the swapped ternary at `apps/web/src/screens/battle/Result.tsx:97`. It should be `won ? sides.viewerName : sides.opponentName`.
2. **"Watch again" is pushed off screen at 390px.** With three buttons the row no longer wraps, and the button starts at x = -42, mostly cut off. The new `nowrap` rule in `controls.css` causes this, and it applies to every `.dialog-actions` below 600px.
3. **The result dialog requests `/api/rooms/null`, which returns 404.** This happens on the owner's arena result and on strangers' results. I saw nothing wrong on screen. It comes from `RoomScore` now rendering whenever `battle.round !== null`.

**What works:** "Copy link" puts the battle URL on the clipboard, and strangers can replay finished battles and read both sides' orders. A stranger got "does not exist" right after the second player locked in, before the live playback had ended. The room score still shows for players. `pnpm check` passes with 200 tests passed and 1 skipped, which matches 81 + 119.

**Also worth knowing (not counted as bugs)**
- The stranger's response has no compile result, but it does include both compiled battle plans, which the replay needs. Decide whether that is acceptable for "share both sides' orders".
- Pip said "Without orders the troops just charged" although I had written orders. This is probably the fixture compiler, and this PR doesn't change that logic.

**Side effects:** I edited, committed and pushed nothing, and `git status` was clean afterwards. Running `pnpm check` did make pnpm install dependencies into the repo folder first. Testing left guest players, one arena run and one room in the local game. I pasted the copied link into the feedback box without sending it. I closed the tabs I opened and left the original one blank.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "Separate guests opened an arena battle and a room battle, replayed them and saw both sides' orders." },
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "Shown for players in arena and room results. It changed to \"Copied\", and pasting gave the battle URL." },
    { "claim": "Strangers get a neutral dialog saying who won, with both orders and \"Play Two Generals\"", "verdict": "broken", "evidence": "Both orders and the button appear, and the button leaves the battle for the home page. The title names the loser: \"Alice won\" when The Siege Guild won, and \"Bob won\" when Alice won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The responses the browser received had roomCode null and compileResult null. Compiled plans are still present under inputs.armies." },
    { "claim": "Battles still in progress stay private", "verdict": "works", "evidence": "A third guest got 404 \"This battle does not exist\" seconds after the room battle started, and 200 after it ended." },
    { "claim": "Updated the privacy test in identity.test.ts", "verdict": "works", "evidence": "The diff shows the updated test, and the test suite passes." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "pnpm check passed: 200 tests passed, 1 skipped. I ran it without --maxWorkers=1 and did not split the count by package." },
    { "claim": "Player A fought round 1, the result dialog shows \"Copy link\", clicking it shows \"Copied\"", "verdict": "works", "evidence": "Observed as described." },
    { "claim": "A second guest's replay and dialog work at desktop and 390px wide", "verdict": "broken", "evidence": "The replay plays and the stranger dialog fits at both widths, but the winner in its title is wrong. At 390px the player's own dialog cuts off \"Watch again\"." },
    { "claim": "No console errors", "verdict": "works", "evidence": "No error-level console messages. The network log does show 404s for /api/rooms/null." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR status = 'complete'", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the diff, the query now filters by id only and the participant or complete check is done in code, so the description of the query is inaccurate." },
    { "claim": "Strangers get a 404 until a room battle's live playback has ended", "verdict": "works", "evidence": "404 shortly after the battle started. I did not probe the exact end-of-playback boundary." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "A stranger's response for the arena battle had runId null." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available." }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Finish a battle, open its link as another guest, then skip to the result.", "expected": "The title names the winning side, matching the header.", "actual": "The title names the other side, for example \"Alice won\" under a header reading \"The Siege Guild won\". Cause: swapped ternary at Result.tsx:97." },
    { "title": "\"Watch again\" is cut off in the player's result dialog at 390px", "steps": "As a player, open a finished battle at 390x844 and skip to the result.", "expected": "All three buttons are fully visible.", "actual": "\"Watch again\" starts at x = -42 and is mostly off screen. The new nowrap rule for .dialog-actions stops the row wrapping." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Finish an arena battle, or open any finished battle as a stranger, and watch the network log.", "expected": "No room request when there is no room code.", "actual": "GET /api/rooms/null returns 404, because RoomScore renders whenever battle.round is not null." }
  ],
  "verdict": "request changes"
}
```
