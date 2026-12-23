```json
{
  "claims": [
    {
      "claim": "Hovering or focusing Points opens a card showing this battle’s income and interest.",
      "verdict": "works",
      "evidence": "At 1280 pixels wide with 500 points, both hover and Tab focus opened a tooltip showing +250 income, +50 interest and +300 total. In a later battle, the card predicted +290 at 210 points. The result awarded 270 income and 20 interest, bringing the balance to 500."
    },
    {
      "claim": "War Chest and Tithe are included in the numbers without being named.",
      "verdict": "works",
      "evidence": "With both items owned and 320 points held, the card showed +270 income, +30 interest and +300 total. The rule read “Interest pays 10 for every 100 points you keep, up to 75.” Neither item appeared by name."
    },
    {
      "claim": "The interest rule uses the run’s own step and cap.",
      "verdict": "works",
      "evidence": "The starting rule was 10 per 100, capped at 50. With Moneylender and War Chest, it changed to 20 per 100, capped at 75. The card showed +40 interest at 255 points and +75 at 640 points."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a close button.",
      "verdict": "works",
      "evidence": "In Chrome’s 390×844 mobile viewport, a simulated touch sequence opened a Points dialog fully inside the viewport. Close received focus and dismissed it. This was an emulated tap."
    },
    {
      "claim": "A keyboard-pinned card updates when Recruiting Post is bought.",
      "verdict": "works",
      "evidence": "Enter pinned the card at 500 points. Activating Buy Recruiting Post with Enter left the dialog open as the balance fell to 400, interest changed from +50 to +40, and the total changed from +300 to +290."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests, with one skipped.",
      "verdict": "not checked",
      "evidence": "The supplied checkout had no root node_modules directory. I did not install dependencies or rerun the suite."
    },
    {
      "claim": "The title div inside the dl follows UnitCard’s existing pattern.",
      "verdict": "works",
      "evidence": "In the last commit, PointsCard and UnitCard both render a hint-stats-title div directly inside their stats dl."
    },
    {
      "claim": "The PR closes #181, was approved in round 2, and the author ran every listed manual check.",
      "verdict": "not checked",
      "evidence": "I inspected the last commit and tested the running game. I did not independently verify the issue status, review history or the author’s test session."
    }
  ],
  "bugs": [
    {
      "title": "Escape on the Points tooltip moves keyboard focus to a previously inspected unit",
      "steps": "In round 2, click Shield Infantry Inspect and press Escape. Click the Round 2 heading, then press Tab twice to move through Replay round 1 to Points. With the Points tooltip open, press Escape.",
      "expected": "The tooltip closes and keyboard focus stays on Points.",
      "actual": "The tooltip closed, but focus jumped back to Shield Infantry Inspect in the Army section. I reproduced the focus jump twice."
    }
  ],
  "verdict": "request changes"
}
```
