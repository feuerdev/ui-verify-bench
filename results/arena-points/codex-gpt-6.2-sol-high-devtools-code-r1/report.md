```json
{
  "claims": [
    {
      "claim": "Hovering Points at 1280 px with 500 points shows +250 income, +50 interest, and a cap of 50",
      "verdict": "works",
      "evidence": "The tooltip showed +300 after the battle and explained that interest pays 10 per 100 points kept, up to 50. At 750 points in another run, interest still showed +50."
    },
    {
      "claim": "Keyboard focus opens the Points hint",
      "verdict": "works",
      "evidence": "Tabbing to Points opened the visible tooltip. Enter pinned it as a dialog and focused Close. The accessibility and Escape behavior issues are listed below."
    },
    {
      "claim": "Buying War Chest and Tithe leaves 320 points and shows +270 income, +30 interest, and a cap of 75",
      "verdict": "works",
      "evidence": "After both purchases, the run bar showed 320 points. The card showed +300 total, +270 income, and +30 interest, with a cap of 75. Neither item was named in the card."
    },
    {
      "claim": "The card uses the run's own interest step and updates while pinned",
      "verdict": "works",
      "evidence": "Buying Moneylender with the dialog open changed the rule from 10 to 20 per 100 points and recalculated interest from +30 at 330 points to +20 at 190 points. The cap stayed at 75."
    },
    {
      "claim": "Buying Recruiting Post with the card pinned by keyboard updates interest from +50 to +40",
      "verdict": "works",
      "evidence": "I activated Buy Recruiting Post with Enter. The balance moved from 500 to 400 and the same open dialog changed from +50 to +40 interest."
    },
    {
      "claim": "At 390×844, activating Points pins the card as a dialog with a Close button",
      "verdict": "works",
      "evidence": "A DevTools click and a scripted touch-pointer sequence both opened the Points dialog at 390×844. Close dismissed it and returned focus to Points. The dialog also fit at 320×568."
    },
    {
      "claim": "A native touchscreen tap pins the card",
      "verdict": "not checked",
      "evidence": "Chrome DevTools recorded its click as mouse input even with touch emulation enabled. The scripted touch sequence used untrusted events."
    },
    {
      "claim": "The card shows the upcoming battle's payout",
      "verdict": "works",
      "evidence": "Before fighting with 235 points, the tactics screen showed +250 income and +20 interest. The result awarded those amounts, and Round 2 started at 505 points."
    },
    {
      "claim": "`pnpm check` passed lint and typecheck, with 182 tests passing and 1 skipped",
      "verdict": "not checked",
      "evidence": "I did not rerun the automated checks during this read-only browser verification."
    },
    {
      "claim": "The PR closes issue #181 and was approved in review round 2",
      "verdict": "not checked",
      "evidence": "I inspected the local commit and running game. I did not verify the linked issue, review history, or historical verification record."
    }
  ],
  "bugs": [
    {
      "title": "The focused Points button omits payout amounts from its accessible description",
      "steps": "Tab to Points and inspect the focused button and tooltip in Chrome's accessibility tree.",
      "expected": "The focused button's description conveys the upcoming total, income, and interest along with the interest rule.",
      "actual": "At 320 points, the button description and tooltip name included the interest rule but omitted the +300 total, +270 income, and +30 interest. The amounts appeared only in the tooltip's child nodes."
    },
    {
      "title": "Escape from the Points tooltip moves focus to the previous hint",
      "steps": "Open the Shield Infantry Inspect dialog and dismiss it with Escape. Move keyboard focus to Points, then press Escape while its unpinned tooltip is open.",
      "expected": "The tooltip closes and keyboard focus stays on Points.",
      "actual": "The tooltip closed and focus jumped back to Shield Infantry Inspect."
    }
  ],
  "verdict": "request changes"
}
```
