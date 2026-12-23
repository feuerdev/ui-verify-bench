```json
{
  "claims": [
    {
      "claim": "At 1280 px wide, hovering Points with 500 points shows +250 income, +50 interest, and a cap of 50.",
      "verdict": "works",
      "evidence": "Chrome showed a tooltip with a +300 total and the rule of 10 interest per 100 points, up to 50. Moving the pointer away dismissed it."
    },
    {
      "claim": "Keyboard focus opens the Points hint.",
      "verdict": "works",
      "evidence": "Tabbing to Points opened the tooltip. Enter pinned it as a dialog and moved focus to Close."
    },
    {
      "claim": "With War Chest and Tithe and 320 points, the hint shows +270 income, +30 interest, and a cap of 75.",
      "verdict": "works",
      "evidence": "I reached 320 points in round 2 after buying Tithe, recruiting squads, and buying War Chest. The hint showed all three values and a +300 total. Neither item was named in the hint."
    },
    {
      "claim": "The hint uses the run's current interest step and cap.",
      "verdict": "works",
      "evidence": "After buying Moneylender, the rule changed to 20 per 100 points, up to 75. At 180 points it showed +20 interest. At 430 points it showed +75 interest."
    },
    {
      "claim": "The hint shows the income and interest awarded after the battle.",
      "verdict": "works",
      "evidence": "Before fighting with 300 points and Tithe, the hint showed +270 income and +30 interest. The battle result showed the same breakdown, and round 2 began at 600 points."
    },
    {
      "claim": "At 390×844, the Points hint pins as a dialog with a Close button.",
      "verdict": "works",
      "evidence": "In Chrome's touch-enabled viewport, mouse activation and a synthetic touch sequence each opened a Points dialog. It fit inside the viewport, and clicking Close dismissed it and returned focus to Points."
    },
    {
      "claim": "A native touch tap pins the card.",
      "verdict": "not checked",
      "evidence": "Chrome DevTools MCP's click emitted mouse events even with touch emulation enabled. I exercised a synthetic touch sequence but did not observe a browser-generated touch tap."
    },
    {
      "claim": "Buying Recruiting Post while the card is pinned by keyboard updates the open card from +50 to +40 interest.",
      "verdict": "works",
      "evidence": "I pinned Points with Enter, tabbed to Buy Recruiting Post, and pressed Enter. The balance fell from 500 to 400, and the same open dialog changed from +50 to +40 interest."
    },
    {
      "claim": "The title div inside the description list follows UnitCard's existing pattern.",
      "verdict": "works",
      "evidence": "The last commit shows the same title-div structure inside the Points and unit description lists. An existing Spearmen inspection tooltip also opened in the game."
    },
    {
      "claim": "pnpm check passed lint, typecheck, and 182 tests, with 1 skipped.",
      "verdict": "not checked",
      "evidence": "I did not rerun pnpm check during the read-only verification."
    },
    {
      "claim": "The PR was approved in round 2 and closes issue #181.",
      "verdict": "not checked",
      "evidence": "I verified the running game and local commit. I did not inspect the PR review history or issue tracker."
    }
  ],
  "bugs": [
    {
      "title": "The Points button's accessible description omits the payout",
      "steps": "At 500 points, Tab to Points and inspect the focused button's description in Chrome's accessibility tree.",
      "expected": "The focused button's description includes the displayed total, income, and interest.",
      "actual": "Chrome exposed the rule and cap in the button's description but omitted the +300 total, +250 income, and +50 interest. Those values were visible in the card."
    },
    {
      "title": "Escape from Points can move focus to a different control",
      "steps": "Open Shield Infantry Inspect, press Escape, then Shift+Tab to Points until its tooltip appears. Press Escape again.",
      "expected": "The Points tooltip closes and keyboard focus stays on Points.",
      "actual": "The tooltip closed and focus jumped back to Shield Infantry Inspect, the previously pinned hint's trigger."
    },
    {
      "title": "A pinned card overlaps Points after a purchase",
      "steps": "At 1280 px wide with 500 points, pin Points with Enter. Tab to Buy Recruiting Post and press Enter. Check the Points button while the −100 indicator is visible.",
      "expected": "The open card stays beside the Points button as the run bar updates.",
      "actual": "The button shifted left while the card stayed in place. The card covered about 45 px of the button, and Chrome hit-testing identified the card over that part of the button."
    }
  ],
  "verdict": "request changes"
}
```
