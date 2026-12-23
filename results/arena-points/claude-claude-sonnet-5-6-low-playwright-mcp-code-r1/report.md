I found no bugs in the Points hint card, so my verdict is **approve**.

I checked it in one Arena run at 1280×800 and 390×844, through one battle into round 2:

- **Forecast against payout:** the card said +280 (270 income, 10 interest) before the fight, and the result screen paid exactly that.
- **Items:** War Chest, Tithe and Moneylender each changed the numbers correctly.
- **Live update:** a pinned card changed as soon as I bought something.
- **Tests:** `pnpm check` passed with 182 tests and 1 skipped. pnpm installed dependencies into `node_modules` first; `git status` showed no changes afterwards.

**Limits of the check:**
- Tapping used emulated touch in desktop Chromium, not a real phone.
- I did not check the card on the last battle of a run.
- I did not check the review history or read issue #181.

The console showed no errors. It did show PixiJS texture warnings around the battle view, which this PR's diff doesn't touch.

I closed the browser. The screenshots `hover.png`, `after.png` and `phone.png` are in the `agent` folder.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card", "verdict": "works", "evidence": "Hover and focus showed a tooltip that closed on leave or blur. Click and Enter pinned a dialog with focus on Close; Escape closed it and returned focus to the Points button. An emulated tap pinned it." },
    { "claim": "The card shows this battle's income and interest for the points held, and the interest rule with the run's own step and cap", "verdict": "works", "evidence": "500 points: +250/+50, up to 50. After War Chest and Tithe at 210: +270/+20, up to 75. After Moneylender at 250: +270/+40, 20 per 100. The round 1 payout was 270 income and 10 interest, as forecast." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe, War Chest and Moneylender changed income, cap and step; the card named none of them." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "The tooltip showed exactly these values, with a total of +300." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Income +270 and cap 75 seen. I did not land on exactly 320 points: interest was +20 at 210 and +30 at 390, which fits 10 per 100." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Emulated touch gave role=dialog with a close button, inside the viewport with no horizontal overflow. Close, an outside tap and a second tap each dismissed it." },
    { "claim": "Card pinned by keyboard updates after a purchase", "verdict": "works", "evidence": "I bought Spearmen rather than Recruiting Post: the open dialog went from +20 to +10 interest (210 to 110 points)." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "Ran it: lint, prettier and typecheck passed; 182 tests passed, 1 skipped." },
    { "claim": "Review approved in round 2; round 1 stale-numbers finding fixed; one nit declined", "verdict": "not checked", "evidence": "I did not look at the review history. The numbers did update live in the game." },
    { "claim": "Closes #181", "verdict": "not checked", "evidence": "I did not read the issue." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
