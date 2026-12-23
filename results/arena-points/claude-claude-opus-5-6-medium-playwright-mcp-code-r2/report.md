The pull request does what it says, and I found no bugs, so I'd approve it. I played one Arena run up to round 5 and compared the card with the points each battle paid out. All four matched: +270, +310, +345 and +370.

- **Not checked:** I couldn't run `pnpm check` because the repository has no `node_modules`. I also couldn't confirm the review history.
- **Different items from the PR's examples:** the shop is random, so I bought other items than the PR did. I pinned the card and bought Haggler instead of Recruiting Post. I also held Moneylender alongside War Chest and Tithe, so I never saw the exact +270/+30 at 320 points.
- **Minor, not a bug:** on a phone, the Points button is about 32px tall, while many other controls in the app are at least 44px. It still opened every time I tapped it while it was on screen.
- **Nothing else broke:** a unit hint still opened and replaced the Points card correctly. There was no sideways scrolling at 320, 390, 768 or 1100 wide. The console showed no errors, only PixiJS texture warnings, which first appeared before I opened the Arena.

```json
{
  "claims": [
    {
      "claim": "Hovering the Points stat opens a hint card",
      "verdict": "works",
      "evidence": "At 1280 wide, hovering opened a tooltip card. It stayed open while the pointer was on the card and closed after the pointer left."
    },
    {
      "claim": "Focusing the Points stat opens the hint card",
      "verdict": "works",
      "evidence": "Pressing Tab from the replay link onto Points opened the tooltip, and blur closed it. Enter and Space pinned it. Escape and the close button closed it and returned focus to Points."
    },
    {
      "claim": "At 390x844, a tap pins the card as a dialog with a close button",
      "verdict": "works",
      "evidence": "An emulated touch tap opened a card with role dialog and a 44x44 close button, fully inside the viewport. Tapping close dismissed it, and a second tap on Points also closed it."
    },
    {
      "claim": "At 1280 wide with 500 points: +250 income, +50 interest, up to 50",
      "verdict": "works",
      "evidence": "The card read 'After this battle: +300, Income +250, Interest +50, Interest pays 10 for every 100 points you keep, up to 50.'"
    },
    {
      "claim": "War Chest and Tithe are reflected in the numbers (PR example: 320 points, +270 income, +30 interest, up to 75)",
      "verdict": "works",
      "evidence": "Tithe raised income from +250 to +270, and War Chest raised the cap from 50 to 75. I also held Moneylender (step 20), so I saw +270 income and +75 interest at 490 points, not the PR's exact 320-point example."
    },
    {
      "claim": "The interest rule uses the run's own step and cap",
      "verdict": "works",
      "evidence": "After Moneylender the text changed to 'pays 20 for every 100 points'. Successive War Chests changed the cap to 75, 100 and 125."
    },
    {
      "claim": "The card shows this battle's income and interest for the points held",
      "verdict": "works",
      "evidence": "The card matched the payout in four battles: +270, +310 (270 + 40), +345 (270 + 75) and +370 (270 + 100). The new point totals matched too."
    },
    {
      "claim": "A card pinned by keyboard updates while open after a purchase",
      "verdict": "works",
      "evidence": "With the card pinned by Enter, buying Haggler by keyboard changed it from +50 to +40 interest (500 to 430 points). Undo by keyboard changed it back to +50. I used Haggler, not the PR's Recruiting Post."
    },
    {
      "claim": "Items are included in the numbers but not named",
      "verdict": "works",
      "evidence": "With Tithe, Moneylender and War Chests owned, the numbers changed but the card named no items."
    },
    {
      "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped",
      "verdict": "not checked",
      "evidence": "The repository has no node_modules, so I did not run it."
    },
    {
      "claim": "Review approved in round 2, with one nit declined",
      "verdict": "not checked",
      "evidence": "The review history was not available to me. The stale-numbers problem it says was fixed did not occur in the game."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
