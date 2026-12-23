```json
{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping Points opens an income and interest hint with the run's rule.",
      "verdict": "broken",
      "evidence": "Hover and focus opened the card, and a tap in a 390×844 touch-emulated viewport pinned it. The displayed figures and rule were present, but Chrome's accessibility tree omitted the income, interest and total figures from the focused button's description."
    },
    {
      "claim": "At 1280 wide and 500 points, hover shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "The card showed +250 income, +50 interest, a +300 total and 10 interest per 100 points, up to 50."
    },
    {
      "claim": "Items are included in the numbers but not named.",
      "verdict": "works",
      "evidence": "War Chest raised the displayed cap to 75. After buying Plunder, which states +75 income, the card showed +325 income and did not name either item."
    },
    {
      "claim": "After buying War Chest and Tithe at 320 points, the card shows +270 income, +30 interest and a cap of 75.",
      "verdict": "not checked",
      "evidence": "I bought War Chest but did not encounter Tithe. At 320 points with War Chest, the card showed +250 income, +30 interest and a cap of 75."
    },
    {
      "claim": "At 390×844, tapping pins the card as a dialog with a close button.",
      "verdict": "works",
      "evidence": "In touch emulation, tapping Points opened a pinned element with role dialog and a focused Close button. The Close button dismissed it."
    },
    {
      "claim": "A card pinned by keyboard updates after a purchase.",
      "verdict": "works",
      "evidence": "After pinning with Enter, I focused and bought Archers with Enter. The card stayed open and changed from +30 interest at 320 points to +20 at 225 points. I did not reproduce the exact Recruiting Post example."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests, with one skipped.",
      "verdict": "not checked",
      "evidence": "I did not run the checks in the read-only environment."
    },
    {
      "claim": "Review was approved in round 2, and the round 1 stale-number issue was fixed.",
      "verdict": "not checked",
      "evidence": "I did not inspect the review history. The open card did update in the purchase scenario I tested."
    }
  ],
  "bugs": [
    {
      "title": "Focused Points description omits the income and interest amounts",
      "steps": "Focus the Points button and inspect its accessible description in Chrome DevTools.",
      "expected": "The description exposes the card's total, income and interest amounts along with the interest rule.",
      "actual": "At 85 points, the card displayed +325 income and +0 interest, but the button description was 'Points After this battle Interest pays 10 for every 100 points you keep, up to 75.' It omitted all three amounts."
    }
  ],
  "verdict": "request changes"
}
```
