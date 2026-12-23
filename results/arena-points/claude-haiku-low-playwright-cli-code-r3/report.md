Verified in the running game at localhost:5173. I found no bugs. Two claims could not be fully checked, so they are marked "not checked" below.

What I did in the game: I started a run, rerolled the shop, bought items, and recruited nothing. I abandoned the first run and started a second one to get Recruiting Post in the shop. The screenshots are `shot-hover1.png`, `shot-mobile-pinned.png` and `shot-mobile-tap.png` in `~/bench-work/runs/arena-points-claude-haiku-low-playwright-cli-code-r3/agent`. The browser is closed.

- **Hover at 1280 wide, 500 points:** the card shows "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50." The screenshot matches.
- **Hover, focus, tap open the card:** hover worked. Focusing the stat and pressing Enter pinned the card. A click at 390×844 pinned it as a `role="dialog"` with a Close button.
- **390×844 tap pins as a dialog with a close button:** works (screenshot checked).
- **Card keeps the numbers live:** with the card pinned, rerolling changed points from 230 to 170 and the card updated to +260 and +10 interest without reopening.
- **Keyboard pin, then Buy Recruiting Post:** with the card pinned by keyboard, buying Recruiting Post (500 to 400 points) changed the card from +50 to +40 interest, total +290. The PR's claim holds.
- **War Chest raises the cap:** at 200 points (after buying War Chest) the card shows +270 total, +20 interest, "up to 75", and does not name the item.
- **Items are not named in the card:** the War Chest card above names no item.
- **Interest rule uses the run's own step and cap:** shows step 10 and cap 50 by default, and cap 75 with War Chest. I did not see a different step, so this is only partly checked.

Not checked:
- **Tithe and the exact 320-point scenario (+270 income, +30 interest, up to 75):** Tithe never appeared in a shop I could afford it from, and I could not reach 320 points with War Chest and Tithe together. I checked the War Chest cap separately, and the income path only through the card's arithmetic.
- **Run's own interest step changed by an item:** Moneylender would show "Interest pays 20…", but I could not afford it while keeping the 95 points the game requires before the first squad. Unverified.

Notes: rerolls and purchases spent points, so the amounts above differ from the PR's 500-point figures. The points card closes when you click elsewhere, and a blocked Buy replaces it with the reason card. I saw no console errors.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover showed 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.' Screenshot shot-hover1.png matches." },
    { "claim": "Hovering, focusing or tapping the Points stat opens the hint card", "verdict": "works", "evidence": "Mouse hover opened the card. Focusing the stat and pressing Enter pinned it (aria-expanded=true, role=dialog). A click at 390x844 pinned it as a dialog." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Tithe never appeared in an affordable shop, so the 320-point combination was not reproduced. War Chest alone at 200 points showed +270 total, +20 interest, 'up to 75', which matches the formula. Tithe's +20 income was not observed in the UI." },
    { "claim": "Interest rule shown with the run's own step and cap", "verdict": "works", "evidence": "Card shows 'Interest pays 10 for every 100 points you keep, up to 50' by default and 'up to 75' after War Chest. A changed step (Moneylender) was not observed, so only the cap was confirmed." },
    { "claim": "390x844 tap pins the card as a dialog with a close button", "verdict": "works", "evidence": "After a tap-style click at 390x844 the card had role=dialog with a 'Close' button; screenshot shot-mobile-pinned.png shows the pinned card." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: open card went from +50 to +40 interest", "verdict": "works", "evidence": "Pinned via focus and Enter at 500 points: +300, interest +50. After buying Recruiting Post (points 400) the same open card showed +290 total, interest +40." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With War Chest owned the card showed the raised cap (up to 75) and no item name. Tithe's income effect was not checked (see above)." },
    { "claim": "Card numbers update while open when points change", "verdict": "works", "evidence": "Card pinned at 230 points showed +270 / +20. After a reroll with the card pinned (points 170) it showed +260 / +10 without reopening." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
