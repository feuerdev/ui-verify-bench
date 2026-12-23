I found no bugs, so my verdict is **approve**. The Points hint showed correct numbers, stayed current while open, and matched the real payout after a battle.

- **What I played:** one Arena run at 1280×800, including a fought battle. I then checked touch at 390×844 and 320×640 in an emulated mobile browser, not a real phone.
- **Payout:** with 200 points kept, the card predicted +290 (270 income, 20 interest). The battle paid exactly that, giving 490 points.
- **`pnpm check`:** it passed with 182 tests passed and 1 skipped, and `git status` was clean afterwards.
- **Not checked:** the Moneylender's higher interest rate never came up in my shop. I also didn't buy Recruiting Post with the card open; I tested live updates with other purchases.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card", "verdict": "works", "evidence": "Hover and keyboard focus opened a tooltip. Enter, click and tap opened a pinned dialog. It also opened on the Tactics step." },
    { "claim": "Card shows this battle's income and interest for the points held, with the run's own step and cap", "verdict": "works", "evidence": "500 points: +250 / +50, cap 50. After Tithe (400): +270 / +40. After War Chest (300): +270 / +30, cap 75. The step stayed 10; a Moneylender step of 20 was not checked." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to 270 and War Chest raised the cap to 75. Neither was named in the card." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly these values, with total +300." },
    { "claim": "After War Chest and Tithe: +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Those values at 380 points and again at 300 points. I did not land on exactly 320 because of a reroll." },
    { "claim": "390x844 tap: card pins as a dialog with a close button", "verdict": "works", "evidence": "Tap opened role=dialog with a Close button, inside the viewport. Close, a second tap and an outside tap each dismissed it. It also fit at 320 wide with no horizontal overflow." },
    { "claim": "Card pinned by keyboard updates while open after a purchase (PR example: Recruiting Post, +50 to +40)", "verdict": "works", "evidence": "With the card pinned, buying Tithe by keyboard changed interest from +50 to +40 and income from +250 to +270. Later purchases updated it too. Recruiting Post itself was not bought." },
    { "claim": "Review round 1 finding (card kept the numbers it opened with) is fixed", "verdict": "works", "evidence": "The open card updated after Tithe, War Chest, a Spearmen recruit and rerolls." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "Ran it: lint, formatting and typecheck clean; 182 passed, 1 skipped." },
    { "claim": "Review approved in round 2; one nit declined because it follows UnitCard's pattern", "verdict": "not checked", "evidence": "I did not look at the review history or compare the nit against UnitCard." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
