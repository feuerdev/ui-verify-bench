The pull request holds up in the running game. I found no bugs. Two claims are only partly checked, because I could not reach the exact game states the PR describes.

**What I did:** I took the first start item (Bloodlust, which has no economy effect), then bought Tithe, War Chest and Drilled Shields. Rerolls cost points, so I checked the card's numbers against the formulas at the points I actually had, instead of hitting the PR's 320. Screenshots are in the agent folder: `hover-1280.png`, `warchest-270.png`, `focus-270.png`, `mobile-tap.png`. I reused the one open tab and opened no new pages, so there was nothing to close. The local run I played is left in its current state.

**Observations:**
- Hover at 1280 wide with 500 points: "After this battle: +300", Income +250, Interest +50, "Interest pays 10 for every 100 points you keep, up to 50."
- Tithe only, 380 points: Income +270, Interest +30, cap 50.
- War Chest and Tithe, 270 points: "After this battle: +290", Income +270, Interest +20, "up to 75". The cap change is visible in the text.
- Keyboard: focusing the Points button opens the card, and Enter pins it (`aria-expanded` true, `role="dialog"`). Buying Drilled Shields from the keyboard while pinned changed the open card live from 20 to 10 interest (+280 total).
- 390×844 touch emulation: a tap pins the card as a dialog with a Close button, which closes it.
- Console: no errors or warnings.

**Not checked:**
- The exact PR scenario of 320 points with War Chest and Tithe. I checked the same rule at 270 and 380 points instead.
- Recruiting Post. It was not in the shop, so I used Drilled Shields, which runs the same live-update path. The PR's 50 → 40 figures were not reproduced.
- The interest step and cap with Moneylender or Mercenary Captain (cap 25). I saw the run's own cap change to 75 but not a changed step.
- Reaching the 75 cap itself, which needs roughly 750 points.
- `pnpm check`, which I did not run.

**Other observation (not in this PR's diff):** with the Items list expanded, its popover covered the War Chest Buy button, and my first click on it did nothing. Collapsing the list fixed it. This is in code this PR does not touch.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover card: 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.' Observed after taking Bloodlust, which has no economy effect." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "The exact 320-point state was not reproduced. The same rule was checked at other totals: Tithe only at 380 points gave +270 / +30 / up to 50; War Chest and Tithe at 270 points gave +270 / +20 / up to 75 (+290 total). The card's cap text followed the run's cap." },
    { "claim": "390×844 tap pins the card as a dialog with a close button", "verdict": "works", "evidence": "Tap on the Points button (mouse click under touch emulation) opened a pinned card with role dialog and a 'Close' button. The card showed +270 / +10 / +280 at 190 points. Clicking Close removed the card." },
    { "claim": "Card pinned by keyboard, then buying an item: the open card's interest goes from +50 to +40 (Recruiting Post)", "verdict": "works", "evidence": "Recruiting Post was not in the shop. Analogous test: focused the Points button, pressed Enter (aria-expanded true, dialog pinned), then bought Drilled Shields from the keyboard. The open card updated live from +290 total / +20 interest at 270 points to +280 / +10 at 190 points." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With Tithe and War Chest owned, the card text read only the totals, income, interest and the rule sentence. Neither item name appeared in the card." },
    { "claim": "The interest rule shows the run's own step and cap", "verdict": "not checked", "evidence": "The cap changed from 50 to 75 with War Chest, and the step read 10 with no item. The step and cap changed by Moneylender or Mercenary Captain were not seen." },
    { "claim": "Hover, focus and tap all open the card", "verdict": "works", "evidence": "Hover: confirmed at 1280 wide. Focus: focusing the button opened the card with no click. Tap: confirmed under touch emulation at 390 wide." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
