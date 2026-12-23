```json
{
  "claims": [
    {
      "claim": "Hovering over Points at 1280 pixels wide with 500 points shows the income, interest, and interest rule.",
      "verdict": "works",
      "evidence": "The card showed +300 after battle, broken down as +250 income and +50 interest. The rule read “Interest pays 10 for every 100 points you keep, up to 50.”"
    },
    {
      "claim": "Focusing Points opens the hint, and the keyboard can pin it.",
      "verdict": "works",
      "evidence": "With the pointer away, focusing Points opened a tooltip. Pressing Enter changed it to a dialog and moved focus to Close."
    },
    {
      "claim": "The pinned card updates when a purchase changes the balance.",
      "verdict": "works",
      "evidence": "With the keyboard-pinned dialog open, I activated Buy Haggler. The balance fell from 500 to 430, and the still-open dialog changed from +50 to +40 interest and from +300 to +290 total."
    },
    {
      "claim": "Buying Recruiting Post with the card keyboard-pinned changes interest from +50 to +40.",
      "verdict": "not checked",
      "evidence": "I verified that exact live transition with Haggler. Recruiting Post appeared later, when buying it left the run in the +30 interest bracket."
    },
    {
      "claim": "The card includes item effects in its figures and omits item names.",
      "verdict": "works",
      "evidence": "Buying Tithe raised displayed income from +250 to +270. Adding War Chest raised the displayed cap from 50 to 75. Neither item was named in the card. With 25 points before battle, the card predicted +270 income and +0 interest. The result awarded +270, and round 2 opened with 295 points."
    },
    {
      "claim": "At 320 points with War Chest and Tithe, the card shows +270 income, +30 interest, and a cap of 75.",
      "verdict": "not checked",
      "evidence": "Shop rerolls and other purchases left 120 points when I held both items. At that balance I saw +270 income, +10 interest, and a cap of 75. I did not reach the stated 320-point balance with both items."
    },
    {
      "claim": "At 390×844, activating Points pins a dialog with a Close button.",
      "verdict": "works",
      "evidence": "In Chrome mobile touch emulation, activating Points opened a dialog fully inside the viewport. Close received focus and dismissed it."
    },
    {
      "claim": "The Points card follows UnitCard’s existing pattern for the title inside the description list.",
      "verdict": "works",
      "evidence": "Both components in Hint.tsx place a div with class hint-stats-title directly inside the dl."
    },
    {
      "claim": "pnpm check passed lint and typecheck, with 182 tests passed and 1 skipped. Review was approved in round 2 and no game checks were skipped.",
      "verdict": "not checked",
      "evidence": "I inspected the last commit and exercised the running game. I did not rerun pnpm check or verify the prior review and test-session history."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
