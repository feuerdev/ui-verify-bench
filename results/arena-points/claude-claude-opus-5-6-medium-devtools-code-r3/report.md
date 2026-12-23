**Verdict: approve.** Every claim I could test in the game holds, and I found no bugs. I played one full five-round run. In rounds 1–4 the payout matched the card's income and interest formula. The round 5 result screen, where the run ended, showed no payout.

**Tests:** my `pnpm check` run did not pass outright. Lint and typecheck passed, then 181 tests passed, 1 was skipped and 1 failed. The failure was a 5-second timeout in `packages/engine/src/battle.test.ts`, which this PR doesn't touch. That file passed 10/10 when I ran it alone, so it looks like a load-related timeout, not a regression.

**Differences from the PR's steps:**
- **War Chest and Tithe:** I had both, but also Plunder and Moneylenders, and never exactly 320 points. I confirmed each item's effect, not the exact +270 / +30 / up to 75 card.
- **Recruiting Post:** I bought it at 465 points with Moneylenders, so interest stayed at the +50 cap. I saw the +50 to +40 change on an open card by buying Long Pikes with the keyboard instead.

**Minor points, not blocking:**
- On your last life, the card still says "After this battle: +420", although a loss ends the run.
- The Points button is about 32px tall at 390px wide, while the card's close button is 44px.

**Not checked:** the review history, and starting items that lower income or the interest cap (Royal Treasury, for example).

I edited no files, the repository is still clean, and I closed the game page.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card; at 1280 wide with 500 points it shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "At 1280 wide with 500 points, hover showed 'After this battle: +300, Income +250, Interest +50, Interest pays 10 for every 100 points you keep, up to 50'. The card closed when the pointer left." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Focusing the button opened the card as a tooltip with the same numbers, and blur closed it. Enter pinned it; Escape closed it and returned focus to the button." },
    { "claim": "At 390x844, tapping pins the card as a dialog with a close button", "verdict": "works", "evidence": "With touch emulation at 390x844, a tap opened the card with role=dialog and a focused Close button, inside the viewport with no horizontal overflow. Close dismissed it and returned focus to the Points button." },
    { "claim": "The card shows this battle's income and interest for the points held", "verdict": "works", "evidence": "Payouts in rounds 1-4 were 270+10, 345+20, 345+50 and 345+40, all matching the income and interest for the points held. The round 5 loss ended the run and its result screen showed no payout." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Buying Moneylenders changed the text from 10 to 20, 30 and 40 per 100 points. Buying War Chest changed 'up to 50' to 'up to 75', and interest then showed +75 at 490 points." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "This exact state was not reproduced. Each effect was confirmed separately: Tithe raised income from 250 to 270, and War Chest raised the cap from 50 to 75." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe, Plunder, Moneylender and War Chest all changed the numbers, and no item name appeared on the card." },
    { "claim": "An open card updates its numbers after a purchase (round 1 review fix)", "verdict": "works", "evidence": "With the card pinned by keyboard, buying Long Pikes with Enter took points from 500 to 420 and the open card from +50 to +40 interest. It also updated live after Tithe, Archers, Plunder, Moneylender and War Chest." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "not checked", "evidence": "Not reproduced with this item: Recruiting Post was bought at 465 points with Moneylenders owned, so interest stayed at the +50 cap. The same +50 to +40 change was seen when buying Long Pikes by keyboard." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not reproduced in one clean run: lint and typecheck passed, then 181 tests passed, 1 was skipped and 1 hit a 5s timeout in packages/engine/src/battle.test.ts, which the PR does not touch. That file passed 10/10 when run alone." },
    { "claim": "Review approved in round 2, with one nit declined", "verdict": "not checked", "evidence": "The review history was not available to me." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
