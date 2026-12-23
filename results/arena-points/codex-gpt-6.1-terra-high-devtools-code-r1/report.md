**Request changes:** Chrome’s accessibility tree omits the income and interest amounts from the Points button’s description when the hint opens on focus. The visual card and the pinned dialog contain the numbers, but the focus-triggered description does not.

I closed the game page I opened. I did not rerun `pnpm check` or independently verify the prior review history.

```json
{
  "claims": [
    {
      "claim": "Hovering, focusing or tapping Points opens a hint with income, interest, and the run's interest rule.",
      "verdict": "broken",
      "evidence": "Hover, focus, and tapping opened the card visually. However, Chrome's accessible description for the focused Points button contained the rule but omitted the income, interest, and total amounts."
    },
    {
      "claim": "At 1280 wide and 500 points, hover shows +250 income, +50 interest, and a cap of 50.",
      "verdict": "works",
      "evidence": "The hover card showed +250 income, +50 interest, a +300 total, and 10 interest per 100 points up to 50."
    },
    {
      "claim": "After buying War Chest and Tithe at 320 points, the card shows +270 income, +30 interest, and a cap of 75.",
      "verdict": "not checked",
      "evidence": "I bought both items but had 250 points. The card showed +270 income, +20 interest, and a cap of 75, without naming the items. I did not reproduce the exact 320-point state."
    },
    {
      "claim": "At 390×844, tapping pins the card as a dialog with a close button.",
      "verdict": "works",
      "evidence": "In mobile touch emulation, tapping Points opened a pinned card with a Close button; its DOM role was dialog. Close and Escape dismissed it."
    },
    {
      "claim": "A keyboard-pinned card updates its interest after a purchase.",
      "verdict": "works",
      "evidence": "I pinned the card with Enter at 400 points, then bought Padded Jacks using the keyboard. The still-open card changed from +40 to +30 interest at 330 points. The exact Recruiting Post example was not reproduced."
    },
    {
      "claim": "The displayed income and interest are awarded after the battle.",
      "verdict": "works",
      "evidence": "At 330 points the card showed +250 income and +30 interest. The battle result showed +280 points, with 250 income and 30 interest."
    },
    {
      "claim": "pnpm check passed lint, typecheck, and 182 tests with one skipped; review was approved in round 2.",
      "verdict": "not checked",
      "evidence": "I did not rerun the checks or inspect the review history."
    }
  ],
  "bugs": [
    {
      "title": "Focused Points hint omits amounts from its accessible description",
      "steps": "Focus the Points button and inspect its accessible description in Chrome DevTools.",
      "expected": "The description includes the displayed income, interest, and total along with the interest rule.",
      "actual": "The description includes the title, 'After this battle', and the rule, but omits the amounts and their labels. The amounts are visible in the card and available in the pinned dialog."
    }
  ],
  "verdict": "request changes"
}
```
