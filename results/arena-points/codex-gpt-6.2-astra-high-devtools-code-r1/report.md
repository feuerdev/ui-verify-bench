```json
{
  "claims": [
    {
      "claim": "Hovering over Points at 1280 pixels wide shows the current battle economy.",
      "verdict": "works",
      "evidence": "At 500 points, the tooltip showed +300 total, +250 income and +50 interest. The rule said 10 per 100 points held, up to 50."
    },
    {
      "claim": "Focusing Points opens the hint card.",
      "verdict": "works",
      "evidence": "With the pointer over Shop, Shift+Tab moved focus to Points and opened the tooltip. Enter pinned it and focused Close."
    },
    {
      "claim": "War Chest and Tithe affect the numbers without being named in the card.",
      "verdict": "works",
      "evidence": "After both purchases, the balance was 320. The card showed +270 income, +30 interest, +300 total and a cap of 75. Neither item name appeared."
    },
    {
      "claim": "The card uses the run's interest step and cap to explain the payout.",
      "verdict": "works",
      "evidence": "With Moneylender and War Chest, the rule changed to 20 per 100, up to 75. At balances of 25, 295 and 605, the card forecast interest of 0, 40 and 75. The battle results matched all three forecasts."
    },
    {
      "claim": "A keyboard-pinned card updates when Recruiting Post is bought.",
      "verdict": "works",
      "evidence": "I pinned Points with Enter, tabbed to Buy Recruiting Post and pressed Enter. The dialog stayed open as the balance went from 500 to 400, interest from +50 to +40 and the total from +320 to +310."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a close button.",
      "verdict": "works",
      "evidence": "In Chrome touch emulation, a synthetic touch-pointer activation opened a Points dialog fully inside the viewport. Close received focus and dismissed it. I did not test a physical touchscreen."
    },
    {
      "claim": "PointsCard follows UnitCard's existing pattern for the title inside the description list.",
      "verdict": "works",
      "evidence": "Both components in the last commit put a div with the hint-stats-title class directly inside the dl."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests, with one skipped.",
      "verdict": "not checked",
      "evidence": "The supplied checkout had no installed node_modules. I did not install dependencies or rerun the suite."
    },
    {
      "claim": "Round two approved the PR, the original browser verification skipped nothing, and the PR closes issue #181.",
      "verdict": "not checked",
      "evidence": "I inspected the last commit and the running game. I did not inspect the hosted review, the original verification session or the issue state."
    }
  ],
  "bugs": [
    {
      "title": "The focused Points button's accessible description omits the payout",
      "steps": "At 500 points, tab to Points and inspect the focused button in Chrome's accessibility tree.",
      "expected": "The button's tooltip description conveys the +250 income, +50 interest and +300 total shown on screen.",
      "actual": "Chrome reported the description as “Points After this battle Interest pays 10 for every 100 points you keep, up to 50.” All three payout amounts were missing."
    },
    {
      "title": "Moving the pointer away hides the tooltip while Points still has keyboard focus",
      "steps": "Tab to Points, move the pointer over the focused button, then move it to the Shop heading without clicking.",
      "expected": "The tooltip stays visible while Points retains keyboard focus.",
      "actual": "The tooltip disappeared. I confirmed Points was still the active element."
    },
    {
      "title": "Escape from Points can move focus to a previously inspected unit",
      "steps": "Open Shield Infantry Inspect and dismiss it with Escape. Focus Points using the keyboard, then press Escape on its unpinned tooltip.",
      "expected": "The tooltip closes and keyboard focus stays on Points.",
      "actual": "The tooltip closed and focus jumped back to Shield Infantry Inspect."
    }
  ],
  "verdict": "request changes"
}
```
