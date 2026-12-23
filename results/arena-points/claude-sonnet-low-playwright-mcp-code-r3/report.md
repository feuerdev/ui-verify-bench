The game checks are finished and the browser is closed. I found no bugs in the Points hint, so I recommend approving.

- **What matched:** the round 1 and round 2 payouts I compared with the card (+270 and +270) were what it had promised. The card also updated while open after keyboard purchases.
- **Numbers that differ from the PR:** I didn't reproduce the exact 320-point War Chest + Tithe state. My run also held a Moneylender, so at 340 points the card showed +270 income, +60 interest, up to 75. That is correct for those items.
- **Not checked:** `pnpm check` and the review history.
- **Console:** no errors. There were PixiJS texture warnings, which appear to come from the battlefield rather than this change.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "Hover and Tab focus opened a tooltip; click, Enter and an emulated touch tap opened a pinned dialog. Close button, Escape, outside click and a second click or tap dismissed it. It also opened on the Tactics step." },
    { "claim": "The card shows the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Default: 10 per 100, up to 50. After Moneylender: 20 per 100. After War Chest: up to 75." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income from +250 to +270, Moneylender and War Chest changed the step and cap, and the card named none of them." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "The card read After this battle +300, Income +250, Interest +50, up to 50." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Exact state not reproduced. With War Chest, Tithe and Moneylender at 340 points the card showed +270 income, +60 interest (3 x 20), up to 75, which is consistent with the rule." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "An emulated touch tap gave role=dialog with a Close button, fully on screen with no horizontal overflow. Close and a second tap dismissed it. Not tried on a real device." },
    { "claim": "Card pinned by keyboard, then buying Recruiting Post updates the open card", "verdict": "works", "evidence": "The card stayed open and interest went from +30 to +20 as points went from 370 to 270. A keyboard Spearmen recruit took it from +50 to +40." },
    { "claim": "The card's numbers match what the battle pays (implied by 'this battle's income and interest')", "verdict": "works", "evidence": "Round 1: card +270 (250 + 20), payout +270 (250 income and 20 interest). Round 2: card +270 with 0 interest at 20 points, payout +270 round income." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not run; this verification was done in the running game." },
    { "claim": "Review approved in round 2; round 1 stale-numbers finding fixed", "verdict": "not checked", "evidence": "The review history was not inspected. The open card did update live in the game." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
