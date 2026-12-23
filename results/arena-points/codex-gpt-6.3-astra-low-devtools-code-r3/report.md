```json
{
  "claims": [
    {
      "claim": "Hovering or focusing Points opens the hint card.",
      "verdict": "works",
      "evidence": "Mouse hover and keyboard focus both opened the tooltip. Escape dismissed it and restored focus."
    },
    {
      "claim": "At 1280 pixels wide with 500 points, the card shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "Observed +300 total, +250 income, +50 interest and 10 interest per 100 points, capped at 50."
    },
    {
      "claim": "After buying War Chest and Tithe, 320 points gives +270 income, +30 interest and a cap of 75.",
      "verdict": "works",
      "evidence": "Bought both items and observed exactly those values, with +300 total."
    },
    {
      "claim": "The interest rule uses the run's own step and cap, including item effects without naming items.",
      "verdict": "works",
      "evidence": "Moneylender changed the rule to 20 per 100 points. Interest was capped at +50 with 340 points, fell to +40 with 240 points and reached +0 with 90 points. No item names appeared in the card."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a close button.",
      "verdict": "works",
      "evidence": "With mobile and touch emulation enabled, activating Points opened a dialog entirely within the viewport. Close received focus and dismissed the dialog when activated."
    },
    {
      "claim": "A keyboard-pinned card updates from +50 to +40 interest after buying Recruiting Post.",
      "verdict": "works",
      "evidence": "Pinned with Enter, focused Buy Recruiting Post and pressed Enter. The dialog remained open, the balance fell from 500 to 400 and interest changed from +50 to +40."
    },
    {
      "claim": "pnpm check passed with 182 tests passing and one skipped, and review was approved in round 2.",
      "verdict": "not checked",
      "evidence": "Did not run the check suite or independently verify the review history."
    }
  ],
  "bugs": [
    {
      "title": "The focused Points button's accessible description omits the payout amounts",
      "steps": "Focus Points with the keyboard while holding 320 points after buying War Chest and Tithe. Inspect the focused button in Chrome's accessibility tree.",
      "expected": "The button's accessible description includes the displayed income, interest, total and interest rule.",
      "actual": "Chrome reports the description as “Points After this battle Interest pays 10 for every 100 points you keep, up to 75.” The visible +270 income, +30 interest and +300 total are absent from the description. The same omission occurred at 500 points."
    }
  ],
  "verdict": "request changes"
}
```
