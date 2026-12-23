I'd approve. The Points card showed correct numbers in every state I tried, and the payout after a real battle matched it. I found one minor accessibility problem that I don't think should block the merge.

**The problem:** when the button is focused, screen readers don't get the numbers. Chrome gave the button this description: "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." The total, income and interest are all missing. The likely cause is `aria-label="After this battle"` on the `<dl>` in `apps/web/src/components/Hint.tsx`, which stands in for the list's contents in the description. Dropping that label should fix it. The unit card labels its stats list the same way.

**Also checked:**
- **Payout:** at 105 points the card said +270 income and +10 interest, and the battle paid exactly that.
- **Moneylender:** at 245 points the card said "pays 20 for every 100" and showed +40 interest.
- **Closing:** Escape, the Close button, tapping outside and moving the mouse away all closed the card.
- **Layout:** the card also works on the Tactics step, and fits at 320 wide with no sideways scroll.
- **Tap target:** on a phone the Points button is about 68×32 px. That's a bit short for a finger, though I wouldn't call it a bug.

I didn't run `pnpm check`, since you asked for read-only work, and I couldn't verify the review history. I played one round in a separate browser context, so that test run may still exist in the game. I closed the page I opened.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest for the points held", "verdict": "works", "evidence": "Hover, keyboard focus and phone tap each opened the card. At 105 points it said +270 income and +10 interest, and the battle then paid '270 income and 10 interest' (+280). Screen reader description omits the numbers (see bugs)." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'10 for every 100, up to 50' at the start, 'up to 75' after War Chest, '20 for every 100, up to 75' after Moneylender." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to +270, War Chest raised the cap to 75 and Moneylender the step to 20. The card named none of them." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly those values, total +300, at 1280x800." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "At 385 points with both items the card showed +270, +30, up to 75. I did not reach exactly 320 with both; at 320 with War Chest and no Tithe it showed +250, +30, up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "The card pinned with a focused Close button. Close dismissed it and returned focus to the Points button, and a tap outside also dismissed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter, then bought with Enter on the Buy button. The card stayed open and changed from +50 to +40 as points went 500 to 400." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not run, to keep the work read-only." },
    { "claim": "Review approved in round 2 after fixing stale numbers; one nit declined", "verdict": "not checked", "evidence": "No review history was inspected. The open card did update after a purchase." }
  ],
  "bugs": [
    { "title": "Minor: screen reader description of the Points hint omits total, income and interest", "steps": "Open an Arena run, focus the Points button and read its accessible description in the accessibility tree.", "expected": "The description includes the amount after this battle, the income and the interest.", "actual": "'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' No total, income or interest values. Likely caused by the aria-label on the card's dl." }
  ],
  "verdict": "approve"
}
```
