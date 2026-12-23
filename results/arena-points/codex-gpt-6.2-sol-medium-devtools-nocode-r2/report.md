```json
{
  "claims": [
    {
      "claim": "Hovering over Points at 1280 px shows +250 income, +50 interest, and a cap of 50 at 500 points.",
      "verdict": "works",
      "evidence": "The card showed +300 after the battle, split into +250 income and +50 interest. The rule said 10 per 100 points kept, up to 50. Moving the pointer away dismissed the card."
    },
    {
      "claim": "Keyboard focus opens the Points hint.",
      "verdict": "works",
      "evidence": "Shift+Tab onto Points opened the visible hint. Escape dismissed it and left focus on Points."
    },
    {
      "claim": "At 320 points with War Chest and Tithe, the hint shows +270 income, +30 interest, and a cap of 75 without naming either item.",
      "verdict": "works",
      "evidence": "With both items active at 320 points, the card showed +300 total, +270 income, +30 interest, and a cap of 75. It contained no item names. The battle result paid the same amounts."
    },
    {
      "claim": "The rule and interest amount use the run's current rate and cap.",
      "verdict": "works",
      "evidence": "Buying Moneylender changed the open card's rule from 10 to 20 per 100 points, with the cap still at 75. The card showed +75 interest at 800 points and +60 at 330 points."
    },
    {
      "claim": "A card pinned by keyboard updates from +50 to +40 interest after buying Recruiting Post.",
      "verdict": "works",
      "evidence": "At 500 points, I pinned the card with Enter, tabbed to Buy Recruiting Post, and pressed Enter. The balance dropped to 400 and the same open card updated from +50 to +40 interest."
    },
    {
      "claim": "At 390×844, activating Points pins a dialog with a Close button.",
      "verdict": "works",
      "evidence": "A DevTools click in the touch-emulated viewport opened a Points dialog fully inside the viewport and moved focus to Close. The Close button dismissed the dialog and returned focus to Points. Clicking outside also dismissed it."
    },
    {
      "claim": "A touch tap opens the mobile Points dialog.",
      "verdict": "not checked",
      "evidence": "DevTools delivered a mouse pointer event in the touch-emulated viewport, so I verified activation and dismissal without verifying touch input."
    },
    {
      "claim": "pnpm check passed lint, typecheck, and 182 tests with one skipped. Review approved the PR in round 2.",
      "verdict": "not checked",
      "evidence": "The browser session did not verify the check output or review history."
    }
  ],
  "bugs": [
    {
      "title": "The Points button's accessible description omits the payout amounts",
      "steps": "Start an Arena run with 500 points. Tab to Points and inspect the focused button in Chrome's accessibility tree.",
      "expected": "The focused button's hint description includes the upcoming income and interest amounts.",
      "actual": "Chrome exposes the description as “Points After this battle Interest pays 10 for every 100 points you keep, up to 50.” The visible +250 income and +50 interest appear in the card's accessibility subtree but are missing from the description attached to the focused button."
    }
  ],
  "verdict": "request changes"
}
```
