I'd approve this PR: the Points hint card behaved correctly in everything I tried, and I found no bugs.

**What matched**
- **Payout:** the first battle paid what the card predicted. It showed +280, the result screen showed "+280 points, 270 income and 10 interest", and points went from 175 to 455.
- **Live updates:** a card pinned by keyboard changed as I bought or undid purchases.
- **Item effects:** War Chest raised the cap to 75, Tithe raised income to 270, and Moneylender raised the step to 20.
- **Narrow screens:** at 390 and 320 wide the card stayed on screen and the page didn't scroll sideways.

**Where my numbers differ from the PR's**
- **War Chest and Tithe:** I checked at 270 points, not 320. The card showed +270 income, +20 interest, up to 75, which is correct for 270.
- **Recruiting Post:** my pinned card went from +60 to +40, not +50 to +40, because I had already bought Moneylender.

I did not run `pnpm check` and could not verify the review history. The console showed no errors, only warnings from PixiJS and from a `/arena` address I typed by mistake. I played one run in the game to test this, and saved a few screenshots in the `agent` folder. I edited no code.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "Hover showed a tooltip; keyboard Enter or Space and touch tap opened a pinned dialog. The predicted +280 matched the battle payout of 270 income and 10 interest." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Default: 10 per 100, up to 50. After War Chest: up to 75. After Moneylender: 20 per 100, up to 75." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe, War Chest and Moneylender changed income, cap and step; the card named none of them." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Card read 'After this battle: +300, Income +250, Interest +50', up to 50." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Checked at 270 points, not 320: +270 income, +20 interest, up to 75, which follows the same rule." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Emulated touch tap gave role=dialog with a Close button. Close, a second tap and an outside tap each dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card updates its interest", "verdict": "works", "evidence": "The card stayed open and went from +60 to +40 interest (315 to 215 points, with Moneylender). The PR's exact +50 to +40 state was not reproduced." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Review approved in round 2; the round 1 finding (card kept its opening numbers) is fixed", "verdict": "not checked", "evidence": "Review history not verified. The open card did update with purchases and undo." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
