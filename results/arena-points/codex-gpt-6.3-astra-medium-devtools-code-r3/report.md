```json
{
  "claims": [
    {
      "claim": "Hovering or focusing Points opens the hint card.",
      "verdict": "works",
      "evidence": "Mouse hover and keyboard focus both opened the tooltip. Enter pinned it as a dialog."
    },
    {
      "claim": "At 1280 pixels wide with 500 points, the card shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "The card showed +300 total, +250 income, +50 interest and 10 interest per 100 points, up to 50."
    },
    {
      "claim": "With War Chest and Tithe at 320 points, the card shows +270 income, +30 interest and a cap of 75.",
      "verdict": "works",
      "evidence": "Reproduced all three values and the +300 total in round 3."
    },
    {
      "claim": "The card uses the run's own interest step and cap, including item effects without naming items.",
      "verdict": "works",
      "evidence": "With Moneylender and War Chest, the rule changed to 20 per 100, up to 75. At 495 points, interest was capped at +75. No item names appeared in the card."
    },
    {
      "claim": "The displayed amounts reflect this battle's payout.",
      "verdict": "works",
      "evidence": "At 290 points, the card predicted +270 income and +20 interest. The battle result confirmed both figures, and the next round started at 580 points. A separate battle at 70 points paid the predicted +270 with zero interest."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a close button.",
      "verdict": "works",
      "evidence": "In touch emulation, tapping opened a dialog fully within the viewport. Close received focus and dismissed the card when tapped."
    },
    {
      "claim": "A keyboard-pinned card updates from +50 to +40 interest when buying Recruiting Post.",
      "verdict": "works",
      "evidence": "Pinned with Enter at 500 points and activated Buy Recruiting Post with Enter. The dialog remained open, the balance fell to 400, interest changed to +40 and the total changed to +290."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests with one skipped.",
      "verdict": "not checked",
      "evidence": "Did not run the automated checks during read-only browser verification."
    },
    {
      "claim": "The review was approved in round 2 after fixing stale values.",
      "verdict": "not checked",
      "evidence": "Verified the live update behavior independently. Did not inspect the review history."
    }
  ],
  "bugs": [
    {
      "title": "Escape on the Points tooltip can move keyboard focus to a previously pinned unit",
      "steps": "Pin the Shield Infantry inspection card, dismiss it with Escape, then navigate to Points with the keyboard. While the unpinned Points tooltip is visible, press Escape.",
      "expected": "The tooltip closes and keyboard focus stays on Points.",
      "actual": "The tooltip closes and focus jumps back to Shield Infantry. I also reproduced the reverse direction after pinning Points and then dismissing a unit tooltip."
    },
    {
      "title": "The Points button's accessible description omits the payout amounts",
      "steps": "Focus Points and inspect the button's accessible description in Chrome DevTools.",
      "expected": "The description includes the income, interest and total shown in the tooltip.",
      "actual": "At 500 points, Chrome reported 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' The visible +300 total, +250 income and +50 interest were absent from the button's description."
    }
  ],
  "verdict": "request changes"
}
```
