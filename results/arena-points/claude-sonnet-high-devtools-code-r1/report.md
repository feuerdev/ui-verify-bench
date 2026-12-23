**Verdict: approve.** The hint does what the PR describes. I found one minor screen-reader gap that I'd fix in a follow-up or before merging, but I wouldn't block on it.

- **Numbers:** they matched real payouts. In round 1 the card forecast +250 and the game paid +250. In round 2 it forecast +290 (270 income and 20 interest) and the game paid exactly that.
- **Screen-reader gap:** when the Points button is focused, its description reads "Points After this battle Interest pays 10 for every 100 points you keep, up to 75." The total, income and interest are missing. The likely cause is the `aria-label` on the `<dl>` in `PointsCard` (`apps/web/src/components/Hint.tsx`), which stands in for its contents. The unit card uses the same pattern. Opening the card as a dialog does expose the numbers.

Two smaller observations, which I haven't counted as bugs:
- **Pinned card overlap:** after a purchase, the "−100" chip pushes the Points stat left, and the pinned card covers part of it until the chip disappears.
- **Touch target:** on a phone the Points button is 32 px tall, while the card's close button is 44 px.

**Not checked:**
- **`pnpm check` and review history:** the checkout has no `node_modules`, and I was asked not to change files.
- **A changed interest step:** Moneylender never appeared in the shops I rerolled.
- **A real finger tap:** the phone emulation still sent mouse events.

I closed all the pages I opened.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest for the points held", "verdict": "works", "evidence": "Hover and Tab focus opened a tooltip, and click or Enter pinned a dialog. Forecasts matched real payouts: +250 in round 1 and +290 (270 income, 20 interest) in round 2." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Showed 'pays 10 for every 100 points you keep, up to 50' by default and 'up to 75' after buying War Chest. A changed step (Moneylender) is listed separately as not checked." },
    { "claim": "A run with a changed interest step shows that step", "verdict": "not checked", "evidence": "Moneylender never appeared in the shops rerolled. The code passes interestStep from the run, but I did not see it in the game." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to 270, War Chest raised the cap to 75, and Royal Treasury showed income 225. No item names appeared on the card." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly those values at 1280x800 and 500 points, with a total of +300." },
    { "claim": "After buying War Chest and Tithe: +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Saw exactly those values with both items at 395 points, not the PR's 320. Also +270/+20 at 205 and +270/+40 at 495, all up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "A click under 390x844 touch emulation opened role=dialog with a 44x44 close button, with no horizontal overflow. An outside click closed it. The emulation sent mouse pointer events, so a real finger tap was not tested." },
    { "claim": "Card pinned by keyboard, then buying Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter at 540 points (+50), bought Recruiting Post with Enter, and the same open dialog showed +40 at 440 points." },
    { "claim": "Round 1 review fix: the card no longer keeps the numbers it opened with", "verdict": "works", "evidence": "The pinned card updated live on buying Tithe, undoing it, rebuying it, selling a squad and buying Recruiting Post." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "The checkout has no node_modules, and I did not install anything because the task is read only." }
  ],
  "bugs": [
    { "title": "Minor: the Points button's accessible description omits the income and interest numbers", "steps": "Open an Arena run, Tab to the Points button without activating it, and read its accessible description.", "expected": "The description includes the total, income and interest shown on the card.", "actual": "It reads 'Points After this battle Interest pays 10 for every 100 points you keep, up to N.' with no total, income or interest amounts. The aria-label on the card's dl appears to replace its contents." }
  ],
  "verdict": "approve"
}
```
