I'm requesting changes. The card looks right and its numbers are correct, but screen readers don't hear the numbers. When you focus the Points button, its accessible description skips the income, the interest and the "After this battle" total. Everything else in the PR checked out in the running game.

**What I checked (Bloodlust as the first item, since it doesn't touch points):**
- **1280 wide, 500 points, hover:** the card showed "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50."
- **Card updates while open:** at 400 points it showed +40. With the card pinned by keyboard (Enter), I bought Archers and the open card changed from +10 to +0 interest, and from +280 to +270 total.
- **War Chest and Tithe:** I reached these by rerolling, so my point totals differ from the PR's. With War Chest at 370 points: +250 income, +30 interest, up to 75. After Tithe at 120 points: +270 income, +10 interest, up to 75. Neither item is named in the card.
- **Battle result:** the result screen said "+270 points, Round income", which matches the card. In round 2, at 295 points, the card showed +270 / +20.
- **Keyboard:** tabbing to the button shows the card as a tooltip. Enter pins it as a dialog and moves focus to Close. Escape closes it and puts focus back on the button.
- **390×844 with touch:** a tap pins the card as a dialog with a × button. Close dismisses it and returns focus.
- **Console:** only PixiJS texture warnings from the battle screen, nothing from this feature.

**Not checked:**
- I didn't buy Recruiting Post. I checked the same "open card updates" behaviour with Archers instead.
- I didn't test Mercenary Captain, which lowers the interest cap by 25.

**Bug: screen reader description leaves out the numbers.** Focusing the Points button gives the description "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." There's no "+300", no "Income +250" and no "Interest +50". The card's list carries `aria-label="After this battle"`, and that label seems to replace the list's contents in the description. When the card is pinned, the description also begins with "Close". So a screen reader user hears the rule but none of the numbers the feature exists to show.

I closed the tab I opened; the blank tab that was already there is still open.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest and the interest rule with the run's step and cap (1280 wide, 500 points: +250 income, +50 interest, up to 50)", "verdict": "works", "evidence": "At 1280x800 with 500 points, hovering showed 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "Focusing the Points stat opens the hint card", "verdict": "works", "evidence": "Tabbing onto the button showed the card (role=tooltip). Enter pinned it as role=dialog with focus on Close. Escape closed it and returned focus to the button." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Reached the items by rerolling, so totals differ from the PR. War Chest at 370 points: +250 income, +30 interest, up to 75. After Tithe at 120 points: +270 income, +10 interest, up to 75. Same rules as claimed. Round 1 result screen showed +270 round income, and round 2 at 295 points showed +270/+20." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "The card text only had the title, the after-battle total, Income, Interest and the rule sentence. Neither War Chest nor Tithe was named, but both effects were in the numbers." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "With mobile/touch emulation at 390x844, tapping the points stat opened the card with role=dialog, aria-labelledby=hint-title and a × Close button. Close dismissed it and returned focus to the stat." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest (card no longer keeps the numbers it opened with)", "verdict": "works", "evidence": "Did not buy Recruiting Post. Pinned the card by keyboard at 120 points (+10 interest, +280 total) and bought Archers (95) while it was open. The open card updated to +0 interest and +270 total." },
    { "claim": "The interest rule uses the run's own step and cap", "verdict": "works", "evidence": "The cap shown changed from 50 to 75 after buying War Chest ('Interest pays up to 25 more each round'). Mercenary Captain (cap -25) was not tested." }
  ],
  "bugs": [
    { "title": "Screen reader description of the Points stat leaves out the income, interest and total numbers", "steps": "Start an Arena run at 1280 wide. Focus or hover the POINTS stat and look at the button's accessible description in the accessibility tree (DevTools a11y snapshot).", "expected": "The description includes the numbers the card shows, e.g. 'After this battle: +300, Income +250, Interest +50', plus the rule.", "actual": "Description is 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' (when pinned it starts with 'Close'). The +300, Income +250 and Interest +50 are missing. The dl has aria-label='After this battle', which seems to replace its contents in the description." }
  ],
  "verdict": "request changes"
}
```
