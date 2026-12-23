All four claims in the PR work in the game. I'm still requesting changes for one small accessibility bug: screen readers don't get the card's numbers.

**What I checked** (desktop is 1280 wide, Longbowmen as the start item, which doesn't affect the economy):
- **Hover at 500 points:** the card shows "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50." No items are named.
- **Items in the numbers:** after Tithe, income went to +270. After War Chest, the cap went to 75. A second War Chest in round 2 raised it to 100. Interest matched the points held each time (400 → +40, 260 → +20, 180 → +10, 80 → +0, 350 → +30). Rerolls changed my point totals, so I didn't reproduce the PR's exact 320-point case, but every figure matched the rule.
- **The card follows the live numbers:** I pinned it by keyboard (Enter) and bought Spearmen while it stayed open. It went from +10 to +0 interest and the points went from 180 to 80. With the card open from focus in round 2, buying War Chest changed it from +30 to +20 and the cap from 75 to 100.
- **Mobile (390×844, touch):** a tap pins the card as a dialog with a close button, and it fits the screen. Closing it returns focus to the Points button.
- **Other checks:** the card also opens on the Tactics step. After a lost battle the rewards dialog showed "+270 Round income", which matches what the card had promised. In round 2 at 350 points the card showed +270 and +30. The console had only PixiJS texture warnings from the battle screen, no errors.

**The bug:** when the Points button has focus, its screen-reader description is "Points After this battle Interest pays 10 for every 100 points you keep, up to 100." Income, interest and the total are missing. The cause is `aria-label="After this battle"` on the `<dl>` in `PointsCard` (`apps/web/src/components/Hint.tsx:202`): the label replaces the list's contents in the description. UnitCard's `dl` has the same label, so this is copied from an existing pattern. But the numbers are the whole point of this card. Removing the `aria-label` from this `dl` should fix it.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest and the interest rule with the run's step and cap", "verdict": "works", "evidence": "Hover and focus at 1280 wide open a tooltip; Enter and tap pin it as a dialog. It shows 'After this battle: +N', Income, Interest and 'Interest pays 10 for every 100 points you keep, up to <cap>'." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Card read: AFTER THIS BATTLE: +300, Income +250, Interest +50, '...up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Rerolls changed my totals so I never hit exactly 320. After Tithe, income was +270. After War Chest the cap was 75 (180 points gave +10). In round 2, 350 points gave +270 and +30, up to 75. A second War Chest made the cap 100." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to 270 and War Chest raised the cap to 75 and then 100. The card never names an item." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "A tap gave role=dialog with an X close button, inside the 390 px width. Closing it returned focus to the Points button." },
    { "claim": "Card pinned by keyboard, then buying something: the open card updates its interest", "verdict": "works", "evidence": "Pinned with Enter, bought Spearmen (programmatic click) and the open dialog went from +10 to +0 interest. With the card open from focus, buying War Chest changed it from +30 to +20 and the cap from 75 to 100. I used a different item than Recruiting Post." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Read-only task; I did not run the checks." }
  ],
  "bugs": [
    { "title": "Points card's screen-reader description leaves out income, interest and total", "steps": "In an Arena run, focus the Points stat button and read its accessible description (a11y tree): it is 'Points After this battle Interest pays 10 for every 100 points you keep, up to 100.'", "expected": "The description includes the total, the income and the interest figures (e.g. +290, Income +270, Interest +20).", "actual": "The aria-label='After this battle' on the dl in PointsCard (Hint.tsx:202) replaces the list's contents, so screen-reader users hear none of the numbers the card exists to show." }
  ],
  "verdict": "request changes"
}
```
