```json
{
  "claims": [
    {
      "claim": "Hovering over Points at 1280 px and 500 points shows +250 income, +50 interest, and a cap of 50.",
      "verdict": "works",
      "evidence": "The hover card showed +300 after this battle, split into +250 income and +50 interest. The rule said 10 per 100 points, up to 50."
    },
    {
      "claim": "Keyboard focus opens the Points hint.",
      "verdict": "works",
      "evidence": "Tabbing to Points opened the visible tooltip. Enter pinned it and moved focus to Close. Escape dismissed it and returned focus to Points."
    },
    {
      "claim": "The card includes item effects without naming the items.",
      "verdict": "works",
      "evidence": "Tithe raised income to +270. With Tithe and War Chest active at 320 points, the card showed +270 income and +30 interest, capped at 75. Neither item appeared by name in the card."
    },
    {
      "claim": "The displayed rule and amounts match the upcoming battle payout.",
      "verdict": "works",
      "evidence": "With War Chest active, the card forecast +30 interest at 320 points, +60 at 620, and +75 at 950. Each battle paid the forecast amount, plus +270 income. Every run I inspected used a step of 100."
    },
    {
      "claim": "Buying Recruiting Post updates the keyboard-pinned card in place.",
      "verdict": "works",
      "evidence": "I pinned the card with Enter, tabbed to Buy Recruiting Post, and activated it with Enter. The card stayed open as the balance went from 570 to 470 and interest changed from +50 to +40."
    },
    {
      "claim": "At 390×844, tapping Points pins a dialog with a Close button.",
      "verdict": "not checked",
      "evidence": "A DevTools click and synthetic touch pointer events each opened the dialog in touch emulation. The card fit in the viewport, and Close dismissed it and returned focus to Points. DevTools generated a mouse pointer for its click, so I did not verify a trusted touch tap."
    },
    {
      "claim": "The title div inside the Points definition list follows the existing UnitCard pattern.",
      "verdict": "works",
      "evidence": "In the rendered DOM, both the Points payout list and the Spearmen Base stats list started with a title div followed by divs grouping term and value pairs."
    },
    {
      "claim": "pnpm check passed lint and type checking with 182 tests passing and 1 skipped, and review approved in round 2.",
      "verdict": "not checked",
      "evidence": "I tested the running game and did not run the checks or inspect the review history."
    }
  ],
  "bugs": [
    {
      "title": "The focused Points button omits payout amounts from its accessible description",
      "steps": "At 1280 px, tab to Points and inspect the focused button in Chrome's accessibility tree.",
      "expected": "The focused button's tooltip description conveys the current income and interest amounts.",
      "actual": "At 320 points, the button description included the interest rule and cap but omitted the visible +270 income, +30 interest, and +300 total."
    },
    {
      "title": "The battle result says there were no orders after orders were submitted",
      "steps": "Recruit Spearmen in Arena, enter orders in Tactics, click Fight, and choose Skip to result. Return to Tactics and open Past orders.",
      "expected": "The result acknowledges the submitted orders or explains why the troops could not follow them.",
      "actual": "The fixture result repeatedly said the troops charged without orders. The submitted text appeared in Past orders. I did not establish whether this behavior predates the PR."
    }
  ],
  "verdict": "request changes"
}
```
