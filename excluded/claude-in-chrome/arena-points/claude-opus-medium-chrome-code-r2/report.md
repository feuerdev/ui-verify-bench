I recommend approving this PR: I found no bugs that should block it. The Points card works by hover, keyboard focus and click. Its numbers were correct every time I checked, and they matched the payout of a real battle.

**What I saw**
- **Payout:** with 175 points plus Plunder and War Chest, the card predicted +335 (325 income, 10 interest). The battle paid "+335, 325 income and 10 interest", taking points from 175 to 510.
- **Live updates:** a pinned card updated when I bought Moneylender (10 to 20 per 100 points) and when I recruited a squad (+30 to +10 interest).
- **Closing:** the close button, Escape, a second click on Points and a click outside all close the card. The first two return focus to the stat.
- **Other cards:** the unit and battlefield squad cards still work. My console check found no messages, but it started late and didn't cover page load.

**Minor, not blocking:** in the phone layout the Points button is about 32px tall. Most other controls there are at least 44px, though the logo link and settings button are also smaller.

**Limits of this check**
- **Phone layout:** the browser window would not resize, so I loaded the game in a 390×844 frame inside the page. I used mouse clicks, not real touch.
- **Recruiting Post:** it never appeared in the shop, so I tested live updates with other purchases.
- **War Chest and Tithe:** I had these alongside Plunder and a second War Chest, so my totals differ from the PR's example.
- **`pnpm check` and review history:** I did not run or check these.

```json
{
  "claims": [
    {
      "claim": "Hovering the Points stat opens a hint card with this battle's income and interest",
      "verdict": "works",
      "evidence": "Hovering at 1280 wide opened the card with income, interest and the total. It closed when the pointer left."
    },
    {
      "claim": "Focusing the Points stat opens the card",
      "verdict": "works",
      "evidence": "Moving to the stat with Shift+Tab opened the card. Enter pinned it as a dialog with focus on Close, and Escape closed it and returned focus to the stat."
    },
    {
      "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50",
      "verdict": "works",
      "evidence": "Round 1 with 500 points showed 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'"
    },
    {
      "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75",
      "verdict": "works",
      "evidence": "Exact state not reproduced, but each item's effect was correct. War Chest raised the cap from 50 to 75, and a second one to 100. Tithe raised income from 325 to 345 with Plunder owned. At 330 points the card showed +30 interest."
    },
    {
      "claim": "The card shows the interest rule with the run's own step and cap",
      "verdict": "works",
      "evidence": "Moneylender changed the text to 'pays 20 for every 100' with +50 interest at 360 points. War Chest changed the cap to 75, then 100."
    },
    {
      "claim": "Items are included in the numbers but not named",
      "verdict": "works",
      "evidence": "Plunder, Tithe, War Chest and Moneylender all changed the numbers, and no item name appeared in the card."
    },
    {
      "claim": "390x844, tap: the card pins as a dialog with a close button",
      "verdict": "works",
      "evidence": "In a 390x844 same-origin frame, a mouse click on the stat opened a card with role=dialog and a Close button, fully inside the frame. Close dismissed it. Real touch input was not tested."
    },
    {
      "claim": "A card pinned by keyboard updates when Recruiting Post is bought (+50 to +40 interest)",
      "verdict": "not checked",
      "evidence": "Recruiting Post never appeared in the shop, so this exact purchase was not tested. The same behaviour worked with other keyboard purchases: recruiting Shield Infantry took the open card from +30 to +10 interest, and Moneylender changed the rule from 10 to 20."
    },
    {
      "claim": "The numbers match what the battle pays",
      "verdict": "works",
      "evidence": "The card predicted +335 (325 + 10) at 175 points. The result screen showed '+335, 325 income and 10 interest' and points became 510."
    },
    {
      "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped",
      "verdict": "not checked",
      "evidence": "Not run."
    },
    {
      "claim": "Review approved in round 2, with one nit declined",
      "verdict": "not checked",
      "evidence": "The review history was not available in the running game or the commit."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
