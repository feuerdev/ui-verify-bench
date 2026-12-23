**Verdict: request changes**, for one small accessibility bug. The card's numbers, pinning and live updates worked in everything I tried.

**The bug:** when you focus the Points button, its accessible description leaves out the numbers. Chrome computes it as "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." The total, income and interest are all missing.

The likely cause is the `aria-label` on the `<dl>` in `PointsCard` (`apps/web/src/components/Hint.tsx:202`), which stands in for the list's contents, including the title line with the total. Removing that label should fix it, though I haven't tried it. `UnitCard` uses the same pattern, but here the numbers are the point of the card. Pressing Enter pins the card, where the numbers are in the page and can be read. I did not test with a real screen reader.

**Also noticed, not counted as a bug:** at 390 px wide the Points button is about 71×32 px. That is shorter than the 44 px minimum the stylesheet gives the Replay link next to it.

After one round-1 battle the payout matched the card: 125 points + 280 = 405. I closed the pages I opened.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest for the points held", "verdict": "works", "evidence": "Hover, Tab focus and tap at 390 px all opened the card with correct visible numbers. After a battle from 125 points with a card showing +280, the total became 405. The focus description omits the numbers (see bugs)." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'10 for every 100 points you keep, up to 50' at the start, and 'up to 75' after buying War Chest. A changed step (Moneylender) was not tested." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With Tithe and War Chest owned, the card showed income +270 and cap 75 and named neither item." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Card showed After this battle +300, Income +250, Interest +50, up to 50." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "I did not reproduce exactly 320 points. At 125 points the card showed +270, +10, up to 75; at 405 points it showed +270, +40, up to 75. Both match the rule." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "role=dialog with focus on Close. Close removed the card and returned focus to the Points button. A second tap and an outside pointerdown also closed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "With the card pinned, focused Buy and pressed Enter: the card stayed open and went from +50 to +40 (total +300 to +290) as points went 500 to 400. This needed a viewport tall enough that focusing Buy did not scroll, since scrolling closes the card." },
    { "claim": "Round 1 review finding fixed: the card no longer keeps the numbers it opened with", "verdict": "works", "evidence": "The open pinned card updated after the purchase." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Review approved in round 2", "verdict": "not checked", "evidence": "I did not look at the review history." }
  ],
  "bugs": [
    { "title": "Points hint's accessible description omits the total, income and interest", "steps": "Open an Arena run, Tab to the Points button and inspect its accessible description while the tooltip is open.", "expected": "The description includes 'After this battle: +300', income +250 and interest +50, as shown on screen.", "actual": "The description is 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' The numbers in the dl are missing, apparently because its aria-label replaces its contents." }
  ],
  "verdict": "request changes"
}
```
