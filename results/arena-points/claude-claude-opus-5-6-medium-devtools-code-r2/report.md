The Points hint card works as the PR describes, and I found no bugs, so my verdict is **approve**. I played one run in the browser, including a full battle. The card predicted +280 (270 income, 10 interest), and the result screen paid exactly that, taking points from 190 to 470.

**Differences from the PR's own steps**
- **War Chest and Tithe:** I needed two paid rerolls to find Tithe, so I had 290 points instead of 320. The card correctly showed +270 income, +20 interest, up to 75. I did not see the exact +30 at 320 points.
- **Recruiting Post:** it never appeared in my shop. I bought War Chest by keyboard with the card pinned instead, and the open card went from +50 to +40.

**Also checked, all fine**
- The open card updated after undo, rerolls, recruiting, Moneylender (20 per 100 points) and Plunder (+345 income with Tithe).
- Escape and the close button both closed the card and returned focus to the Points button. A second activation of the Points button also closed it.
- The unit hint card I opened still worked, and there were no console errors.

**Minor notes, not blocking**
- At 390 px wide, the Points button is about 32 px tall, while the other buttons I measured there are at least 44 px. Tapping it still worked.
- On desktop, the −80 badge after a purchase shifts the Points stat left, so an open pinned card partly covers its label.

**Side effect:** running `pnpm check` made pnpm install 239 packages into the `code` folder. Git shows no changed files there.

I did not check the PR's review history.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card", "verdict": "works", "evidence": "At 1280 wide, hovering opened a tooltip card with income, interest and the rule. It closed after the pointer left." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Focusing the button from a script opened the same card as a tooltip. Enter then pinned it as a dialog with focus on the close button." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "The card showed: After this battle +300, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Checked at 290 points instead of 320 because I paid for two rerolls to find Tithe. The card showed +270 income, +20 interest, up to 75, which is correct for 290. The exact +30 at 320 points was not reproduced." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "With touch emulation, activating the stat opened a card with role dialog, fully on screen, with a 44x44 close button. Close dismissed it and returned focus to the Points button." },
    { "claim": "A pinned open card updates its numbers after a purchase (PR example: Recruiting Post, +50 to +40)", "verdict": "works", "evidence": "Recruiting Post was never offered. With the card pinned by keyboard, buying War Chest by keyboard changed the open card from +50 to +40 interest and the cap from 50 to 75. It also updated on undo, reroll, recruiting and Tithe." },
    { "claim": "The rule uses the run's own step and cap", "verdict": "works", "evidence": "Moneylender changed the rule to 'pays 20 for every 100 points', and War Chest changed the cap to 75. Undo restored both." },
    { "claim": "The card shows this battle's income and interest for the points you hold", "verdict": "works", "evidence": "At 190 points the card said +280 (270 + 10). After the battle the result screen showed '+280, 270 income and 10 interest' and points went from 190 to 470." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe, Plunder, War Chest and Moneylender changed the numbers. No item name appeared on the card." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "works", "evidence": "I ran pnpm check: lint and typecheck were clean, 182 tests passed, 1 skipped." },
    { "claim": "Review approved in round 2, one nit declined", "verdict": "not checked", "evidence": "I did not look at the review history. The stale-numbers problem it mentions did not occur in the game." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
