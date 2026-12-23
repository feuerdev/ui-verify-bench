I recommend requesting changes for one accessibility bug: when the Points button is focused, its description for screen readers leaves out the income and interest numbers. What you see on screen worked in every case I tried.

**The bug:** on hover or focus, the button's description reads "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." The "+300", "Income +250" and "Interest +50" shown on the card are missing. The likely cause is `aria-label="After this battle"` on the `<dl>` in `apps/web/src/components/Hint.tsx`, which seems to replace the list's contents in that description. Removing the label should fix it, though I haven't tried that. The unit cards use the same pattern, but on this card the numbers are the main point. The fix is small, and if you don't count screen-reader focus as blocking, the rest is ready to merge.

**Checks:**
- **Payout:** the card predicted +270 at 290 points, and the battle paid 250 income and 20 interest.
- **`pnpm check`:** my run had 181 passed, 1 failed, 1 skipped. The failure was a 5-second timeout in `packages/engine/src/battle.test.ts`. That file passed 10/10 when run alone, and the pull request doesn't touch the engine.
- **Items:** I reached War Chest plus Tithe at 230 points rather than your 320, so the interest figure differs. I never held enough points to see interest paid above 50.

I didn't edit any files. In the game I started an Arena run, bought items and a squad, and lost one battle. I closed the page I opened.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "Hover showed the card; focus gave a tooltip that closed on blur; Enter and tap gave a pinned dialog. The screen-reader description on focus lacks the numbers (see bugs)." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'10 for every 100 points you keep, up to 50', then 'up to 75' after War Chest. A changed step (Moneylender) was not tried." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "After War Chest and Tithe the card showed income +270 and cap 75, with no item names." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly those values, total +300." },
    { "claim": "After War Chest and Tithe: +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Checked at 230 points, not 320: +270 income, +20 interest (correct for 230), up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Role was dialog, the close button was focused and closed it, and the card fit on screen. Tapping again or pressing outside also closed it (the outside press was simulated by script)." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card updates its interest", "verdict": "works", "evidence": "The open card went from +40 (490 points) to +30 (390 points), with the purchase also made by keyboard." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "181 passed, 1 timed out, 1 skipped; the timed-out test's file passed 10/10 when rerun alone. The run got as far as the tests." },
    { "claim": "Review approved in round 2; round 1 finding fixed; one nit declined", "verdict": "not checked", "evidence": "The review history was not looked at. The card did stay up to date while open." },
    { "claim": "Closes #181", "verdict": "not checked", "evidence": "The issue was not opened." }
  ],
  "bugs": [
    { "title": "Points hint description omits the income and interest numbers", "steps": "Open an Arena run, focus or hover the Points button, and read its accessible description in the accessibility tree.", "expected": "The description includes the total, income and interest shown on the card.", "actual": "It reads 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' with no total, income or interest values." }
  ],
  "verdict": "request changes"
}
```
