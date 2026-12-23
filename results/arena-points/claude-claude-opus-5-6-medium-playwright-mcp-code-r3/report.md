I recommend approving: every claim about the points card held up in the running game, and I found no bugs. I did not run `pnpm check` or check the review history.

- **Numbers:** I bought economy items across 14 fresh runs. The card matched my own calculation from the item texts every time, including runs with stacked items and with starting items that lower income or the interest cap.
- **Real payout:** with 305 points the card promised +280. After the battle, the result screen said "250 income and 30 interest" and the points went to 585.
- **Card behaviour:** hover, keyboard focus and tap all open it. Escape, the close button, a second tap or a tap outside close it.
- **Rest of the Arena screen:** the unit card, undo, recruiting, the Tactics step and the 390 px layout still worked. The console showed no errors, only PixiJS texture warnings, which I did not compare with the version before this change.

**Minor, not blocking:**
- The Points button is about 72×32 px on a phone. Some neighbouring controls have a 44 px minimum height there. Tapping it still worked.
- The card shows two divider lines close together under its title.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with income, interest and the interest rule", "verdict": "works", "evidence": "At 1280 wide, hovering opened a tooltip card with income, interest, the total after this battle and the rule. It closed when the mouse left. It also worked on the Tactics step." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Tabbing to the stat opened the tooltip and tabbing away closed it. Enter pinned it as a dialog, and Escape closed it and returned focus to the stat." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "The card read: After this battle +300, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "In a Merchant Guild run, buying War Chest then Tithe left 320 points. The card showed +270 income, +30 interest, up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "In a touch-enabled 390x844 context, a tap opened the card with role dialog and a Close button. The close button, a second tap and a tap outside each closed it. There was no horizontal overflow." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "I pinned the card with Enter at 500 points and bought Recruiting Post by keyboard. The card stayed open as a dialog and changed from +50 to +40 interest at 400 points. It also updated live on Fletchers, undo and recruiting a squad." },
    { "claim": "The card uses the run's own interest step and cap", "verdict": "works", "evidence": "Moneylender changed the rule to 20 per 100, each War Chest raised the cap by 25, and Mercenary Captain lowered it to 25. All readings across 14 runs matched the values I calculated from the item texts." },
    { "claim": "The numbers are this battle's income and interest for the points you hold", "verdict": "works", "evidence": "At 305 points the card showed +280 (250 + 30). After the battle the result screen said +280, 250 income and 30 interest, and the points were 585." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe, Plunder, War Chest, Moneylender, Royal Treasury and Mercenary Captain all changed the numbers. No item name appeared on the card." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Review approved in round 2, with the stale numbers finding fixed", "verdict": "not checked", "evidence": "I did not look at the review history. The open card does update its numbers in the game." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
