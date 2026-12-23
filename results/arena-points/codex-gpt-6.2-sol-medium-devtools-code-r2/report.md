```json
{
  "claims": [
    {
      "claim": "At 1280 px and 500 points, hovering the Points stat shows +250 income and +50 interest, capped at 50.",
      "verdict": "works",
      "evidence": "The tooltip showed +300 after this battle, with +250 income and +50 interest. The rule said 10 per 100 points kept, up to 50. Moving the pointer away dismissed the tooltip."
    },
    {
      "claim": "Keyboard focus opens the Points hint.",
      "verdict": "works",
      "evidence": "Tabbing to the Points button opened the visible tooltip. Enter pinned it and moved focus to Close. Escape dismissed it and returned focus to Points."
    },
    {
      "claim": "The focused Points hint exposes the income and interest breakdown to assistive technology.",
      "verdict": "broken",
      "evidence": "Chrome's accessibility tree showed the focused button's description as 'Points After this battle Interest pays 10 for every 100 points you keep, up to 75.' The visible +300 total, +270 income and +30 interest were absent from the button's description."
    },
    {
      "claim": "With War Chest and Tithe at 320 points, the hint shows +270 income and +30 interest, capped at 75, with item effects included and item names omitted.",
      "verdict": "works",
      "evidence": "With both items active and 320 points held, the tooltip showed +300 total, +270 income and +30 interest. The rule said 10 per 100, up to 75. Neither item name appeared in the card."
    },
    {
      "claim": "The hint uses the run's current interest step and cap.",
      "verdict": "works",
      "evidence": "After buying Moneylender with War Chest still active, the rule changed to 20 per 100, up to 75. At 150 points, the hint showed +20 interest."
    },
    {
      "claim": "At 390×844, tapping Points pins the card as a dialog with a Close button.",
      "verdict": "works",
      "evidence": "In Chrome touch emulation, a synthesized touch-pointer sequence opened a Points dialog fully inside the viewport and focused Close. I also used the DevTools click control to open and dismiss the dialog. A physical touchscreen tap was not checked."
    },
    {
      "claim": "Buying Recruiting Post updates interest from +50 to +40 while the keyboard-pinned card stays open.",
      "verdict": "works",
      "evidence": "At 500 points, I pinned the card with Enter, tabbed to Buy Recruiting Post and pressed Enter. The balance fell to 400 and the same open dialog updated from +50 to +40 interest."
    },
    {
      "claim": "The hint previews the payout for the upcoming battle.",
      "verdict": "works",
      "evidence": "Before fighting with 25 points, the Tactics screen showed +250 income and +0 interest. The result awarded +250 round income and the next round opened with 275 points."
    },
    {
      "claim": "The run uses the fixture compiler.",
      "verdict": "not checked",
      "evidence": "Orders submitted through the game produced playable battles. I did not verify the server's runtime adapter setting."
    },
    {
      "claim": "pnpm check passed lint and type checking, with 182 tests passed and 1 skipped.",
      "verdict": "not checked",
      "evidence": "I did not rerun pnpm check during the read-only verification."
    },
    {
      "claim": "The PR closes #181 and was approved in review round 2.",
      "verdict": "not checked",
      "evidence": "I did not inspect the remote issue or review history."
    }
  ],
  "bugs": [
    {
      "title": "The focused Points button omits payout amounts from its accessible description",
      "steps": "Open an Arena run at desktop width. Tab to Points and inspect the focused button in Chrome's accessibility tree while the tooltip is open.",
      "expected": "The focused button's description conveys the current income and interest amounts along with the interest rule.",
      "actual": "The description includes the heading and interest rule but omits the income, interest and total amounts shown in the tooltip."
    }
  ],
  "verdict": "request changes"
}
```
