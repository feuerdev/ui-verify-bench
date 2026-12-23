I found no bugs, and I recommend approving. The Points card showed correct numbers on hover, keyboard and tap, and its prediction matched what a battle actually paid (+280: 270 income and 10 interest).

- **Not reproduced exactly:** the War Chest + Tithe example. I rerolled to find War Chest, so I had 230 points instead of 320. The card showed +270 income, +20 interest, up to 75, which is correct for that balance.
- **Not checked:** the review history, and a changed interest step (I never bought Moneylender).
- **Side effect:** running `pnpm check` also made pnpm install dependencies in the code folder. `git status --short` showed no changes afterwards.
- **Unrelated to this PR:** after I ordered "Everyone attack!", the defeat screen said "Without orders the troops just charged". This may come from the fixture compiler; I didn't investigate.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest and the interest rule with the run's step and cap", "verdict": "works", "evidence": "Hover and focus showed the card, Enter and tap pinned it as a dialog. It showed +250/+50, cap 50, and after War Chest cap 75. A changed step (Moneylender) was not exercised." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With Tithe income read +270, and with War Chest the cap read 75. The card named neither item." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "I ran it: lint and typecheck passed, 182 tests passed, 1 skipped." },
    { "claim": "Review approved in round 2; round 1 stale numbers fixed; title div nit declined", "verdict": "not checked", "evidence": "I did not look at the review. The open card did update live in the game." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly those values, total +300." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Checked at a different balance: at 230 points with both items, +270 income, +20 interest, up to 75. The exact 320-point state was not reproduced." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with a focused Close button, within the viewport with no horizontal overflow. Close dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card updates", "verdict": "works", "evidence": "The card stayed open and interest went from +30 to +20 as points went from 380 to 280. A +50 to +40 change was also seen when buying Tithe at 500 points." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
