```json
{
  "claims": [
    {
      "claim": "At 1280 pixels wide and 500 points, hovering Points shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "The hover card showed +300 after this battle, split into +250 income and +50 interest. The rule read “Interest pays 10 for every 100 points you keep, up to 50.”"
    },
    {
      "claim": "Focusing Points opens the hint card.",
      "verdict": "works",
      "evidence": "Shift+Tab from the shop moved focus to Points and opened the card. Enter pinned it and moved focus to Close. The focused button’s accessible description omitted the payout figures."
    },
    {
      "claim": "The card uses the run’s income, interest rule and cap, including item effects without naming items.",
      "verdict": "works",
      "evidence": "With War Chest and Tithe at 320 points, the card showed +270 income, +30 interest and a cap of 75. The battle result paid exactly those amounts. Buying Moneylender changed the rule to 20 per 100 and showed +20 interest at 180 points. None of the item names appeared in the card."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a close button.",
      "verdict": "works",
      "evidence": "In Chrome touch emulation, activating the stat opened a dialog fully inside the viewport. Close dismissed it and returned focus to Points."
    },
    {
      "claim": "Buying Recruiting Post updates the keyboard-pinned card from +50 to +40 interest.",
      "verdict": "works",
      "evidence": "I pinned the card with Enter at 500 points, tabbed to Buy Recruiting Post and pressed Enter. The dialog stayed open as the balance fell to 400, interest fell to +40 and the total fell from +320 to +310."
    },
    {
      "claim": "pnpm check passed lint and typecheck, with 182 tests passed and one skipped.",
      "verdict": "not checked",
      "evidence": "I verified the running game and did not run the repository checks."
    },
    {
      "claim": "The PR closes #181, was approved in round 2, follows UnitCard’s markup pattern, and the original verification skipped nothing.",
      "verdict": "not checked",
      "evidence": "I observed the title div inside the rendered dl. I did not inspect UnitCard’s implementation, the issue, review history or the original verification session."
    }
  ],
  "bugs": [
    {
      "title": "The Points button’s accessible description omits the payout",
      "steps": "At 500 points in a fresh run, focus Points with the keyboard and inspect the focused button in Chrome’s accessibility tree.",
      "expected": "The focus description includes the same income and interest figures as the visible hint.",
      "actual": "Chrome reported “Points After this battle Interest pays 10 for every 100 points you keep, up to 50.” The visible +250 income, +50 interest and +300 total were all missing from that description."
    },
    {
      "title": "The defeat message says no orders were given after fighting with saved orders",
      "steps": "Recruit Spearmen in the fixture game, enter “Spearmen advance together and attack the nearest enemy.” in Tactics, fight, and open the defeat result.",
      "expected": "The result acknowledges the submitted order or explains why the troops could not follow it.",
      "actual": "The messenger said “Without orders the troops just charged, sir. Give me something to carry next time.” The same order appeared in Past orders and remained in the saved Tactics field. Fighting again produced the same message."
    }
  ],
  "verdict": "request changes"
}
```
