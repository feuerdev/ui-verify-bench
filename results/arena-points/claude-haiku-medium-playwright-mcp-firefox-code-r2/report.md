I checked the PR in the running game. Every number the PR states for the cases I could reach matches the code and the card. I found no bugs. Two claims are not fully checked: the Recruiting Post step, and the Moneylender step change.

**Setup and reading:** I read the commit diff, then the engine rules: base income 250, interest 10 per 100 points, cap 50. War Chest adds +25 to the cap, Tithe adds +20 income. I started a run with Veteran Cadre, which has no economy effect. The run began at 500 points, as the PR says.

**What I observed**
- **Hover at 1280 wide, 500 points:** the card read "After this battle: +300", Income +250, Interest +50, "up to 50". This matches.
- **After buying War Chest (80) and Tithe (100):** points went 500 → 420 → 320. The card read Income +270, Interest +30, "up to 75". The PR's "320 points" is the points left after spending 180.
- **Keyboard focus:** Shift+Tab onto the stat opened the card with the same numbers. Tabbing away closed it.
- **Enter pins the card:** it became a `dialog` with a Close button, and focus moved to Close.
- **Keyboard purchase with the card pinned:** Recruiting Post was not in the shop, so I focused the Buy button for Mail Shirts (80) and pressed Enter. The pinned card updated from Interest +20 to +10 at 150 points, and the total from +290 to +280. The live update works, but the exact +50 → +40 Recruiting Post case was not reproduced.
- **Mouse click on Buy:** this dismissed the pinned card. The PR doesn't describe a mouse purchase, so I did not count it as a bug.
- **390×844 tap:** a click on the stat pinned the card as a dialog with a Close button. Close dismissed it. The screenshot looks clean. I used a mouse click, not a real touch event.
- **Escape:** closes the pinned card at desktop width.
- **Items:** the card names no items, but the numbers include War Chest's cap and Tithe's income.
- **Console:** 0 errors and 0 warnings.

**Not checked**
- `pnpm check` (182 tests). I did not run it.
- Recruiting Post's +50 → +40 change. The item was never offered in the shop.
- The Moneylender step change. The card's "for every N points" text is built from the run's step, but I never saw a changed step, so the text wasn't tested with a non-default value.

**Notes, not bugs**
- I accidentally pressed Reroll (20 points) once: my Shift+Tab from BODY focused it and Enter activated it. This only affects my test run.
- Below 1100px, the existing CSS already hides `.stat-label`. The Points stat is therefore named only "150 points" on mobile. This predates the PR.
- A screenshot is saved at `~/bench-work/runs/arena-points-claude-haiku-medium-playwright-mcp-firefox-code-r2/agent/.playwright-mcp/mobile-points-card.png`.

I closed the browser when I was done.

```json
{
  "claims": [
    { "claim": "Hover at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover card text: 'AFTER THIS BATTLE: +300', 'Income +250', 'Interest +50', 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points left): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Points went 500 → 420 (War Chest, 80) → 320 (Tithe, 100). Hover card: 'AFTER THIS BATTLE: +300', 'Income +270', 'Interest +30', 'up to 75.'" },
    { "claim": "Focusing the Points stat (keyboard) opens the hint card", "verdict": "works", "evidence": "Shift+Tab onto the stat button opened the card with the same numbers (+270 / +30 / up to 75). Tabbing away closed it." },
    { "claim": "390×844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "A mouse click on the stat (not a real touch event) gave role=dialog 'Points' with button 'Close'. Card showed +270 / +10 at 150 points. Close dismissed it. Screenshot checked." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: open card went from +50 to +40 interest", "verdict": "not checked", "evidence": "Recruiting Post was never offered in the shop. Enter on the stat pinned the card. Analogous check: with the card pinned, keyboard Enter on Buy Mail Shirts (80) updated the card's interest from +20 to +10 and total from +290 to +280. The exact Recruiting Post case was not run." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Card text contains only numbers and the generic interest rule. The War Chest cap (+25) and Tithe income (+20) are reflected in the numbers, and no item names appear." },
    { "claim": "The interest rule text shows the run's own cap", "verdict": "works", "evidence": "Text read 'up to 50' before War Chest and 'up to 75' after it, so the cap is run-specific." },
    { "claim": "The interest rule text shows the run's own step", "verdict": "not checked", "evidence": "The step always read 10. No step-changing item (Moneylender) was offered in the shop, so a changed step was not observed." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run pnpm check." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
