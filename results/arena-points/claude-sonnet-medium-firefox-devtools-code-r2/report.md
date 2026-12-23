**I recommend approving.** The Points card showed correct numbers in every state I tried, and I found no bugs.

**What I checked**
- **Payout:** in round 1 the card promised +335 (325 income, 10 interest). The battle paid exactly that, taking points from 110 to 445.
- **Live updates:** the pinned card updated after buying War Chest (by keyboard), and after buying Recruiting Post and undoing it (both by scripted click).
- **Controls:** hover, keyboard focus, Enter to pin, Escape with focus returning, the close button, clicking the stat again and pressing outside all behaved.
- **`pnpm check`:** passed, with 182 tests passed and 1 skipped.

**Limits**
- **War Chest plus Tithe at 320 points:** I couldn't get that exact shop. I checked War Chest and Tithe separately within one run, with Plunder also owned by the time I bought Tithe.
- **Tap on a phone:** I used a click in a 390×844 window, not a real touch.
- **Interest step:** Moneylender never appeared, so I only saw the step of 10.

**One minor point, not blocking:** at 390 wide the new Points button is about 70×32 px. The Replay link and recruit buttons get a 44 px minimum height on phones, so you may want the same here.

Running `pnpm check` also installed dependencies into the code folder; `git status` stayed clean. I closed the browser session.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with income, interest and the interest rule", "verdict": "works", "evidence": "Hover and keyboard focus opened a tooltip. Click or Enter pinned a dialog with focus on Close. Tap was tested as a click at 390 wide, not real touch." },
    { "claim": "The card shows this battle's income and interest for the points held", "verdict": "works", "evidence": "Card showed +325 income and +10 interest at 110 points. After the battle the result read '+335, 325 income and 10 interest' and points went to 445." },
    { "claim": "The interest rule uses the run's own step and cap", "verdict": "works", "evidence": "Cap read 50 at the start and 75 after War Chest. Step read 10. A changed step (Moneylender) was not seen." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Plunder raised income from 250 to 325 and Tithe from 325 to 345. War Chest raised the cap to 75. The card named no items." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly these values, total +300." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "This exact state was not reached. War Chest and Tithe each had the expected effect at other point totals." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "A click at 390x844 gave role=dialog with a 44px close button, inside the viewport with no horizontal overflow. Real touch was not tested." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card updates its interest", "verdict": "works", "evidence": "War Chest bought by keyboard with the card pinned: interest went from +50 to +40. Recruiting Post bought by scripted click with the card pinned: +20 to +10, and Undo restored +20." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "Ran it: lint, Prettier and typecheck passed; 182 tests passed, 1 skipped." },
    { "claim": "Review approved in round 2; round 1 stale-numbers finding fixed; one nit declined", "verdict": "not checked", "evidence": "The review history was not checked. The open card did update with purchases." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
