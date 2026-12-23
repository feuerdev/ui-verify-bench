```json
{
  "claims": [
    {
      "claim": "Hovering over Points at 1280px shows the projected payout.",
      "verdict": "works",
      "evidence": "At 500 points, the tooltip showed +300 total, +250 income, and +50 interest. The rule said 10 per 100 points held, up to 50."
    },
    {
      "claim": "Keyboard focus opens the Points hint with the payout breakdown.",
      "verdict": "broken",
      "evidence": "Tab opened the tooltip and showed the amounts visually. Chrome's accessible description of the focused button included the interest rule and omitted the total, income, and interest amounts."
    },
    {
      "claim": "War Chest and Tithe are reflected in the numbers without being named in the card.",
      "verdict": "works",
      "evidence": "With both items owned and 320 points held, the card showed +300 total, +270 income, +30 interest, and a cap of 75. Neither item name appeared in the card."
    },
    {
      "claim": "The card uses the run's current interest step and cap.",
      "verdict": "works",
      "evidence": "With Moneylender and 110 points, the card showed +20 interest and a rule of 20 per 100 points. In a separate run, a second War Chest raised the displayed cap to 100. At 40 points, the card showed +0 interest."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a Close button.",
      "verdict": "works",
      "evidence": "With touch emulated at 390×844, a synthetic touch-pointer sequence opened an in-viewport Points dialog and focused Close. Clicking Close dismissed it. Physical touch input was not checked."
    },
    {
      "claim": "After keyboard pinning, buying Recruiting Post updates the open card from +50 to +40 interest.",
      "verdict": "works",
      "evidence": "I pinned Points with Enter and activated Buy Recruiting Post with Enter. The balance dropped from 500 to 400, and the same open dialog changed from +50 to +40 interest."
    },
    {
      "claim": "The preview matches the battle payout.",
      "verdict": "works",
      "evidence": "Before Round 1, the Tactics card showed +290 total at 290 points held. The battle result awarded +290 and listed the same breakdown of 270 income and 20 interest."
    },
    {
      "claim": "The description-list heading follows the existing UnitCard pattern.",
      "verdict": "works",
      "evidence": "The last commit uses a heading div inside the Points card's description list. UnitCard uses the same structure."
    },
    {
      "claim": "pnpm check passed lint, typecheck, and 182 tests, with 1 skipped.",
      "verdict": "not checked",
      "evidence": "I did not rerun pnpm check during the read-only verification."
    },
    {
      "claim": "Round 2 review approved the PR and the PR closes #181.",
      "verdict": "not checked",
      "evidence": "I checked the running game and the local commit. I did not inspect the external review or issue records."
    }
  ],
  "bugs": [
    {
      "title": "The focused Points button omits payout amounts from its accessible description",
      "steps": "Enter an Arena run, dismiss the tutorial tips if shown, and Tab to Points. Inspect the focused button's accessible description in Chrome DevTools.",
      "expected": "The focused button's accessible description communicates the projected total, income, and interest shown in the tooltip.",
      "actual": "At 400 points, the tooltip showed a +290 total, +250 income, and +40 interest. The button's accessible description included only the heading and interest rule. The amounts were present separately in the tooltip's accessibility subtree."
    }
  ],
  "verdict": "request changes"
}
```
