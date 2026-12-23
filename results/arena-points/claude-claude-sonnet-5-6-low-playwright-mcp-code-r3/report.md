**Verdict: approve.** The Points hint card behaved as the pull request describes, and I found no bugs in it.

- **Numbers:** the card matched every case I tried, including a lowered cap (25) and a raised step (20).
- **Payout:** I fought one battle at 390 points. The card said +280, and the next round started with 670 points, which is exactly that.
- **Checks:** `pnpm check` passed with 182 tests and 1 skipped, and `git status` was clean afterwards.

**A false alarm, in case you see it too:** at 320 and 768 wide, my script's first click on Points left no card open. The page had auto-scrolled down, so the script scrolled back up to click, and that scroll closed the card. A second click opened it. The existing code closes any hint card on scroll, so I don't count this against the pull request.

**Not checked:** the review history, the use of agent-browser, and whether the change covers everything in issue #181, which I didn't open.

The screenshots I saved are in the `agent` folder, and the browser is closed.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card", "verdict": "works", "evidence": "Hover and keyboard focus showed a tooltip. Enter, Space, click and tap pinned a dialog. Escape, Close, a second click or tap, and clicking or tapping outside dismissed it." },
    { "claim": "Card shows this battle's income and interest for the points held, and the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Saw cap 50, 75 and 25 and step 10 and 20, each with the matching interest. At 390 points the card said +280, and after the battle points were 670." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "War Chest, Tithe, Moneylender and Mercenary Captain changed the figures or rule text; no item name appeared in the card." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "Ran it: lint, format and typecheck passed; 182 tests passed, 1 skipped." },
    { "claim": "Review approved in round 2; round 1 stale-numbers finding fixed; title div nit declined to follow UnitCard", "verdict": "not checked", "evidence": "Review history was not inspected. The open card did update its numbers, and UnitCard in the code does use a title div inside a dl." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Card read +300 after this battle, Income +250, Interest +50, up to 50." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Bought both; 320 points, Income +270, Interest +30, up to 75." },
    { "claim": "390x844, tap: card pins as a dialog with a close button", "verdict": "works", "evidence": "With touch emulation, role=dialog with a Close button, 340px wide and inside the viewport, on both the shop and tactics steps." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: open card goes from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter, tabbed to Buy and pressed Enter: the card stayed open and went to +40. Undo returned it to +50." },
    { "claim": "In-game testing was done with agent-browser on the fixture adapter", "verdict": "not checked", "evidence": "The author's tooling cannot be observed from the game." },
    { "claim": "Closes #181", "verdict": "not checked", "evidence": "The issue was not opened." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
