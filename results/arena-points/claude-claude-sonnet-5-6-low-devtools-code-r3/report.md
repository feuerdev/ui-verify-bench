I checked the PR in the running game. The numbers and interactions work, but I found one accessibility bug: **on focus or hover, a screen reader gets the card without this battle's numbers**, so I recommend requesting changes. It's a small fix.

**The bug**
- The button's accessible description reads "Points After this battle Interest pays 10 for every 100 points you keep, up to 50."
- The +300 total, +250 income and +50 interest are missing.
- The likely cause is the `aria-label="After this battle"` on the `<dl>` in `apps/web/src/components/Hint.tsx`. The description seems to take that label in place of the list's contents. Removing it should fix this, since the visible title already says the same thing, but I haven't tried it.
- Pinning the card with Enter opens a dialog whose contents can be read, so there is a workaround.

**Also checked**
- **Prediction vs payout:** the card said +290 before round 1's battle, and the game paid 270 income and 20 interest.
- **Closing and focus:** Escape and the close button both close the pinned card and return focus to the Points button.
- **Tactics step:** the card opens there too.
- **`pnpm check`:** it passed with 182 tests and 1 skipped. pnpm installed packages in the repository before running, and `git status` was clean afterwards.

My point totals differed from the PR's because the shop is random, but they fell in the same interest brackets. The console showed two PixiJS texture warnings and a form-field notice; none appears to come from this change.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "Hover and Tab focus opened a tooltip, and tap at 390x844 opened a dialog, each showing income and interest. The screen-reader description omits the numbers (see bugs)." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'Interest pays 10 for every 100 points you keep, up to 50', changing to 75 after buying War Chest. A changed step (Moneylender) was not tried." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Income went to +270 after Tithe and the cap to 75 after War Chest; neither item is named on the card." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "I ran it: lint and typecheck passed, 182 tests passed, 1 skipped." },
    { "claim": "Review approved in round 2; the stale-numbers finding was fixed and a nit declined", "verdict": "not checked", "evidence": "I did not look at the review history. The open card did update live in the game." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Saw exactly these values, with a total of +300." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "With both items at 310 points (same interest bracket, not exactly 320): +270, +30, up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with a close button, no horizontal overflow, and the button closed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card updates (+50 to +40)", "verdict": "works", "evidence": "The pinned card stayed open and went from +30 to +20 on buying Recruiting Post (310 to 210 points). It also went from +50 to +40 on buying War Chest." }
  ],
  "bugs": [
    { "title": "Points hint's accessible description leaves out the income and interest numbers", "steps": "Start an Arena run, focus or hover the Points button, and read its accessible description in the accessibility tree.", "expected": "The description includes the total, income and interest shown on the card.", "actual": "It reads 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' with no +300, +250 or +50." }
  ],
  "verdict": "request changes"
}
```
