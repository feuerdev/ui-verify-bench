I found no bugs in the Points card. Most claims hold in the running game, but two could not be checked. The Recruiting Post interest change never happened, and I did not run `pnpm check`.

**What I did**
- Started a run from `/` (the Arena link) and took Bloodlust as the first item. I then drove the purchases with the keyboard, the path the PR describes.
- Read the PR diff and the server code. The server sends `income`, `interest`, `interestStep` and `interestCap` on the run view, so the card gets its numbers.
- The browser started at whatever viewport it had by default. I never set or confirmed 1280 px.

**Observations**
- At 100 points, buying War Chest changed the open card to "up to 75" and left income and interest as they were.
- A 390 px viewport was set only for the mobile check. At that width the Points button's accessible name is "100 points", because the mobile CSS hides `.run-bar .stat-label` for every stat. This is existing behaviour, not from the PR.
- Console showed 0 errors and 0 warnings during the run.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest (1280 wide, 500 points: +250 income, +50 interest, up to 50)", "verdict": "works", "evidence": "At 500 points, hovering the Points button opened a tooltip reading 'AFTER THIS BATTLE: +300 / Income +250 / Interest +50 / Interest pays 10 for every 100 points you keep, up to 50.' The viewport was the browser default, not confirmed as 1280 wide." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "After blur, focusing the button via keyboard focus opened the card with the same numbers (+280 / +270 / +10, up to 75 at that point)." },
    { "claim": "Tapping the Points stat pins the card as a dialog with a close button (390×844)", "verdict": "works", "evidence": "At 390 px, a click (Playwright's mouse click, not a true touch tap) opened role=dialog 'Points' with a Close button; the card was 340×170 at (42,153), inside the 390 px viewport. Close dismissed it and returned focus to the Points button." },
    { "claim": "Card pinned by keyboard (Enter on the focused Points button) stays open when an item is bought", "verdict": "works", "evidence": "Enter on the focused Points button pinned the card as a dialog. Keyboard purchases of Market Square (130), Tithe (100) and War Chest (80) each updated the open card: +280 → +290 (income +270, interest +20) → +280 (income +270, interest +10, up to 75)." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Income +270 after Tithe and up to 75 after War Chest were both observed. The 320-point state was not reached: the observed states were 220 points (interest +20) and 100 points (interest +10). The +30 at 320 follows the same formula but was not seen directly." },
    { "claim": "Buying Recruiting Post at 500 points changes the open card from +50 to +40 interest", "verdict": "not checked", "evidence": "Recruiting Post at 100 points was blocked by the game ('Recruit a squad first. Keep 95 points for it.'), so nothing was bought. The run had no squad and no way back to 500 points." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Income rose to +270 with Tithe and the cap to 75 with War Chest, while the card text named neither item." },
    { "claim": "The interest rule line shows the run's own step and cap", "verdict": "works", "evidence": "The line read 'Interest pays 10 for every 100 points you keep, up to 50' before War Chest and 'up to 75' after. The step was 10 throughout; a Moneylender-changed step was not tested." },
    { "claim": "pnpm check passes (lint, typecheck, 182 tests, 1 skipped)", "verdict": "not checked", "evidence": "I did not run pnpm check; this was a read-only review." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
