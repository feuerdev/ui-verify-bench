I found no bugs in the pull request, so my verdict is **approve**. The Points card opened by hover, keyboard focus, Enter and tap, and its numbers updated while pinned. I fought round 1 with 80 points: the card said +270, and the points went from 80 to 350.

- **Cosmetic nit, not counted as a bug:** after a purchase, the −80 or +100 badge shifts the Points button, but a pinned card stays where it opened. At 1280 wide it then covers part of the "Points" label. The numbers and the close button are unaffected.
- **Exact examples:** the shop rolled differently from the PR author's, so I checked the same behaviour at other point totals. Recruiting Post gave "+1 squad slot" and changed no income. Buying it moved interest from +10 to +0, only because of the points spent.
- **Not checked:** `pnpm check`, the review history, and Moneylender's raised interest step.
- **Tap:** I tested it with a click in an emulated 390×844 touch viewport, not on a real device.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "At 1280 wide with 500 points: +300 total, income +250, interest +50, up to 50. The card closed when the pointer moved away." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Focus gave a tooltip linked by aria-describedby and blur closed it. Enter pinned it as a dialog with Close focused. Escape closed it and returned focus to the button." },
    { "claim": "Tapping opens the card; at 390x844 it pins as a dialog with a close button", "verdict": "works", "evidence": "In the emulated touch viewport it had role=dialog and a focused Close button, with no horizontal overflow. Close dismissed it and returned focus." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Cap read 50, then 75 after one War Chest and 100 after a second. Step read 10. A changed step (Moneylender) was not tried." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Income went 250 to 270 to 290 with two Tithes, and the card named no items." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Same behaviour at other totals: War Chest at 420 points showed +40 interest, up to 75. Tithe raised income to 270. The exact 320-point state was not reproduced." },
    { "claim": "A card pinned by keyboard updates when a purchase is made (Recruiting Post: +50 to +40 interest)", "verdict": "works", "evidence": "Pinned by Enter, then bought War Chest by keyboard: the open card went from +50 to +40. Buying Recruiting Post later with the card open took interest from +10 to +0, and Undo restored +10." },
    { "claim": "The card's numbers match what the battle pays (implied by 'this battle's income and interest')", "verdict": "works", "evidence": "The card showed +270 at 80 points, the result screen showed +270, and the next round had 350." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Review approved in round 2; round 1 finding fixed and one nit declined", "verdict": "not checked", "evidence": "Review history was not looked at. The card did stay up to date while open." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
