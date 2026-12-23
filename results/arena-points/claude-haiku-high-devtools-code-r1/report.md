The pull request holds up in the running game. I found no bugs. Some claims I could not reach, and they are marked not checked.

**What I checked (1280 wide unless noted)**
- **Hover at 500 points:** the card reads Income +250, Interest +50, "up to 50", After this battle +300. The interest rule text reads "Interest pays 10 for every 100 points you keep, up to 50."
- **Buying Tithe (380 points):** Income +270, Interest +30, up to 50. War Chest never showed up in the shop, so the 320-point case and its cap of 75 were not reproduced.
- **Moneylender (170 points):** the card switches to "Interest pays 20 for every 100 points you keep, up to 50", with Interest +20. This shows the run's own step, and the text matches the engine.
- **Hover, focus and tap:** hover opens the card (mouse only). Focus opens it, and moving focus away closes it. A click pins it, and Escape closes it.
- **Keyboard pin and live update:** with the card pinned by keyboard, buying a recruit dropped points from 120 to 20 and the open card went from Interest +20 to +0 with After this battle +270. The card updates live. I did not buy Recruiting Post itself, so the +50 → +40 example is not checked.
- **390×844 tap:** the card pins as a `dialog` with a "Close" button, and Close dismisses it.
- **Items are not named:** the card text has no item names, even with Tithe and Moneylender owned.
- **Engine match:** a battle at 20 points paid +270 Round income, matching the card's prediction. Round 2 started at 290 points, and the card then showed +270 income, +40 interest, +310 after the battle.
- **Console:** no errors or warnings.

**Not checked:** War Chest and the cap of 75, Recruiting Post and its +50 → +40 change, and the exact 320-point setup. None of these were offered or affordable in this run.

**Other observations (not bugs):** on the 390-wide layout the Points button's accessible name is just "20 points", because the "Points" label is hidden there. The disabled shop Buy buttons are by design: `shop.tsx` disables an offer that would leave points under the cheapest squad price.

**Side effects:** I played a run in the local game: I took Iron Discipline, bought Tithe, Moneylender and a recruit, and fought round 1, which I lost. I made no file edits, commits or comments. The page I used was already open, and I returned it to about:blank. I did not open any new pages.

```json
{
  "claims": [
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hovering the Points stat at 500 points showed 'After this battle: +300', Income +250, Interest +50, and 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "War Chest was never offered in the shop, and I could not reach 320 points. With Tithe alone at 380 points the card showed Income +270, Interest +30, up to 50, which matches the formula. The cap of 75 was not observed." },
    { "claim": "390×844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "With touch emulation at 390×844, tapping the Points button (20 points) opened the card with role=dialog, showing Income +270 and Interest +0. A 'Close' button dismissed it and aria-expanded returned to false." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "not checked", "evidence": "Recruiting Post was never offered and I had too few points to buy it. The same live-update path was checked with a keyboard-pinned card and a recruit purchase: the card went from Interest +20 at 120 points to Interest +0 at 20 points, with After this battle +270." },
    { "claim": "Hovering, focusing or tapping the Points stat opens the hint card", "verdict": "works", "evidence": "Mouse hover opened the card; moving the pointer away closed it after the delay. Programmatic focus on the button (keyboard path) opened it, and Enter pinned it. A tap at 390 wide pinned it. Moving focus to another link closed the unpinned card." },
    { "claim": "Shows the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Default step: 'Interest pays 10 for every 100 points you keep, up to 50.' After buying Moneylender the same card read 'Interest pays 20 for every 100 points you keep, up to 50.' The cap change (War Chest) was not observed." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With Tithe (+20 income) and Moneylender (step 10 to 20) owned, the card's income of +270 and step of 20 included them, while the card text named no items." },
    { "claim": "The card's numbers equal this battle's payout", "verdict": "works", "evidence": "At 20 points the card read After this battle +270 (Income +270, Interest +0). After fighting round 1 (lost), the round-reward screen showed +270 'Round income'. Round 2 then started at 290 points, and the card showed +270 income, +40 interest, +310 after the battle." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
