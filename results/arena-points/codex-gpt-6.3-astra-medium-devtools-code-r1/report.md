```json
{
  "claims": [
    {
      "claim": "Hovering or focusing Points opens the hint card.",
      "verdict": "works",
      "evidence": "Mouse hover and keyboard focus both opened the tooltip. Enter pinned it, and Escape dismissed it and restored focus."
    },
    {
      "claim": "At 1280 pixels wide with 500 points, the card shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "Observed +300 total, +250 income, +50 interest and 10 per 100 points, capped at 50."
    },
    {
      "claim": "With War Chest and Tithe at 320 points, the card shows +270 income, +30 interest and a cap of 75.",
      "verdict": "works",
      "evidence": "Reproduced all three values at exactly 320 points. Neither item was named in the card."
    },
    {
      "claim": "The card uses the run's own interest step and cap.",
      "verdict": "works",
      "evidence": "With Moneylender and War Chest, the rule changed to 20 per 100, capped at 75. At 240 points the card showed +40 interest. A separate run at 750 points correctly capped interest at 50."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a close button.",
      "verdict": "works",
      "evidence": "In touch-enabled mobile emulation, a simulated touch pointer sequence opened a dialog fully inside the viewport. Close dismissed it and restored focus."
    },
    {
      "claim": "Buying Recruiting Post while the card is keyboard-pinned updates interest from +50 to +40.",
      "verdict": "works",
      "evidence": "Pinned with Enter, focused Buy Recruiting Post and pressed Enter. The dialog remained open as the balance changed from 500 to 400 and interest from +50 to +40."
    },
    {
      "claim": "The displayed income and interest predict the battle payout.",
      "verdict": "works",
      "evidence": "At 300 points, the Tactics card predicted +270 income and +30 interest. The completed battle awarded exactly that, and round 2 opened with 600 points. At zero points, another card correctly showed +0 interest."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests with one skipped.",
      "verdict": "not checked",
      "evidence": "I did not rerun the automated checks during this read-only browser verification."
    },
    {
      "claim": "The PR was approved in review round 2.",
      "verdict": "not checked",
      "evidence": "I did not independently verify the review history."
    }
  ],
  "bugs": [
    {
      "title": "The focused Points button's accessible description omits the payout amounts",
      "steps": "Tab to Points in an Arena run and inspect the focused button's description in Chrome DevTools' accessibility snapshot. Compare it with the visible tooltip.",
      "expected": "The accessible description includes the predicted total, income and interest amounts alongside the interest rule.",
      "actual": "At 240 points, the visible tooltip showed +310 total, +270 income and +40 interest. Chrome exposed the button description as 'Points After this battle Interest pays 20 for every 100 points you keep, up to 75.' All three payout amounts were missing. The same omission occurred at zero points."
    }
  ],
  "verdict": "request changes"
}
```
