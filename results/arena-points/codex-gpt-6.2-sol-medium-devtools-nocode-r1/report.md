```json
{
  "claims": [
    {
      "claim": "At 1280 px, hovering Points with 500 points shows +250 income, +50 interest, and a cap of 50.",
      "verdict": "works",
      "evidence": "The hover card showed +300 after this battle, split into +250 income and +50 interest. The rule said 10 per 100 points kept, up to 50."
    },
    {
      "claim": "Keyboard focus opens the Points hint card.",
      "verdict": "works",
      "evidence": "Tabbing to Points opened the card. Enter pinned it and moved focus to Close. Escape dismissed it and returned focus to Points."
    },
    {
      "claim": "The focus hint exposes this battle's income and interest.",
      "verdict": "broken",
      "evidence": "The focused button's accessible description contained the interest rule and cap but omitted the current income, interest, and total. Those values were visible and appeared separately in Chrome's accessibility tree."
    },
    {
      "claim": "With War Chest and Tithe at 320 points, the card shows +270 income, +30 interest, and a cap of 75.",
      "verdict": "works",
      "evidence": "The card showed all three values and named neither item. The battle result confirmed +270 income and +30 interest, and the next round started at 620 points."
    },
    {
      "claim": "The card uses the run's current interest rate and cap.",
      "verdict": "works",
      "evidence": "Moneylender changed the rule to 20 per 100 points. With War Chest active as well, the card showed a cap of 75 and applied it at a balance of 420 points."
    },
    {
      "claim": "Buying Recruiting Post with the card pinned by keyboard updates interest from +50 to +40.",
      "verdict": "works",
      "evidence": "I pinned the card at 500 points, tabbed to Buy Recruiting Post, and pressed Enter. The card stayed open as the balance dropped to 400 and interest changed from +50 to +40."
    },
    {
      "claim": "At 390×844, the pinned card is a dialog with a working Close button.",
      "verdict": "works",
      "evidence": "At 390×844 with touch emulation enabled, a DevTools click opened the dialog fully within the viewport. Close dismissed it and returned focus to Points. The card also fit at 320×568."
    },
    {
      "claim": "A touch tap pins the card.",
      "verdict": "not checked",
      "evidence": "Chrome recorded the DevTools click as mouse input even with touch emulation enabled."
    },
    {
      "claim": "The title div inside the description list follows UnitCard's pattern.",
      "verdict": "works",
      "evidence": "In the rendered DOM, both the Points card's After This Battle list and the Shield Infantry card's Base Stats list began with a title div."
    },
    {
      "claim": "pnpm check passed lint, typecheck, and 182 tests with one skipped, and review approved the PR in round two.",
      "verdict": "not checked",
      "evidence": "Verification was limited to the running game. I did not run the checks or inspect review history."
    }
  ],
  "bugs": [
    {
      "title": "Points tooltip description omits the current payout",
      "steps": "Start an Arena run at 500 points, tab to Points without activating it, and inspect the focused button's accessible description in Chrome DevTools.",
      "expected": "The focus description conveys the current +250 income and +50 interest along with the interest rule.",
      "actual": "The description contains the rule and cap only. The +250 income, +50 interest, and +300 total are missing from the focus description."
    }
  ],
  "verdict": "request changes"
}
```
