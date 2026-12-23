```json
{
  "claims": [
    {
      "claim": "Hovering Points opens the hint card. At 1280 wide and 500 points it shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "At 1280×800, hover displayed +300 total, +250 income, +50 interest and 10 per 100 points, up to 50. Moving away dismissed it."
    },
    {
      "claim": "Focusing Points opens the hint card.",
      "verdict": "broken",
      "evidence": "Keyboard focus opened the tooltip while Points was visible. When focus scrolled Points back into view, the tooltip disappeared despite the button retaining focus."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a close button.",
      "verdict": "works",
      "evidence": "In Chrome mobile touch emulation, activating Points opened a fully visible dialog. Close received focus, dismissed the card and returned focus to Points."
    },
    {
      "claim": "After buying War Chest and Tithe, 320 points shows +270 income, +30 interest and a cap of 75.",
      "verdict": "works",
      "evidence": "I bought both from a 500-point balance. The card showed +300 total, +270 income, +30 interest and a cap of 75. The battle awarded exactly those amounts and the next round started at 620 points."
    },
    {
      "claim": "The card uses the run's own interest step and cap, includes item effects and does not name items.",
      "verdict": "works",
      "evidence": "Moneylender changed the rule to 20 per 100. At 340 points interest was capped at 50. Adding War Chest raised the cap to 75 and showed +40 at 260 points. Royal Treasury reduced income to 225. No item names appeared in the card."
    },
    {
      "claim": "A keyboard-pinned card updates when Recruiting Post is purchased.",
      "verdict": "works",
      "evidence": "I pinned the card, navigated to Buy Recruiting Post by keyboard and pressed Enter. The dialog stayed open as points changed from 500 to 400, interest from +50 to +40 and total from +300 to +290."
    },
    {
      "claim": "Income and interest reflect the current balance.",
      "verdict": "works",
      "evidence": "Also verified zero interest at zero points, interest returning after selling a squad, and matching battle payouts at 230 and 300 points."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests with one skipped.",
      "verdict": "not checked",
      "evidence": "I did not run the automated checks during this read-only browser verification."
    },
    {
      "claim": "Review was approved in round 2 and no verification was skipped.",
      "verdict": "not checked",
      "evidence": "I inspected the last commit and running game. I did not independently verify the prior review or verification history."
    }
  ],
  "bugs": [
    {
      "title": "Keyboard focus loses the Points tooltip when the page scrolls into position",
      "steps": "At 1024×640 or 390×844, focus the Shop's Items control, press PageDown, then Shift+Tab to focus Points.",
      "expected": "The Points tooltip remains visible when keyboard focus brings the button into view.",
      "actual": "The page scrolls back to the top and Points has a visible focus outline, but the tooltip is absent. Tabbing away and back without scrolling opens it."
    },
    {
      "title": "Escape from the Points tooltip moves focus to a previously inspected unit",
      "steps": "Pin Shield Infantry's inspection card and dismiss it with Escape. Navigate back to Points using Shift+Tab. Once its unpinned tooltip opens, press Escape.",
      "expected": "The tooltip closes and keyboard focus stays on Points.",
      "actual": "Focus jumps back to Shield Infantry. I reproduced this in two separate runs."
    },
    {
      "title": "The Points button's accessible description omits the payout amounts",
      "steps": "Focus Points with 320 points after buying War Chest and Tithe. Inspect the focused button and tooltip in Chrome's accessibility tree.",
      "expected": "The accessible description includes the displayed total, income and interest alongside the rule.",
      "actual": "Chrome reports the description as 'Points After this battle Interest pays 10 for every 100 points you keep, up to 75.' The +300 total, +270 income and +30 interest appear in the tooltip's descendants but are missing from the focused button's description."
    }
  ],
  "verdict": "request changes"
}
```
