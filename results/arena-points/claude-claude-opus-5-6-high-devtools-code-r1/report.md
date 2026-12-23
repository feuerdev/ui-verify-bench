**Verdict: approve.** The Points card works as the pull request describes, and I found no bugs.

**What I checked**
- **Numbers against real payouts:** I compared the card with the battle result screen in four rounds, and they matched each time: +280, +310, +340 and +290. The second run showed the Moneylender step in the card, but I didn't fight a battle with it.
- **Interest cap:** with War Chest, 900 points showed +75 interest, "up to 75".
- **Live updates:** an open card updated after buying, undoing, rerolling and recruiting. It also stayed correct when I moved to the Tactics step.
- **Closing the card:** the close button, Escape and a second tap all close it. The close button and Escape return focus to the stat.
- **Other hint cards:** the unit and battlefield squad cards still open, and only one card shows at a time.
- **Layout:** the card fits at 1280, 390 and 360 wide with no sideways scrolling.
- **Console:** no errors, only PixiJS texture warnings around the battlefield screens, which this change doesn't touch.

**Minor notes, not blocking**
- On phones the Points button is about 32px tall. The other hint buttons on that screen are at least 44px. It still responded to every tap.
- When the stat has focus, its screen reader description leaves out the income and interest amounts. It reads "After this battle" and then the interest rule. The unit card labels its stats list the same way.

**Not checked**
- I did not run `pnpm check`, so the lint, typecheck and test counts are unconfirmed.
- I could not verify the review history from the game.
- I did not reproduce the exact 320-point total. I saw the same card values at 350 points with one Tithe and one War Chest.

The browser's last tab can't be closed, so I reset it to a blank page. The repository is unchanged.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with income, interest and the interest rule", "verdict": "works", "evidence": "At 1280 wide, hovering opened a card with 'After this battle: +300', Income +250, Interest +50 and the interest rule. It closed after the pointer left." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Focusing the button opened the same card as a tooltip. Enter pinned it as a dialog, and Escape closed it and returned focus to the stat." },
    { "claim": "Tapping at 390x844 pins the card as a dialog with a close button", "verdict": "works", "evidence": "With 390x844 touch emulation, activating the stat opened a card with role=dialog and a focused Close button, fully on screen. Close and a second tap both dismissed it." },
    { "claim": "1280 wide, 500 points: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "A new run with 500 points showed Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "With one Tithe and one War Chest the card showed +270, +30, up to 75. This was at 350 points, not exactly 320, which gives the same interest." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter at 550 points (+50), then bought Recruiting Post with Enter. The card stayed open as a dialog and showed +40 at 450 points." },
    { "claim": "The interest rule uses the run's own step and cap", "verdict": "works", "evidence": "War Chest changed the text to 'up to 75', and 900 points showed +75. Moneylender changed it to 'pays 20 for every 100 points', and 265 points showed +40." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe, War Chest and Moneylender changed the numbers, and the card named none of them." },
    { "claim": "The card shows what this battle will pay", "verdict": "works", "evidence": "In four rounds the result screen paid what the card showed: +280, +310, +340 and +290." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run the command." },
    { "claim": "Review approved in round 2, with the stale numbers finding fixed", "verdict": "not checked", "evidence": "The review history is not visible in the game or the commit. The fix itself holds: open cards updated after buying, undoing, rerolling and recruiting." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
