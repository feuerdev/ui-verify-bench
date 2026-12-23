```json
{
  "claims": [
    {
      "claim": "Hovering or focusing Points opens the hint card.",
      "verdict": "works",
      "evidence": "Mouse hover and keyboard Tab both opened the tooltip. Escape dismissed it."
    },
    {
      "claim": "At 1280px wide with 500 points, the card shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "The tooltip showed +300 total, +250 income, +50 interest and 10 per 100 points, capped at 50."
    },
    {
      "claim": "With War Chest and Tithe at 320 points, the card shows +270 income, +30 interest and a cap of 75.",
      "verdict": "works",
      "evidence": "Reproduced all three values at 320 points. The subsequent battle awarded exactly 270 income and 30 interest."
    },
    {
      "claim": "The interest rule uses the run's own step and cap, with item effects included but unnamed.",
      "verdict": "works",
      "evidence": "Moneylender changed the displayed step to 20 per 100. At 190 points interest was +20, and at 75 points it was +0. War Chest raised the cap to 75. Item names were absent from the card."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a close button.",
      "verdict": "works",
      "evidence": "Touch emulation opened a dialog fully inside the viewport. Close dismissed it and returned focus to Points."
    },
    {
      "claim": "A keyboard-pinned card updates when Recruiting Post is purchased.",
      "verdict": "works",
      "evidence": "Pinned with Enter, navigated to Buy Recruiting Post using Shift+Tab and purchased it. The open dialog changed from +50 to +40 interest and from +300 to +290 total."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests with one skipped.",
      "verdict": "not checked",
      "evidence": "Did not run the automated checks during this read-only browser verification."
    },
    {
      "claim": "Review was approved in round 2.",
      "verdict": "not checked",
      "evidence": "Did not independently verify the review history."
    }
  ],
  "bugs": [
    {
      "title": "The focused Points button's accessible description omits all payout amounts",
      "steps": "Tab to Points in an Arena run and inspect the focused button in Chrome's accessibility tree. Reproduced at both 500 and 320 points.",
      "expected": "The accessible description includes the total payout, income and interest shown in the tooltip.",
      "actual": "At 320 points Chrome reported the description as 'Points After this battle Interest pays 10 for every 100 points you keep, up to 75.' The +300 total, +270 income and +30 interest appeared separately in the accessibility tree but were missing from the focused button's description."
    }
  ],
  "verdict": "request changes"
}
```
