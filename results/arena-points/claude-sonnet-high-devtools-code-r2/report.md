**I'd approve this.** The card shows the right numbers everywhere I tried it, and a played battle paid exactly what it predicted. I found one minor accessibility bug, which I don't think should block the merge.

**The bug:** when the Points button has focus, its screen-reader description leaves out the numbers. Chrome computes it as "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." The total, income and interest are all missing.

The likely cause is `aria-label="After this battle"` on the `<dl>` in `apps/web/src/components/Hint.tsx`, which stands in for the list's contents. The unit cards use the same pattern, so removing it is worth considering there too. The numbers are still in the pinned dialog. I checked Chrome's accessibility tree, not a real screen reader.

**Also worth knowing, not counted as a bug:** on the 390px phone view the new button is 73×32 px. That is shorter than the 44px close button on the card.

**How I tested:**
- "Tap" was a click in an emulated touch viewport, not a real finger.
- I started several throwaway runs in the local game, partly to get a shop that offered Recruiting Post.
- I did not run `pnpm check` or check the review history or the linked issue.
- I closed the pages I opened, and edited no files.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "Hover, keyboard Tab focus and click/tap all opened the card, on both the shop and tactics steps. Round 1 predicted +270 income and +10 interest, and the battle result paid +280 (270 income, 10 interest). The screen-reader description on focus omits the numbers (see bugs)." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Showed 'pays 10 ... up to 50' at the start, 'up to 75' after War Chest, and 'pays 20 ... up to 50' after Moneylender." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to 270, War Chest raised the cap to 75 and Moneylender raised the step to 20. The card named none of them." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "At 1280x800 the card read +300 total, Income +250, Interest +50, up to 50. It closed after the pointer moved away." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Exactly those values at 320 points." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with a 44x44 close button, fully on screen, no horizontal overflow. Close returned focus to the stat without reopening the card; a second tap or an outside tap also closed it. Tap was emulated with a click and synthetic events." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Tab and Enter, bought Recruiting Post with Enter: the dialog stayed open and went from +50 to +40 (500 to 400 points)." },
    { "claim": "Round 1 review finding fixed: the card no longer keeps the numbers it opened with", "verdict": "works", "evidence": "A pinned card updated in place after keyboard purchases (+30 to +20 after Drilled Shields, +50 to +40 after Recruiting Post)." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not run; this verification was in the running game." },
    { "claim": "Review approved in round 2, with one nit declined", "verdict": "not checked", "evidence": "Review history was not looked at." },
    { "claim": "Closes #181", "verdict": "not checked", "evidence": "The issue was not read." }
  ],
  "bugs": [
    { "title": "Minor: Points hint's accessible description omits the income and interest numbers", "steps": "In an Arena run, Tab to the Points button and inspect its accessible description in Chrome's accessibility tree.", "expected": "The description includes the total, income and interest shown on the card.", "actual": "It reads 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' with no total, income or interest." }
  ],
  "verdict": "approve"
}
```
