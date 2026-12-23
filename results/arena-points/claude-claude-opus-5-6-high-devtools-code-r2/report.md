**Approve.** The Points card works as the pull request describes, and I found no bugs. I played four rounds of one Arena run, and the card matched the payout in all three battles I fought.

| Battle | Points held | Items | Card before the battle | Payout |
|---|---|---|---|---|
| Round 1 | 125 | War Chest | +260 (250 + 10) | +260 (250 + 10) |
| Round 2 | 105 | War Chest, Moneylender | +270 (250 + 20) | +270 (250 + 20) |
| Round 3 | 275 | War Chest, Moneylender, Tithe | +310 (270 + 40) | +310 (270 + 40) |

- **Cap:** with 585 points and an interest step of 20, the card showed +75, which is the cap.
- **Nothing else broke that I saw:** the Archers and Shield Infantry cards still work, and the card also opens on the Tactics step. The run bar fits at 1280, 1100 and 390 px wide. The console showed no errors, only PixiJS texture warnings; I didn't check whether those predate this change.
- **Small touch target (not blocking):** on a phone, the Points button is about 68×32 px. Many other phone controls in the stylesheets are set to at least 44 px high.

**Not checked:**
- I didn't run `pnpm check`.
- The review history can't be seen from the game or the commit.
- I didn't repeat two of the PR's examples exactly. I also owned Moneylender when I had War Chest and Tithe, and I bought Swift Horses instead of Recruiting Post for the live update.

I closed the game page; the browser needs one tab, so a blank one is still open. The repository is unchanged.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card", "verdict": "works", "evidence": "At 1280 wide, hovering opened a tooltip card titled Points, and it closed after the pointer left." },
    { "claim": "Focusing the Points stat opens a hint card", "verdict": "works", "evidence": "Tabbing to the stat opened the tooltip. Enter pinned it as a dialog with focus on Close, and Escape closed it and returned focus to the stat." },
    { "claim": "Tapping at 390x844 pins the card as a dialog with a close button", "verdict": "works", "evidence": "With 390x844 touch emulation, activating the stat opened a pinned card with role dialog and a close button, fully on screen. The close button dismissed it." },
    { "claim": "At 1280 wide with 500 points, hover shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "The card showed 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "The card shows this battle's income and interest for the points you hold", "verdict": "works", "evidence": "The card matched the payout in three battles: +260 (250+10), +270 (250+20) and +310 (270+40). With 65 points it showed +0 interest." },
    { "claim": "The interest rule uses the run's own step and cap", "verdict": "works", "evidence": "War Chest changed the text to 'up to 75', and Moneylender changed it to 'pays 20 for every 100 points'. With 585 points the interest was capped at +75." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Exact state not reproduced because my run also had Moneylender. With War Chest alone at 370 points: +30 interest, up to 75. After adding Tithe, income went from +250 to +270." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With War Chest, Moneylender and Tithe owned, the numbers included their effects and the card text named no item." },
    { "claim": "A card pinned by keyboard updates after a purchase, from +50 to +40 interest", "verdict": "works", "evidence": "I pinned the card with Enter at 500 points, then bought Swift Horses (80 points) by keyboard instead of Recruiting Post. The open card changed from +50 to +40 interest and the total from +300 to +290." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Review approved in round 2, with one nit declined", "verdict": "not checked", "evidence": "The review history is not visible in the game or the commit. The stale-numbers fix it mentions does work in the game." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
