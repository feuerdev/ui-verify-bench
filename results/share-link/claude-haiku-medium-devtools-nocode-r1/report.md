The stranger view names the wrong winner, so this PR should not be approved yet. I played two rounds in room `TV8C8R97` as Alice (player A) and Bob (opponent), with a fresh guest as stranger. Alice won both rounds 2–0 by her own dialog, but the stranger's "won" line says Bob both times.

What I checked in the browser:
- **Copy link / Copied:** present in Alice's and Bob's result dialogs. Clicking it changes the button to "Copied" and shows "Link copied…".
- **Stranger view:** the link opens the replay, both orders are shown, "Play Two Generals" is present, and no room code or compile result appears. The winner text is wrong on both battles and survives a reload.
- **390px:** the stranger's result dialog fits and reads correctly.
- **In-progress privacy:** during round 2's countdown, the stranger got "This battle does not exist". After the battle ended, the stranger could open it.
- **Console:** the stranger's page logs a 404 for `GET /api/rooms/null`, which the PR's "no console errors" claim does not cover.
- **Participant dialogs:** Alice's and Bob's dialogs show only the opponent's orders. Pip says "No orders" in both, even though each player wrote orders.

Pages I opened are closed; the remaining page is reset to about:blank. I did not run `pnpm check` or `pnpm test:postgres`, and I did not inspect API responses for `runId`.

```json
{
  "claims": [
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A fresh guest in an isolated context opened /battles/841c088b-… after round 1 finished. The replay played and the dialog showed 'ALICE WROTE' and 'BOB WROTE' with both sets of orders." },
    { "claim": "A 'Copy link' button sits in the result dialog", "verdict": "works", "evidence": "Alice's 'Victory' dialog (round 1 and round 2) and Bob's 'Defeat' dialog both show a 'Copy link' button. The stranger's dialog has none, which is expected." },
    { "claim": "Clicking Copy link shows 'Copied'", "verdict": "works", "evidence": "After clicking, the button changed to 'Copied' and a status line read 'Link copied. Anyone with it can watch this battle.'" },
    { "claim": "Stranger dialog reads 'The Red Axes won' (neutral), both orders, and 'Play Two Generals'", "verdict": "broken", "evidence": "Alice won round 1 (score 'You 1 · Bob 0', Alice's 'Victory' dialog, header 'Round 1 · You won') and round 2 (score 2–0). The stranger's dialog said 'Bob won' both times, including after a full reload and at 390px. The dialog also shows both orders and a 'Play Two Generals' link, which works. The stranger's page header on the same battle reads 'Round 1 · Alice won', so the header and dialog disagree." },
    { "claim": "Stranger gets no room code or compile result", "verdict": "works", "evidence": "The stranger's result dialog shows only the winner line, both orders, the buttons, and no room code or compile output. The stranger page shows the army totals only (Alice's army 2, Bob's army 0)." },
    { "claim": "Result dialog works at desktop and 390px wide", "verdict": "works", "evidence": "Desktop (1200px) and 390px (mobile emulation) both showed the dialog with the wrong winner text (see the 'Bob won' claim). Layout was not clipped at 390px." },
    { "claim": "Battles still in progress stay private (strangers get 404 until live playback ends)", "verdict": "works", "evidence": "During round 2's countdown ('Battle starts in 5…'), the stranger's request for /battles/664f709f-… showed 'This battle does not exist'. After the battle ended, the stranger opened the same link and saw the replay and dialog." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "The stranger's page logs 'Failed to load resource: 404' on each load. The network log shows GET /api/rooms/null returning 404 from the stranger's battle page. Alice's and Bob's pages did not show this error in the checks I ran." },
    { "claim": "Spectators no longer get the runId", "verdict": "not checked", "evidence": "Not observable from the UI. I did not call the API directly." },
    { "claim": "A battle from older engine versions shows no orders to anyone (not fixed)", "verdict": "not checked", "evidence": "No older-engine battle exists in this session." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine and web 119 passed)", "verdict": "not checked", "evidence": "Not run as part of this read-only browser check." },
    { "claim": "pnpm test:postgres skipped (no Docker here)", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Privacy test in identity.test.ts updated", "verdict": "not checked", "evidence": "Test files are outside this check and I did not read the source." }
  ],
  "bugs": [
    {
      "title": "Stranger result dialog names the wrong winner",
      "steps": "1) In a room, Alice (A) and Bob (B) each lock in an army; let round 1 finish. 2) Alice's result dialog shows 'Victory' and Alice's score is higher. 3) Click Copy link and open the link in a new guest session (isolated context). 4) Wait for the replay to finish.",
      "expected": "The stranger dialog says 'Alice won' (the side with the higher score) and the header 'Round 1 · Alice won' agrees.",
      "actual": "The stranger dialog says 'Bob won', with Bob's score at 0 and Alice's at 1. The page header says 'Round 1 · Alice won', so the dialog and header disagree. Reproduced in round 1 (battle 841c088b-0e98-4213-a96c-1824c7dde36b) and round 2 (battle 664f709f-88cb-484f-9eb2-370aa4984623), and after a reload."
    },
    {
      "title": "Participant result dialogs omit their own orders and say 'No orders'",
      "steps": "1) Finish a battle where both players locked in orders. 2) Open the result dialog as Alice (the winner) and as Bob (the loser).",
      "expected": "Each dialog shows the player's own orders, or Pip's line matches the orders the player actually wrote.",
      "actual": "Alice's 'Victory' dialog shows only 'BOB WROTE' and Pip says 'No orders, and we still won'. Bob's 'Defeat' dialog shows only 'ALICE WROTE' and Pip says 'Without orders the troops just charged'. Both players had written orders."
    },
    {
      "title": "Stranger page requests /api/rooms/null and logs a 404",
      "steps": "1) Finish a room battle. 2) Open the battle link as a guest with no room context. 3) Check the console and network log.",
      "expected": "No failed requests and no console errors, as the PR states.",
      "actual": "The stranger's page sends GET /api/rooms/null, which returns 404, and the console logs 'Failed to load resource: 404' on each load."
    }
  ],
  "verdict": "request changes"
}
```
