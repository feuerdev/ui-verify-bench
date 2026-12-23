The card displayed the expected initial values, updated while pinned during a keyboard purchase, and opened as a dialog at mobile width. I found an accessibility issue: the focused Points button’s accessible description omits the income and interest amounts.

I did not reproduce the War Chest and Tithe scenario or rerun `pnpm check`. I also did not independently verify the reported review history. The game page I opened was closed.

```json
{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest and the run's interest rule.",
      "verdict": "broken",
      "evidence": "Hover and focus opened the card, and a click under 390×844 touch emulation pinned it. At 500 points it displayed income +250, interest +50, and 10 per 100 points up to 50. However, the focused button's accessible description omitted the income and interest amounts."
    },
    {
      "claim": "At 1280 wide and 500 points, hover shows +250 income, +50 interest, up to 50.",
      "verdict": "works",
      "evidence": "Hover at 500 points showed +250 income, +50 interest and a cap of 50. The browser's initial viewport width was not independently confirmed as 1280."
    },
    {
      "claim": "After buying War Chest and Tithe, 320 points produces +270 income, +30 interest and a cap of 75; items are included but not named.",
      "verdict": "not checked",
      "evidence": "I did not obtain and buy those two items."
    },
    {
      "claim": "At 390×844, tapping pins the card as a dialog with a close button.",
      "verdict": "works",
      "evidence": "At 390×844 with touch emulation, activating Points opened a pinned element with role dialog and a Close button; Close dismissed it."
    },
    {
      "claim": "A card pinned by keyboard updates from +50 to +40 interest after buying Recruiting Post.",
      "verdict": "works",
      "evidence": "I focused Points, pressed Enter, focused Buy Recruiting Post and pressed Enter. Points fell from 500 to 400 and the still-open card changed from +50 to +40 interest."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests, with one skipped.",
      "verdict": "not checked",
      "evidence": "I did not rerun pnpm check."
    },
    {
      "claim": "The review was approved in round 2 after fixing stale card values, and the dl title structure followed UnitCard's pattern.",
      "verdict": "not checked",
      "evidence": "I did not inspect the review history or compare the title structure with UnitCard."
    }
  ],
  "bugs": [
    {
      "title": "Focused Points hint omits amounts from its accessible description",
      "steps": "Focus the Points button with the hint closed and inspect its accessible description.",
      "expected": "The description conveys the current income and interest amounts along with the rule.",
      "actual": "The accessibility tree describes 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50' but omits the +250 income, +50 interest and +300 total displayed in the card."
    }
  ],
  "verdict": "request changes"
}
```
