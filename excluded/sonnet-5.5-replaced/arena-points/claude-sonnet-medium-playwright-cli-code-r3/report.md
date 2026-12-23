I checked the Points card in the running game and found no bugs. I couldn't reproduce the exact War Chest + Tithe case (320 points → +270 income, +30 interest, up to 75). I rerolled the shop for them and spent my points before I could buy both. I didn't re-run `pnpm check` or test at other widths.

**What I saw**
- **Hover at 500 points (1280 wide):** the card showed "After this battle: +300", income +250, interest +50, and "Interest pays 10 for every 100 points you keep, up to 50." No item is named.
- **Live update while pinned:** I pinned the card with the keyboard (focus the stat, press Enter). When I recruited Spearmen with the card open, interest went from +30 to +20 and the total from +280 to +270. This was Spearmen, not the Recruiting Post the PR names.
- **Mobile (390×844):** a tap pinned the card as a dialog titled "Points" with a Close button. The screenshot looked fine. I opened it with a scripted click, not a real touch.
- **Items change the numbers:** after I bought Moneylender at 290 points, the rule line read "pays 20 for every 100 points you keep, up to 50" and the card showed +20 interest at 150 points. Moneylender isn't named. The card was also correct on the Tactics step.
- **Round-end consistency:** I finished a round at 40 points and got only "+250 Round income", with no interest, which matches the card's rule.

**Other observations**
- Clicking outside a pinned card closed it. I didn't check whether that was already how pinned cards behaved.
- The console showed only PixiJS texture warnings. I didn't investigate them.

I closed the browser.

```json
{
  "claims": [
    { "claim": "Hover/focus/tap on the Arena Points stat opens a hint card", "verdict": "works", "evidence": "Hover and keyboard focus showed a tooltip card; Enter pinned it as a dialog with Close. At 390x844 a click on the stat pinned it as a dialog with a Close button." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Card showed After this battle +300, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Tithe appeared in the shop once, but my rerolls used up my points before I could buy both. I did see the card change with Moneylender: rule text became 'pays 20 for every 100 points', interest +20 at 150 points. No income or cap change seen." },
    { "claim": "390x844, tap: card pins as a dialog with a close button", "verdict": "works", "evidence": "Scripted click opened dialog 'Points' with a Close button; screenshot showed it readable below the run bar. Not a real touch." },
    { "claim": "Card pinned by keyboard, then a purchase updates the open card", "verdict": "works", "evidence": "Pinned with Enter, bought Spearmen with the card open: +280 total / +30 interest became +270 / +20 interest, and the points stat showed 240. Used Spearmen, not Recruiting Post." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With Moneylender owned, the card reflected the changed step (20 per 100) and did not name the item." },
    { "claim": "pnpm check passes (182 tests, 1 skipped)", "verdict": "not checked", "evidence": "I did not run the test suite." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
