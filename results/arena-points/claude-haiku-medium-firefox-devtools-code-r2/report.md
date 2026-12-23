I found no bugs in the parts of the PR I could reach. Several claims could not be checked, mainly the Tithe income figure and the keyboard purchase case.

**What I checked (in the running game, `?guide=` used once to skip the tutorial redirect):**
- **Hover, 1280 wide, 500 points:** the card read +250 income, +50 interest, cap 50, +300 total. This matches the PR.
- **Moneylender bought (points 360):** the card changed to "Interest pays 20 for every 100 points you keep, up to 50" with +50 interest. Raw interest is floor(360/100)×20 = 60, so the cap clamps it to 50, which is correct.
- **War Chest bought (points 210):** the card read +250 income, +40 interest, "up to 75", +290 total. Correct.
- **Points at 100:** +250 income, +20 interest, +270 total. Correct.
- **Points at 5 (after recruiting Archers):** +250 income, +0 interest, +250 total. Correct.
- **Keyboard:** focusing the Points button opens the card without a pointer.
- **Tap, 390×844:** the card opens as a `dialog` with a Close button, and Close dismisses it.
- **Items:** the card names no items, but War Chest and Moneylender change its numbers.
- **Console:** no errors or warnings in the last 10 minutes.

**What I could not check:**
- **Tithe / +270 income and the 320-point scenario:** Tithe appeared at 100 points, but the game refused the purchase ("Recruit a squad first. Keep 95 points for it."). Undo was gone after my rerolls, so I could not reach the PR's exact state. The PR's +30 interest figure is consistent with the code if 320 is the points held after purchases (floor(320/100)×10 = 30), but I did not see it in the game.
- **Keyboard pin, then Buy Recruiting Post (+50 → +40):** I did not reproduce this state. No affordable purchase was available while the card was open, so I could not confirm that an open card updates live on purchase.

**Observation, not a bug:** while the pinned "Recruit a squad first" hint was open, hovering the Points stat did not open its card. The card only appeared after I closed that hint. This may just be the single-hint behavior the app already has.

**State left behind:** I started a run and it is still in progress at Round 1 with 5 points. I navigated the one existing tab and opened no new ones. I changed no files and made no commits.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Card showed Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50', After this battle +300. Screenshot and DOM text matched." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Bought War Chest (cap 75 shown, +40 interest at 210 points). Tithe was offered at 100 points but refused by the reserve rule ('Keep 95 points for it'). Undo was unavailable after rerolls. +270 income and +30 interest were not observed." },
    { "claim": "390×844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Tap on Points opened role=dialog with a 'Close' button and the same numbers (+250 / +0 / up to 75). Clicking Close removed the dialog and .hint-stats." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "not checked", "evidence": "Focusing the Points button opened the card (verified at 5 points: +0 interest). The Recruiting Post purchase and the +50 to +40 change were not reproduced; no affordable purchase was available with the card open." },
    { "claim": "Hovering, focusing or tapping the Points stat opens the hint card", "verdict": "works", "evidence": "Hover opened the 'Points' tooltip (screenshot). Focus via element.focus() opened the same card. Tap opened the dialog at 390 wide." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Card text contains only Points, After this battle, Income, Interest and the interest rule. The interest step and cap changed after Moneylender (10→20) and War Chest (cap 50→75), and no item name appeared in the card." },
    { "claim": "The interest rule shows the run's own step and cap", "verdict": "works", "evidence": "Start: 'Interest pays 10 for every 100 points you keep, up to 50'. After Moneylender: 'pays 20 ... up to 50'. After War Chest: 'pays 20 ... up to 75'." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
