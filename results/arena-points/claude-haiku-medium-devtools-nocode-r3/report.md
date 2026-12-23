Verified the PR in the running game. Most claims check out. The War Chest and Recruiting Post steps could not be reproduced because those items never appeared in the shop, so I substituted other purchases and marked them accordingly. No bugs found.

**What I did**
- Run 1 (1280×800): Longbowmen, then rerolls to find Tithe. Bought Tithe, hovered the Points stat, then rerolled until points were 130 to check the formula at a second value. I abandoned that run to start a fresh one, because the shop never offered War Chest.
- Run 2 (1280×800): Veteran Cadre. Pinned the card with the keyboard (Enter), then bought Drilled Shields (80) and Padded Jacks (70) while the card was open.
- Run 3 (390×844, touch): tapped the Points stat, confirmed the pinned card is `role="dialog"` with a Close button, and closed it with a tap.
- Console: no errors or warnings.
- I opened no new pages. I navigated the existing page 1 throughout. It is still open on `/run`.

**Observations**
- Interest is 10 per 100 held, capped at 50, and the cap is shown on the card.
- Income = 250 base + 20 from Tithe = 270. The card does not name Tithe.
- Live update: with the card pinned, buying Padded Jacks took points from 420 to 350 and the open card changed from +40 to +30 interest. The card stayed open.
- Recruiting Post itself was never in the shop, so its exact purchase was not tested.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat in the Arena run bar opens a hint card with this battle's income and interest (1280 wide, 500 points): +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "At 1280×800 with 500 points, hover opened the Points card: AFTER THIS BATTLE +300, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "Interest rule shown with the run's own step and cap", "verdict": "works", "evidence": "Card text reads 'Interest pays 10 for every 100 points you keep, up to 50.' At 130 points it showed Interest +10 and After this battle +280; at 300 points +30 and +280 (mobile); at 420 points +40 and +290." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "After buying Tithe (+20 income, 100 points) at 350 points, the card showed Income +270, Interest +30, After this battle +300. The card does not name Tithe; Tithe appears only in the separate Items list." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Tithe purchase gave +270 income and +30 interest at 350 points, matching the claim's income and interest. War Chest never appeared in the shop across roughly 8 rerolls, so the 'up to 75' cap and the exact 320-point purchase were not reproduced." },
    { "claim": "390×844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Tap on the Points stat showed the card pinned: the DOM element is #hint-card with role=dialog and class 'pinned', with a Close button. Tapping Close dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "not checked", "evidence": "Keyboard pin works: focusing the Points button and pressing Enter showed the card at +50 interest (500 points). Recruiting Post never appeared in the shop, so it was not bought. Substitute check: buying Drilled Shields (80) changed interest to +40 (420 points), and the card showed +40 when reopened. Buying Padded Jacks while the card was pinned updated the open card from +40 to +30 (420→350 points) without closing it." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
