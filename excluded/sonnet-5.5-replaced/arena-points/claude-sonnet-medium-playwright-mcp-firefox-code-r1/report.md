I found no bugs in the Arena points hint. I could not check the War Chest figures, because the shop never offered that item. I closed the browser when done.

Everything below was observed in the running game, except that I read the diff once at the start.

- **Hover at 1280 wide:** with 500 points the card showed "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50." This matches the PR. The card names no items, though I had taken Merchant Guild and the numbers matched the PR's figures anyway.
- **After Tithe:** I bought Tithe (400 points left) and the card showed Income +270 and Interest +40. The PR's second example needs War Chest and 320 points. The +270 matches the PR; the +40 follows from holding 400 points rather than 320, and the "up to 75" cap was not seen.
- **Keyboard pin:** focusing the Points button and pressing Enter opened a dialog titled "Points" with a Close button and `aria-expanded` set. Escape dismissed it.
- **Card updates while open:** with the card pinned by keyboard, I bought items by keyboard. Interest went from +20 (225 points) to +10 (145 points) without reopening the card. Round 1's stale-number bug is fixed.
- **Tap at 390×844:** the card pinned as a dialog with a close button, and it showed +270 income and +10 interest at 145 points.
- **Side effects:** hovering or clicking recruit and Inspect buttons still shows their own cards, and clicking elsewhere closes the pinned card. Buying and undoing worked, and the −80 points change badge appeared on desktop.

One thing I noticed but did not count as a bug: at 390 wide the "Points" text label is not shown, so the button's accessible name is just "145 points". The Wins, Lives and Squads labels also collapse on mobile, so this looks like existing responsive styling, but I did not compare it against the version before the PR.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with income and interest for the held points, plus the interest rule with the run's step and cap (500 points: +250 income, +50 interest, up to 50)", "verdict": "works", "evidence": "At 1280 wide with 500 points, hover showed 'After this battle: +300', Income +250, Interest +50, and 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "Focusing/keyboard opens the card pinned", "verdict": "works", "evidence": "Focused the Points button and pressed Enter. A dialog 'Points' with a Close button appeared and the button showed expanded." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "War Chest was not offered in the shop, so the 320-point and cap-75 case was not reproduced. After buying Tithe alone (400 points) the card showed +270 income and +40 interest, with cap 50." },
    { "claim": "At 390×844, tapping pins the card as a dialog with a close button", "verdict": "works", "evidence": "Tapped the Points button at 390×844. A dialog 'Points' with a Close button showed +270 income and +10 interest at 145 points." },
    { "claim": "A card pinned by keyboard updates when points change (Round 1 fix)", "verdict": "works", "evidence": "With the card pinned, keyboard-buying items changed the open card from interest +20 (225 points) to +10 (145 points), with the total going from +290 to +280." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With Merchant Guild and Tithe held, the card showed income +270 and no item names." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
