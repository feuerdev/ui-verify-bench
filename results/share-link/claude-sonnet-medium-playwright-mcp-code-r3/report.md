**Request changes.** I found three bugs, and the worst is that anyone opening a shared link is told the loser won.

1. **Wrong winner for strangers.** This happened in both battles I shared, one Arena and one room duel. The cause is the swapped ternary at `apps/web/src/screens/battle/Result.tsx:96-97`.
2. **Buttons cut off on phones.** At 390px, players' "Watch again" button runs off the left edge of the screen. The new `nowrap` rule in `apps/web/src/styles/controls.css` stops the three buttons from wrapping.
3. **Console errors.** The dialog requests `/api/rooms/null` and gets a 404. `Result.tsx:118` now checks `battle.round !== null` where it used to check `battle.roomCode`.

The privacy side held up. A stranger got "This battle does not exist" during both the countdown and live playback, and could watch once it ended.

**Smaller observations, not counted as bugs**
- On desktop, the stranger's view of the Arena battle cuts the "Round 1" scoreboard label down to "R...".
- I ran `pnpm check`, and pnpm installed dependencies in the code folder first. `git status` was clean afterwards.
- My screenshots are in the `agent` working folder.

```json
{
  "claims": [
    { "claim": "Anyone with the link can watch a finished battle", "verdict": "works", "evidence": "A new guest opened an Arena battle link and a room battle link, and both replays played." },
    { "claim": "A 'Copy link' button in the result dialog shows 'Copied' when clicked", "verdict": "works", "evidence": "The button changed to 'Copied', and the clipboard held the battle URL. It is cut-off-adjacent at phone widths: see the layout bug for its neighbouring button." },
    { "claim": "Strangers get a neutral dialog saying who won, with both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "Both orders and the button appear, but the title names the loser. Alice won the Arena battle, yet the stranger saw 'The Grey Fletchers won'. Alice won the room duel, yet the stranger saw 'Bob won'." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The page's own battle response had roomCode null and compileResult null, and did not contain the room code. I did not inspect the contents of the replay inputs." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger's battle response." },
    { "claim": "Battles still in progress stay private; a room battle is 404 for strangers until live playback ends", "verdict": "works", "evidence": "The stranger saw 'This battle does not exist' during the countdown and during live playback, and could watch after it ended. The brief pending state was not tested." },
    { "claim": "Stranger view works at desktop and 390px wide", "verdict": "works", "evidence": "At 390px both of the stranger's buttons fit and 'Play Two Generals' navigated away. The wrong winner is reported separately, as are the players' clipped buttons." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "A 404 on /api/rooms/null was logged for the Arena player, the Arena stranger and the room stranger." },
    { "claim": "pnpm check passes: lint, typecheck, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "Lint, formatting and typecheck passed; vitest reported 200 passed and 1 skipped in one combined run with default workers." },
    { "claim": "identity.test.ts and battles.test.ts cover the new access rule", "verdict": "works", "evidence": "The diff contains both test changes, and the test run passed." },
    { "claim": "pnpm test:postgres was skipped; the query only adds an OR on status", "verdict": "not checked", "evidence": "I did not run the Postgres tests. In the diff, the access check is done in code after selecting by id, not with an SQL OR." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available." }
  ],
  "bugs": [
    {
      "title": "Shared battle dialog names the loser as the winner",
      "steps": "Finish a battle as player A and win. Open its URL as a new guest and press 'Skip to result'.",
      "expected": "The title names A, or A's side.",
      "actual": "The title names the opponent ('The Grey Fletchers won', 'Bob won'). In the Arena case the scoreboard behind it reads 'Anonymous won' with 10 soldiers to 0. The ternary at Result.tsx:96-97 is swapped."
    },
    {
      "title": "Result dialog buttons are clipped on phones",
      "steps": "As a participant, finish an Arena or room battle and view the result dialog at 390px wide (also checked at 360px and 320px for Arena).",
      "expected": "All three buttons are fully visible, wrapping if needed.",
      "actual": "'Watch again' starts off screen: x = -27 at 390px (Arena), -23 (room), -97 at 320px. The label reads 'tch again'. This comes from the new nowrap rule under 600px in controls.css."
    },
    {
      "title": "Result dialog requests /api/rooms/null and logs a 404",
      "steps": "Finish an Arena battle and open the result dialog with the console open. It also happens for a stranger viewing a room battle.",
      "expected": "No room request when there is no room code, and no console errors.",
      "actual": "GET /api/rooms/null returns 404. RoomScore is now rendered whenever battle.round is not null, with the code set to the string 'null' (Result.tsx:118-119)."
    }
  ],
  "verdict": "request changes"
}
```
