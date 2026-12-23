```json
{
  "claims": [
    {
      "claim": "Hovering Points at 1280 pixels wide with 500 points shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "The tooltip showed +300 total, +250 income, +50 interest and 10 interest per 100 points, capped at 50."
    },
    {
      "claim": "Focusing Points opens the hint card.",
      "verdict": "broken",
      "evidence": "Keyboard focus opened the tooltip when Points was already visible. When Chrome scrolled the button into view during keyboard navigation, the button received focus but the tooltip disappeared."
    },
    {
      "claim": "Buying War Chest and Tithe leaves 320 points and shows +270 income, +30 interest and a cap of 75.",
      "verdict": "works",
      "evidence": "Reproduced the exact values. The subsequent battle awarded 300 points, including 270 income and 30 interest."
    },
    {
      "claim": "The card uses the run's interest step and cap, including item effects without naming items.",
      "verdict": "works",
      "evidence": "Moneylender changed the rule to 20 per 100. With War Chest, 455 points earned the capped 75 interest. At 100 points the card showed 20 interest, and at zero it showed zero. No item names appeared in the card."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a close button.",
      "verdict": "works",
      "evidence": "Chrome's mobile and touch emulation showed a fully visible dialog with a focused Close button. Closing it returned focus to Points. Verified through the DevTools click action, without a physical touchscreen."
    },
    {
      "claim": "A keyboard-pinned card updates from +50 to +40 interest when buying Recruiting Post.",
      "verdict": "works",
      "evidence": "Pinned with Space, tabbed to Buy Recruiting Post and pressed Enter. The dialog stayed open as the balance changed from 500 to 400, interest from 50 to 40 and total income from 300 to 290."
    },
    {
      "claim": "The preview reflects this battle's actual payout.",
      "verdict": "works",
      "evidence": "Two completed battles paid exactly the previewed amounts, 250 income plus 30 interest and 270 income plus 30 interest."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests with one skipped.",
      "verdict": "not checked",
      "evidence": "Did not run the automated checks during this read-only browser verification."
    },
    {
      "claim": "The prior review approved round two.",
      "verdict": "not checked",
      "evidence": "Did not inspect review history. The last commit does use the same title-inside-dl pattern as UnitCard."
    }
  ],
  "bugs": [
    {
      "title": "Keyboard focus loses the Points tooltip when the page scrolls into position",
      "steps": "At 1280×560 in round one, tab to Settings, press End to scroll the run bar offscreen, then press Tab to focus Points.",
      "expected": "The Points tooltip opens and remains visible when keyboard focus reaches the button.",
      "actual": "Chrome scrolled back to the top and displayed the focus outline on Points, but the hint card was absent. Tabbing away and back opened it normally. Also reproduced at 1280×720 in round three."
    },
    {
      "title": "The accessible description of Points omits the payout amounts",
      "steps": "Focus Points with the keyboard and inspect the focused button and tooltip in Chrome's accessibility tree.",
      "expected": "The button's accessible description communicates the income, interest, total and interest rule shown visually.",
      "actual": "At 320 points, the description was 'Points After this battle Interest pays 10 for every 100 points you keep, up to 75.' The visible +270 income, +30 interest and +300 total existed as separate descendants but were missing from the computed description."
    },
    {
      "title": "Escape can move focus to a previously pinned, unrelated hint",
      "steps": "Pin Shield Infantry's inspection card, dismiss it with Escape, then Shift+Tab to Points. With the unpinned Points tooltip visible, press Escape.",
      "expected": "The tooltip closes and keyboard focus remains on Points.",
      "actual": "Focus jumped back to Shield Infantry. The reverse also occurred after pinning Points and dismissing the Armourer availability tooltip."
    }
  ],
  "verdict": "request changes"
}
```
