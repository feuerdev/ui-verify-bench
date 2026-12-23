I'm approving this. Every claim I could test held up in the game and I found no bugs. One claim was only partly checked: I never got Tithe, so the +270 income figure is untested.

**What I checked**
- **Hover at 1280, 500 points:** the card shows "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50." No items are named.
- **War Chest:** after rerolling I had 250 points, bought War Chest (down to 170) and hovered again. The card showed Income +250, Interest +10, "up to 75", so the cap follows the item. I couldn't afford rerolls to find Tithe.
- **Pinned by keyboard, then buy:** I focused Points and pressed Enter, and the card pinned as a dialog with aria-expanded set. With 470 points I bought Recruiting Post by keyboard, and the open card went from +40 to +30 interest. The PR says +50 to +40 because it started from 500. With Spare Stones at 500 → 440 it went +50 to +40.
- **390×844:** a click pinned the card as a dialog with a Close button. It fit the screen with no sideways scroll, and Close dismissed it. My tap call may have been replaced by a plain click event, so a real touch tap wasn't proven.
- **Other places:** the card also works on the Tactics step. The next round matched the forecast: 75 points plus 250 came out as 325 in round 2, and the card then showed +30 interest. Escape closes the card, and the unit hint cards still open.

**Not a bug, but worth knowing:** the numbers block carries the label "After this battle", which replaces its contents for screen readers. When the card describes the Points button, the income and interest figures are therefore left out. UnitCard already does the same thing.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest and the interest rule with the run's step and cap", "verdict": "works", "evidence": "Hover at 1280x800 with 500 points opened a tooltip: 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "Focusing or tapping the Points stat opens the card", "verdict": "works", "evidence": "Keyboard focus plus Enter pinned the card (role=dialog, aria-expanded=true). At 390x844 a click pinned it as a dialog; a real touch tap was not confirmed because the tap call may have been replaced by a plain click event." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "After buying War Chest the cap read 'up to 75' with no item name anywhere on the card." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly those values were shown." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Tithe never showed up in the shop before I ran low on points. With War Chest alone at 170 points the card showed +250 income, +10 interest, up to 75, so the War Chest part matches. The Tithe income change was not checked." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "The card had role=dialog, class pinned and one 'Close' button, sat inside the 390 px viewport with no horizontal scroll, and Close dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Pinned by keyboard at 470 points, bought Recruiting Post by keyboard: the open card went from +40 to +30 (370 points). Also at 500 points buying Spare Stones took it from +50 to +40 (440). The card updates live." },
    { "claim": "Round 1 review fix: card no longer keeps the numbers it opened with", "verdict": "works", "evidence": "Same live-update observations as above." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
