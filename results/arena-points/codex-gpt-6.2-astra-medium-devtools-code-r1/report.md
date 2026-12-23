```json
{
  "claims": [
    {
      "claim": "At 1280 pixels wide, hovering Points with 500 points shows +250 income, +50 interest and a cap of 50.",
      "verdict": "works",
      "evidence": "The tooltip showed +300 total and said interest pays 10 per 100 points kept, up to 50."
    },
    {
      "claim": "Focusing Points opens the hint card.",
      "verdict": "works",
      "evidence": "Shift+Tab onto Points opened the tooltip. Moving the pointer off the button could subsequently dismiss it while keyboard focus remained."
    },
    {
      "claim": "With War Chest and Tithe at 320 points, the card shows +270 income, +30 interest and a cap of 75 without naming the items.",
      "verdict": "works",
      "evidence": "At exactly 320 points, the card showed +300 total, +270 income, +30 interest and 10 per 100 up to 75. Neither item name appeared."
    },
    {
      "claim": "The card uses the run's interest step and cap and explains this battle's payout.",
      "verdict": "works",
      "evidence": "With Moneylender, the rule changed to 20 per 100 up to 50. It showed +50 interest at 310 points and +40 at 210. In a separate battle, the card predicted +280 and the result awarded exactly 270 income and 10 interest."
    },
    {
      "claim": "Buying Recruiting Post updates the keyboard-pinned card from +50 to +40 interest.",
      "verdict": "works",
      "evidence": "Enter pinned the card at 500 points. Activating Buy Recruiting Post with Enter left the dialog open and changed interest to +40. Total payout changed from +275 to +265 in that run."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a Close button.",
      "verdict": "not checked",
      "evidence": "At 390×844 with touch emulation enabled, activation opened a Points dialog, focused Close, and Close dismissed it. DevTools generated a mouse pointer event, so an actual touch tap remains unverified."
    },
    {
      "claim": "pnpm check passed lint, typecheck and 182 tests with one skipped.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check."
    },
    {
      "claim": "Round 2 approved the fix, the title follows UnitCard's pattern, and no game checks were skipped.",
      "verdict": "not checked",
      "evidence": "I confirmed the matching title div in both components and reproduced the live-update fix. I did not verify the review history or the original verification session."
    }
  ],
  "bugs": [
    {
      "title": "The Points tooltip disappears while the button still has keyboard focus",
      "steps": "Tab to Points, move the pointer over the focused button, then move it to the Shop heading without clicking.",
      "expected": "The focus-triggered tooltip stays available while Points retains keyboard focus.",
      "actual": "The tooltip disappeared and the button lost aria-describedby. DevTools still showed Points as the focused element."
    },
    {
      "title": "The focused Points button's accessible description omits the payout",
      "steps": "Focus Points with War Chest and Tithe at 320 points and inspect the button's computed description in Chrome's accessibility tree.",
      "expected": "The description includes the visible +300 total, +270 income and +30 interest.",
      "actual": "Chrome reported “Points After this battle Interest pays 10 for every 100 points you keep, up to 75.” All three payout amounts were missing from the button's description."
    }
  ],
  "verdict": "request changes"
}
```
