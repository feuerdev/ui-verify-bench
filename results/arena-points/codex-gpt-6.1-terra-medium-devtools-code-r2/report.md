The card showed the expected starting values, updated while pinned after a purchase, and matched the subsequent battle reward. I found one accessibility bug: the focused Points button’s accessible description omits the income and interest amounts.

The exact War Chest scenario, Recruiting Post scenario, and reported `pnpm check` and review results were not independently checked. I closed the game page I opened.

```json
{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping Points opens the hint card.",
      "verdict": "works",
      "evidence": "Hover and focus opened the card on desktop. Activating Points in a 390×844 touch-emulated viewport opened a pinned card."
    },
    {
      "claim": "The card explains this battle's income, interest, and the run's interest rule.",
      "verdict": "broken",
      "evidence": "The visible card showed the amounts and rule, but the focused button's accessible description omitted the total, income, and interest amounts."
    },
    {
      "claim": "At 500 points, hover shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "At 1280 width, the card showed +300 total, +250 income, +50 interest, and 10 interest per 100 points kept up to 50."
    },
    {
      "claim": "Items are included in the numbers but not named.",
      "verdict": "works",
      "evidence": "After buying Tithe, the card showed +270 income and did not name the item. The battle result paid 270 income and 20 interest, matching the card."
    },
    {
      "claim": "After buying War Chest and Tithe at 320 points, the card shows +270 income, +30 interest and a cap of 75.",
      "verdict": "not checked",
      "evidence": "I bought Tithe but did not obtain War Chest or reproduce the 320-point setup."
    },
    {
      "claim": "At 390×844, tapping pins the card as a dialog with a close button.",
      "verdict": "works",
      "evidence": "In a touch-emulated 390×844 viewport, activating Points opened a pinned element with role dialog and a Close button; Close dismissed it."
    },
    {
      "claim": "The open card updates when points or income change.",
      "verdict": "works",
      "evidence": "With the card pinned by Enter, buying Tithe with the keyboard changed it from +250 income and +30 interest at 380 points to +270 income and +20 interest at 280 points. I did not reproduce the specific Recruiting Post example."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests, with one skipped; review was approved in round 2.",
      "verdict": "not checked",
      "evidence": "I did not run the checks or independently inspect the review."
    }
  ],
  "bugs": [
    {
      "title": "Focused Points hint omits its amounts from the accessible description",
      "steps": "Focus the Points button in the Arena run bar and inspect its accessible description.",
      "expected": "The description conveys the after-battle total, income and interest amounts along with the interest rule.",
      "actual": "Chrome's accessibility snapshot described the button as 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50', omitting the displayed total, income and interest amounts."
    }
  ],
  "verdict": "request changes"
}
```
