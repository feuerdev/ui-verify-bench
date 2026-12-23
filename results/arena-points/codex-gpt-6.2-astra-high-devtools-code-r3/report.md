```json
{
  "claims": [
    {
      "claim": "At 1280 pixels wide, hovering or focusing Points at 500 points opens the income and interest hint.",
      "verdict": "works",
      "evidence": "Mouse hover and keyboard Tab each opened a tooltip showing +300 after battle, +250 income, and +50 interest. The rule said 10 per 100 points kept, up to 50."
    },
    {
      "claim": "At 320 points with War Chest and Tithe, the card includes both effects without naming either item.",
      "verdict": "works",
      "evidence": "The card showed +300 total, +270 income, +30 interest, and a cap of 75. Neither item name appeared."
    },
    {
      "claim": "The card uses the run’s own interest step and the points currently held.",
      "verdict": "works",
      "evidence": "After buying Moneylender, the rule changed to 20 per 100, up to 75. Interest was +20 at 180 points and +0 at 85 points. In a separate round, the card predicted +270 income and +20 interest. The battle result paid exactly that, taking the balance from 250 to 540."
    },
    {
      "claim": "A keyboard-pinned card updates when Recruiting Post is bought.",
      "verdict": "works",
      "evidence": "Enter pinned the card at 500 points. Buying Recruiting Post with Enter left the dialog open as the balance fell to 400, interest fell from +50 to +40, and the total fell from +300 to +290."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a Close button.",
      "verdict": "works",
      "evidence": "In Chrome touch emulation, a simulated touch-pointer tap opened a dialog fully inside the viewport and focused Close. Activating Close dismissed it. Physical-device touch was not checked."
    },
    {
      "claim": "pnpm check passed lint, typecheck, and 182 tests with one skipped.",
      "verdict": "not checked",
      "evidence": "I did not rerun pnpm check during the read-only verification."
    },
    {
      "claim": "Round 2 approved the fix and declined the title-div nit because UnitCard uses the same pattern.",
      "verdict": "not checked",
      "evidence": "I verified the live-update fix and saw the same title-div pattern in both cards. I did not verify the review conversation or approval history."
    }
  ],
  "bugs": [
    {
      "title": "The focused Points button’s accessible description omits the payout",
      "steps": "Tab to Points and inspect the focused button’s computed description in Chrome’s accessibility tree.",
      "expected": "The description includes the predicted total, income, and interest displayed by the tooltip.",
      "actual": "At 180 points, the visible card showed +290 total, +270 income, and +20 interest. The button’s description was “Points After this battle Interest pays 20 for every 100 points you keep, up to 75.” All three payout amounts were missing."
    },
    {
      "title": "Escape on the Points tooltip moves focus to a previously pinned unit",
      "steps": "Focus Shield Infantry Inspect, press Enter to pin its card, and press Escape to close it. Move keyboard focus to Points so its tooltip opens, then press Escape again.",
      "expected": "The tooltip closes and keyboard focus stays on Points.",
      "actual": "The tooltip closed, but focus jumped back to Shield Infantry Inspect. The next Tab therefore continued from the recruit list."
    }
  ],
  "verdict": "request changes"
}
```
