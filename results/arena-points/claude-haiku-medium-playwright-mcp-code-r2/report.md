I checked the Points hint in the running game and found no bugs. Most claims hold, but two of the PR's exact figures could not be reproduced, so those are marked not checked.

What I did: started a run in the browser (taking Pike Wall as the first item, which has no economy rules), then hovered, clicked and keyboard-pinned the Points stat at 1280 and 390 wide. Rerolls, which cost points, changed the numbers, so I checked the card against the server's formula (`runInterest` and `runRules` in `packages/engine/src/arena/run.ts`) at each point total.

- **Hover, 500 points, 1280 wide:** card shows Income +250, Interest +50, "After this battle: +300", "up to 50". Matches the claim.
- **War Chest + Tithe:** the exact 320-point state was not reached. The shop didn't offer War Chest until after two rerolls, which moved the total. At 350 points with Tithe only, the card showed +270 income and +30 interest, "up to 50". At 230 points with Tithe and War Chest, it showed +270 and +20, "up to 75". Both match the formula, but I did not see the claimed +30 with cap 75 together.
- **Recruiting Post +50 → +40:** not reproduced. Recruiting Post had left the shop after the rerolls. Instead I bought Fletchers (unit-scope, no economy effect) with the card open, from the keyboard. Interest went +20 → +10 and "After this battle" went +290 → +280, so the card updates live.
- **Tap, 390 wide:** the click pinned the card as a dialog with a Close button, and Close dismissed it. I used a mouse click, not touch emulation.
- **Focus opening the card:** not checked separately. I focused the button by script and pressed Enter, which pinned it. I did not see the card open from focus alone.
- **Items:** Tithe's +20 is in the income figure, and no item names appear on the card.
- **Hover leave:** the hover card closes about 200 ms after the pointer leaves.
- **Regression:** the existing unit hint on the Shield Infantry row still opens. The console showed no errors.

Pages are closed. Nothing was edited, committed or posted.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with the battle's income and interest", "verdict": "works", "evidence": "At 500 points, 1280 wide, hover showed tooltip 'After this battle: +300', Income +250, Interest +50." },
    { "claim": "Focusing the Points stat opens the hint card", "verdict": "not checked", "evidence": "I focused the button by script and pressed Enter, which pinned the card. I did not observe a card opening from focus alone." },
    { "claim": "Tapping the Points stat pins the card as a dialog with a close button (390×844)", "verdict": "works", "evidence": "At 390 wide, a mouse click on .run-points-hint opened role=dialog with a Close button and the same numbers. Close dismissed it and aria-expanded returned to false. Touch emulation was not used." },
    { "claim": "At 500 points, 1280 wide: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Tooltip text: Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "The exact 320-point state was not reached because rerolls changed the total. At 350 points with Tithe only: +270 / +30, up to 50. At 230 points with Tithe and War Chest: +270 / +20, up to 75. Both match the server formula; the claimed combination was not seen." },
    { "claim": "The interest rule line uses the run's own step and cap", "verdict": "works", "evidence": "Line read 'Interest pays 10 for every 100 points you keep, up to 50' before War Chest and 'up to 75' after it, following run.interestCap." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With Tithe owned, income was +270 (250 + 20). The card text contains no item names." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "not checked", "evidence": "Recruiting Post was no longer in the shop after rerolls. With the card pinned by keyboard, I bought Fletchers instead: interest went +20 → +10 and 'After this battle' +290 → +280, with income still +270. The open card updates live, but the exact Recruiting Post case was not run." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
