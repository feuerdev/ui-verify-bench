```json
{
  "claims": [
    {
      "claim": "Hovering over Points opens the income and interest hint.",
      "verdict": "works",
      "evidence": "At 1280px wide with 500 points, hovering displayed +250 income, +50 interest, +300 total and a cap of 50."
    },
    {
      "claim": "Keyboard focus opens the hint.",
      "verdict": "works",
      "evidence": "Tabbing to Points opened the tooltip. Enter pinned it as a dialog. Escape dismissed it and restored focus."
    },
    {
      "claim": "The card uses the run's interest step and cap.",
      "verdict": "works",
      "evidence": "War Chest raised the displayed cap from 50 to 75. Moneylender changed the rule from 10 to 20 per 100 points. Mercenary Captain reduced the cap to 25."
    },
    {
      "claim": "Items affect the displayed amounts without being named.",
      "verdict": "works",
      "evidence": "Tithe increased income from +250 to +270. The cards showed the adjusted figures and rules without item names."
    },
    {
      "claim": "War Chest and Tithe together at 320 points show +270 income, +30 interest and a cap of 75.",
      "verdict": "not checked",
      "evidence": "Verified both items separately, but did not obtain the exact combination in one run."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a close button.",
      "verdict": "works",
      "evidence": "With mobile touch emulation, the dialog opened fully inside the viewport. Close dismissed it and restored focus to Points."
    },
    {
      "claim": "The pinned card updates when points or economy rules change.",
      "verdict": "works",
      "evidence": "Buying War Chest with the keyboard while the card was pinned changed interest from +50 to +40 and the cap from 50 to 75 without reopening it. Tithe and Moneylender also updated the open card."
    },
    {
      "claim": "Buying Recruiting Post changes pinned interest from +50 to +40.",
      "verdict": "not checked",
      "evidence": "The Recruiting Post purchase I tested was in a run capped at 25 interest. The card correctly remained at +25 as points dropped from 480 to 380."
    },
    {
      "claim": "pnpm check passed and review was approved in round 2.",
      "verdict": "not checked",
      "evidence": "Did not rerun the checks or verify review history."
    }
  ],
  "bugs": [
    {
      "title": "The Points button's accessible description omits the income and interest amounts",
      "steps": "Start an Arena run with 500 points. Tab to Points and inspect the focused button in Chrome's accessibility snapshot.",
      "expected": "The accessible description includes the displayed +250 income, +50 interest and +300 total alongside the interest rule.",
      "actual": "Chrome reports the description as “Points After this battle Interest pays 10 for every 100 points you keep, up to 50.” The amounts exist as separate text in the accessibility tree but are missing from the focused button's description."
    }
  ],
  "verdict": "request changes"
}
```
