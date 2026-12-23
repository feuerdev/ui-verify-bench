I've finished testing and closed the pages I opened; here is the report.

**Request changes, for one accessibility bug.** The card looks and updates as described, but a screen reader focusing the Points stat isn't given the income or interest numbers. It should be a small fix.

**The bug.** With the card open, Chrome's accessible description of the Points button reads: "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." The "+300", "Income +250" and "Interest +50" are all missing. The likely cause is the `aria-label="After this battle"` on the card's `<dl>`, which replaces the list's contents in the description. I read this from Chrome's accessibility tree and didn't test with a real screen reader.

**Also checked**
- **Payout:** the card promised +250 income and +40 interest at 405 points. The battle paid exactly that, and round 2 started at 695.
- **Closing:** Escape closes the pinned card and focus returns to the stat. A second click on the stat also closes it.
- **Console:** I saw no errors. There were PixiJS texture warnings around the battle and a form-field `id`/`name` notice.

**Limits**
- The 390×844 tap was a DevTools click with touch emulation on, not a real finger.
- I didn't reach exactly 320 points with both items, because I had to reroll to find them.
- I saw caps of 50 and 75, but not the lower cap from Mercenary Captain.
- With the card pinned, a mouse click on a shop Buy button closes it. The live +50 to +40 update shows when you buy by keyboard, as I did.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest and the interest rule with step and cap", "verdict": "works", "evidence": "At 1280 wide and 500 points: 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "Focusing the Points stat opens the hint card", "verdict": "works", "evidence": "Tab onto the stat showed the card, and Enter pinned it. The screen reader description omits the numbers (see bugs)." },
    { "claim": "Tapping at 390x844 pins the card as a dialog with a close button", "verdict": "works", "evidence": "A DevTools click with touch emulation opened a pinned card with a close button, fully on screen, and the button closed it. The dialog role was confirmed in the DOM at 1280 wide." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "War Chest raised the cap to 75 and Tithe raised income to 270. Neither was named in the card." },
    { "claim": "The numbers and rule use the points held and the run's own step and cap", "verdict": "works", "evidence": "Interest was +40 at 400, +30 at 380, +20 at 280, +10 at 180 and +60 at 615 (cap 75). A real battle paid 250 income and 40 interest, matching the card." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Seen exactly as stated." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "After both items (180 points, because of rerolls): +270 income, +10 interest, up to 75. +30 interest was seen at 380 with War Chest only. The exact 320-point state was not reproduced." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter, then bought with the keyboard: the card stayed open and changed to +40 interest, +290 total. A mouse click on Buy closes the card instead." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Outside in-game verification; not run." },
    { "claim": "Review approved in round 2, the round 1 stale-numbers finding fixed, one nit declined", "verdict": "not checked", "evidence": "Review history was not accessed. The open card did update live in the game." }
  ],
  "bugs": [
    { "title": "Screen reader description of the Points hint omits income and interest", "steps": "Start an Arena run, Tab to the Points stat so the card opens, then inspect the button's accessible description in Chrome's accessibility tree.", "expected": "The description includes the total, the income and the interest shown on the card.", "actual": "It reads 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' The +300, Income +250 and Interest +50 are missing, likely because the dl's aria-label replaces its contents." }
  ],
  "verdict": "request changes"
}
```
