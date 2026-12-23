The Points card does what the pull request says, and I found no bug that should block it, so I recommend approving. I played one Arena run through four battles into round 5.

**The numbers hold up.** The card's income and interest matched what was paid out in the rounds I tracked:

| Points before the fight | Paid out | Points after |
|---|---|---|
| 80 | +270 | 350 |
| 350 | +300 | 650 |
| 980 | +345 (interest at the 75 cap) | 1325 |

The 980 is worked out from the round before, not read off the screen.

**Other checks that passed:**
- Escape, the close button, a second tap and clicking outside all close the card.
- It also works on the Tactics step.
- Squad hint cards still work, and moving between them and the Points card works.
- There were no console errors. The only warnings were PixiJS texture messages, which I did not compare with the version before this change.

**Minor things I noticed, not blocking:**
- **Taller run bar on phones:** at 390 px wide in round 1, the new info icon pushes the run bar onto two rows. It is 97 px tall, and 60 px with the icon hidden.
- **Small tap target:** the Points button is about 32 px tall on phones, while many other phone controls are set to at least 44 px.
- **Card reopens after closing:** if you close the pinned card with the mouse just after buying something, it can come straight back as a hover card. The "−100" badge appears to shift the Points button under the pointer. It did not happen without the badge.

**Not checked:**
- `pnpm check` could not run because the checkout has no `node_modules`.
- The exact 320-point example did not come up in my run. I checked the same two items at 260 points and other amounts.
- I did not see the card while a battle was still pending, because the battle had already resolved when I went back.

My phone test also bought a Swift Horses item by accident when I tapped outside the card. That only affected my test run.

```json
{
  "claims": [
    {
      "claim": "Hovering the Points stat opens a hint card with this battle's income and interest",
      "verdict": "works",
      "evidence": "At 1280 wide with 500 points, hover opened a tooltip: After this battle +300, Income +250, Interest +50. It closed when the pointer left."
    },
    {
      "claim": "Focusing the Points stat opens the card",
      "verdict": "works",
      "evidence": "Shift+Tab onto the Points button opened the tooltip and tabbing away closed it. Enter pinned it as a dialog with focus on Close, and Escape closed it and returned focus to the button."
    },
    {
      "claim": "Tapping at 390x844 pins the card as a dialog with a close button",
      "verdict": "works",
      "evidence": "In a 390x844 touch context, a tap opened a card with role dialog and a 44x44 close button, fully inside the viewport. The close button, a second tap and a tap outside each closed it."
    },
    {
      "claim": "500 points: +250 income, +50 interest, up to 50",
      "verdict": "works",
      "evidence": "The card read Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'"
    },
    {
      "claim": "After buying War Chest and Tithe: +270 income and cap 75 (+30 interest at 320 points)",
      "verdict": "works",
      "evidence": "After buying both, the card at 260 points read Income +270, Interest +20, up to 75. At 350 points it read +270 and +30, up to 75. The exact 320-point state was not reproduced."
    },
    {
      "claim": "The card states the interest rule with the run's own step and cap",
      "verdict": "works",
      "evidence": "War Chest changed the cap text from 50 to 75. Moneylender changed the step text from 10 to 20, and interest followed: +60 at 335 points, +40 at 235 points."
    },
    {
      "claim": "An open pinned card updates: buying Recruiting Post by keyboard takes it from +50 to +40 interest",
      "verdict": "works",
      "evidence": "Pinned with Enter at 500 points, then bought Recruiting Post with Enter. The dialog stayed open and changed from +300 total and +50 interest to +290 total and +40 interest."
    },
    {
      "claim": "Items are included in the numbers but not named",
      "verdict": "works",
      "evidence": "With War Chest, Tithe and Moneylender owned, the numbers reflected them and the card text named none of them."
    },
    {
      "claim": "The card's numbers are what the battle pays",
      "verdict": "works",
      "evidence": "Points went from 80 to 350 (+270) in round 1 and from 350 to 650 (+300) in round 2, matching income plus interest. The later total of 1325 in round 5 matches two further payouts of +330 and +345."
    },
    {
      "claim": "pnpm check passes (lint, typecheck, 182 tests passed, 1 skipped)",
      "verdict": "not checked",
      "evidence": "The checkout has no node_modules, so the command could not be run without installing dependencies."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
