I checked the pull request in the running game with two browsers: Player A (the first guest) and a stranger in an isolated context. Three bugs turned up, and two of the PR's claims are broken by them. I did not run `pnpm check` or the Postgres test, since those are outside what I was asked to check.

**What I did**
- Player A started a run, recruited one Shield Infantry, wrote orders, and fought round 1 against mercenaries (The Grey Fletchers won). The result dialog showed "Copy link". Clicking it changed the button to "Copied" and showed the status "Link copied. Anyone with it can watch this battle."
- The stranger opened the same URL in a fresh context. The replay loaded, and "Skip to result" brought up the dialog. I used Skip to result rather than letting playback run naturally, so I did not check natural playback in the stranger's tab.
- Player A then fought round 2 (a solo battle, also mercenaries). Within seconds the stranger opened that battle's URL and got the full battle at "Round 2 · The battle is ongoing", 0:00 of 0:49, with both sides' orders available.
- At 390px wide the stranger's dialog fits: the buttons sit on one row and nothing is cut off. I saved a screenshot at `~/bench-work/runs/share-link-claude-haiku-medium-playwright-mcp-code-r3/agent/stranger-390.png`. I did not check Player A's dialog at 390px.
- The browser pages are closed. The Playwright tool also wrote logs into `agent/.playwright-mcp/`.

**Bugs**
1. The stranger's dialog names the wrong general when army 1 wins. In `Result.tsx` the title is `won ? opponentName : viewerName`, which is inverted for a spectator.
2. Solo battles are visible to strangers while they are still playing. `playedOut()` in `app.ts` returns true when `startsAt` is null, and `arena.ts:467` creates solo battles with `startsAt: null`. The PR's fix only covers room battles.
3. Every non-room battle result logs a 404 for `GET /api/rooms/null`. The `battle.roomCode &&` guard became `battle.round !== null`, and `RoomScore` is now called with `"null"` as the code. This contradicts the PR's "No console errors" claim.

**Verdict:** request changes. Bug 2 breaks the claim that battles still in progress stay private.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "Player A's round 1 'Defeat' dialog showed a 'Copy link' button next to 'Watch again' and 'Play Two Generals'." },
    { "claim": "Clicking Copy link shows \"Copied\"", "verdict": "works", "evidence": "After the click the button read 'Copied' and the status said 'Link copied. Anyone with it can watch this battle.'" },
    { "claim": "A stranger with the link can watch the finished battle (replay plays)", "verdict": "works", "evidence": "In a fresh isolated guest context the battle page loaded, showed the replay, and ran to the result via 'Skip to result'. I did not check natural playback in that tab." },
    { "claim": "Stranger dialog reads \"The Red Axes won\" (neutral result title)", "verdict": "broken", "evidence": "Round 1 was won by The Grey Fletchers (army 1), but the stranger's dialog was titled 'Anonymous won' and the timeline said 'The Grey Fletchers won'." },
    { "claim": "Stranger dialog shows both sides' orders", "verdict": "works", "evidence": "Dialog showed 'Anonymous wrote' with Player A's orders and 'The Grey Fletchers wrote' with the mercenary orders." },
    { "claim": "Stranger dialog has a \"Play Two Generals\" button", "verdict": "works", "evidence": "'Play Two Generals' link to / present in the stranger's dialog at desktop and 390px." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's dialog showed no room code, no compile result and no arena record. (The room-score request still fires, see bug 3.)" },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "Round 2 (solo battle) was in progress at 0:00 of 0:49 when the stranger opened its URL; the page loaded the full battle with 'The battle is ongoing' and both sides' armies. Room battles were not checked: I had no second player in a room." },
    { "claim": "Mobile: the stranger dialog works at 390px wide", "verdict": "works", "evidence": "At 390px the dialog fit the viewport, its two buttons sat on one row and nothing was cut off (screenshot saved in the agent folder)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Each non-room battle result logs '404 Not Found' for http://localhost:5173/api/rooms/null, in Player A's tab and the stranger's tab." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine/web 119 passed) and the Postgres query change works", "verdict": "not checked", "evidence": "Read-only task; I did not run the test suites or the Postgres test." },
    { "claim": "Room battles hide from strangers during the countdown and until live playback ends, and spectators get no runId", "verdict": "not checked", "evidence": "I could not set up a room with two players in this session. The server code was read, not run." },
    { "claim": "Older-engine battles show no orders to anyone (not fixed)", "verdict": "not checked", "evidence": "No older-engine battle was available to test." }
  ],
  "bugs": [
    {
      "title": "Stranger's dialog names the wrong general when army 1 wins",
      "steps": "1. As Player A, start a run, recruit a squad, write tactics, fight round 1 and skip to the result (The Grey Fletchers win). 2. Copy the battle URL. 3. Open it in a fresh guest context and click 'Skip to result'.",
      "expected": "The dialog title reads 'The Grey Fletchers won'.",
      "actual": "The dialog title reads 'Anonymous won'. The condition in apps/web/src/screens/battle/Result.tsx is inverted: it is `won ? sides.opponentName : sides.viewerName`, where `won` is true only when army 0 wins."
    },
    {
      "title": "Solo battles are visible to strangers while still playing",
      "steps": "1. As Player A, start a run and fight a round (a solo battle with no room), then immediately copy the battle URL. 2. Open it in a fresh guest context before the playback finishes (the round here was 0:49 long).",
      "expected": "The stranger gets a 404 until live playback has ended (the PR says 'Battles still in progress stay private').",
      "actual": "The stranger gets the full battle at 'The battle is ongoing', 0:00 of 0:49, with both sides' armies and orders. Cause: playedOut() in apps/server/src/app.ts returns true when startsAt is null, and apps/server/src/arena.ts:467 creates solo battles with startsAt null."
    },
    {
      "title": "Every non-room battle result requests /api/rooms/null",
      "steps": "1. As any guest, fight a solo battle (mercenaries) and open its result dialog. 2. Check the browser console. Or open a finished solo battle as a stranger.",
      "expected": "No room request is made for a battle without a room, and no console error.",
      "actual": "GET /api/rooms/null returns 404 and logs a console error. Cause: Result.tsx now renders <RoomScore code={`${battle.roomCode}`}> whenever battle.round !== null, instead of only when roomCode is set."
    }
  ],
  "verdict": "request changes"
}
```
