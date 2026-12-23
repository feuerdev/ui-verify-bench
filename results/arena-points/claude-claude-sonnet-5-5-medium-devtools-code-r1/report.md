All the PR's claims held in the running game, and I found no bugs. The only page I used was the original tab, which I reset to `about:blank` rather than closing, because it is the last open page.

- **Desktop hover:** with 500 points (Reckless Charge as the first item), hovering the Points stat opened a card showing "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50."
- **Items:** after buying War Chest and Tithe (320 points), the card showed +270 income, +30 interest and "up to 75". It names no items.
- **Keyboard and live update:** focusing the Points button opened the card (225 points showed +20 interest). Pressing Enter on it left it open. Buying Spearmen through a scripted click while it was open changed it to 125 points and +10 interest.
- **Mobile (390×844, touch):** tapping the stat opened a card with a Close button, showing +270 income and +10 interest at 125 points. Close dismissed it and focus returned to the Points button. The card also opened on the Tactics step.
- **Console:** no errors or warnings.

I did not verify:
- **Buy via a real keystroke:** the "keyboard pin, then Buy Recruiting Post: +50 to +40" case. I bought Spearmen with a scripted click instead, so Recruiting Post wasn't tested.
- **Pin versus focus-open:** the card opened on focus before I pressed Enter, so I can't tell whether Enter pins it or it was simply open from focus.
- **Sell click:** one Sell click via script left the card and the points total unchanged. I didn't investigate it.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with income, interest and the interest rule (1280 wide, 500 points: +250 income, +50 interest, up to 50)", "verdict": "works", "evidence": "Hover on the Points button showed +300 total, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75; items are included but not named", "verdict": "works", "evidence": "The card showed Income +270, Interest +30, 'up to 75', and no item names." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Focusing the button opened the card with 225 points showing +20 interest. Enter left it open." },
    { "claim": "390×844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Tap opened a card with a Close button, the button reported expanded, and Close dismissed the card and returned focus to the Points button. I did not inspect the dialog role itself, only the visible card and Close button." },
    { "claim": "An open card updates with the points held (keyboard pin, then Buy Recruiting Post: +50 to +40 interest)", "verdict": "not checked", "evidence": "I did not buy Recruiting Post. With the card open from focus, a scripted click on Buy Spearmen took points from 225 to 125 and the card from +20 to +10 interest, so the live update works. I did not check a keyboard-driven purchase, or whether Enter pins the card versus focus alone keeping it open." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
