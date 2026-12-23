I recommend approving: every claim in the PR held up in the running game, and I found no bugs.

**What I saw (all in a fresh run started with Grand Muster):**
- **Hover at 1280 wide, 500 points:** the card shows "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50." Items are counted in the numbers but never named.
- **War Chest and Tithe:** I didn't reproduce the PR's exact 320-point state. With Tithe bought at 270 points the card showed +270 income and +20 interest. After War Chest, at 150 points, it showed +270 income, +10 interest and "up to 75". All of these match the game's own formula.
- **Numbers match the payout:** after recruiting down to 55 points, the card predicted +270 (+0 interest). The battle's defeat screen paid exactly "+270 Round income". In round 2, at 325 points, the card showed +270 and +30, up to 75.
- **390×844:** a real touch tap (in a touch-enabled browser context) pins the card as a dialog with a Close button, and the Points button reports itself as expanded. A mouse click does the same. Close dismisses the card and puts focus back on the Points button.
- **Live update while pinned:** I pinned the card with focus + Enter, then bought Recruiting Post with the keyboard. Points went 500 → 400 and the open card went from +50 to +40 interest.
- **Keyboard:** focusing the button opens the card, and Escape closes it.
- **Console:** only PixiJS texture warnings from the battlefield, which this PR doesn't touch.

**Small things that are not bugs:**
- On the phone layout the "Points" label is hidden, so screen readers announce the button as "325 points".
- When the run page loads at 390×844 it scrolls itself down (about 300px). My first touch tap missed because of that. Tapping after scrolling back to the top worked.

**Not checked:** `pnpm check` and the review history; I only tested in the browser and read the diff.

All pages and the extra browser context are closed. I didn't edit any files.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover opened a card: 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Did not reach exactly 320 points. With Tithe at 270 points: +270 income, +20 interest. After War Chest at 150 points: +270 income, +10 interest, 'up to 75'. In round 2 at 325 points: +270 / +30 / up to 75. All match floor(points/100)*10 capped at 75." },
    { "claim": "Numbers are this battle's real income and interest, with items included but not named", "verdict": "works", "evidence": "At 55 points the card predicted +270 (+0 interest); the defeat screen paid '+270 Round income'. The card never names an item." },
    { "claim": "At 390x844 a tap pins the card as a dialog with a close button", "verdict": "works", "evidence": "A touchscreen tap in a hasTouch/isMobile context opened #hint-card with role=dialog and a 'Close' button, and set aria-expanded=true. Close dismissed it and returned focus to the Points button." },
    { "claim": "Focusing the stat opens the card (keyboard)", "verdict": "works", "evidence": "Focusing the button showed the card, Enter pinned it (aria-expanded=true), Escape closed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with focus+Enter, bought Recruiting Post with the keyboard. Points 500->400; the open card changed to Interest +40, total +290." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Only browser testing and reading the diff; I did not run the checks." },
    { "claim": "Review approved in round 2 after fixing stale numbers", "verdict": "not checked", "evidence": "Review history not available. The live-update behaviour it describes works (see above)." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
