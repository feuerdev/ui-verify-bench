The PR's claims held in the game wherever I could check them. I couldn't reach the War Chest cap of 75, and I found no bugs. I read nothing but the PR diff and the running game, and I didn't edit or send anything.

- **Hover at 500 points:** the card showed income +250, interest +50, total +300, and "Interest pays 10 for every 100 points you keep, up to 50."
- **Items counted, not named:** the card never lists items. Buying Plunder (+75 income) moved it to income +325, interest +30 at 380 points. Buying Tithe (+20 income) then gave income +345, interest +10 at 140 points.
- **War Chest and Tithe at 320 points:** I couldn't reproduce this exact state. The shop rerolled to Tithe and War Chest at different times, and I ran out of points before I could buy War Chest. So I didn't see the +270 income, +30 interest and cap 75 numbers.
- **Mobile (390×844):** tapping the Points stat pinned a dialog with a close button, and the close button closed it.
- **Keyboard pin, then buy:** I focused the stat, pressed Enter, then bought Archers. The open card updated live from +345 / interest +20 to +335 / interest +10.
- **Clicking elsewhere:** the card closed when I clicked a Buy button with the mouse. I read that as normal outside-click dismissal, not a bug.
- **Other checks:** the browser console showed no errors or warnings. The hover card overlaps the wins bar on desktop, which looks like an ordinary popover.
- **Browser cleanup:** the one page I used can't be closed, so I reset it to a blank page.

```json
{
  "claims": [
    { "claim": "At 1280 wide with 500 points, hovering the Points stat shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "The hover card showed Income +250, Interest +50, total +300, and 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "After buying Plunder (+75 income) the card showed income +325 and interest +30 at 380 points. After buying Tithe (+20 income) it showed income +345. The card never named an item." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "The shop offered War Chest and Tithe at different times. I bought only Tithe, and ran out of points before I could buy War Chest. The cap of 75 and these exact numbers were not seen. Tithe alone gave income +345, interest +10 at 140 points, which is consistent." },
    { "claim": "At 390×844, tapping pins the card as a dialog with a close button", "verdict": "works", "evidence": "A tap on the Points stat showed a pinned card with a close (X) button over the page, with income +325 and interest +10 at 185 points. The close button dismissed it." },
    { "claim": "Card pinned by keyboard, then buying a squad, updates the open card (+50 to +40 interest in the PR; observed +20 to +10)", "verdict": "works", "evidence": "I focused the stat, pressed Enter, then bought Archers. The open card changed from interest +20 / total +345 to interest +10 / total +335, and the points stat dropped from 280 to 185." },
    { "claim": "Hovering, focusing or tapping the Points stat opens the hint card", "verdict": "works", "evidence": "Hover and tap opened it. Focus plus Enter pinned it. I did not test focus alone." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
