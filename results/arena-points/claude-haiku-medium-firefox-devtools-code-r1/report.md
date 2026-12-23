## Verification of the Arena points hint card (PR #181)

I checked the card in the running game at `http://localhost:5173`. I didn't edit files, commit, or call the API directly. I also didn't open any tab besides the one already in the browser. Two things I did change in the game: I abandoned my first test run, and the current run is still in progress with War Chest and Tithe bought. I found no bugs. Some of the PR's exact numbers could not be reproduced because the shop offers differ between runs.

**What I did**
- Read the diff (`git show HEAD`) and checked the economy fields the card uses against the engine (`packages/engine/src/arena/run.ts`, `items.ts`).
- Ran a 1280-wide run starting at 500 points (Siege Engineers, which has no economy effect). Hover showed the card with Income +250, Interest +50, "up to 50", and "After this battle: +300".
- The Tithe shop offer and War Chest only appeared after rerolls, and this run's shop differed from the PR's. Tithe bought at 380 points showed Income +270, Interest +30, and "+300". War Chest bought at 370 points (no Tithe) showed Income +250, Interest +30, and "up to 75". The combined 320-point state was not reproduced.
- Keyboard: Enter on the Points button pinned the card, and the card's numbers then updated live with purchases (370 → 270 points: Interest +30 → +20, "After this battle" +280 → +270).
- Tap at 390×844: the card pinned as a `dialog` (`hint-card pinned`) with a close button.
- Focus alone (`focus()` on the button) also opened the card.
- Console: no error-level messages.

**Limits**
- The engine blocks item purchases that would leave less than the cheapest squad price (95) unless a squad is recruited, so the test order mattered.
- The PR's keyboard test used the 500-point setup (50 → 40 interest). I ran the same test at 370 → 270 points instead (30 → 20).
- Moneylender (a different interest step) was not checked, so the "run's own step" part is only checked at the default step.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat at 1280 wide with 500 points shows +250 income, +50 interest, and a cap of 50", "verdict": "works", "evidence": "Hover card at 500 points (start: Siege Engineers, no economy effect) showed 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points) the card shows +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "The exact combination was not reproduced; the shop offers differed. Components checked separately: Tithe at 380 points gave Income +270, Interest +30, after-battle +300 (cap 50). War Chest at 370 points (no Tithe) gave Income +250, Interest +30, cap 'up to 75'. The formula is consistent with +270/+30/75 but that exact state was not seen." },
    { "claim": "At 390×844, tapping the Points stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "Tap pinned a div with role=dialog and class 'hint-card pinned' containing a close button (.hint-close). It showed Income +250, Interest +20, 'After this battle: +270', 'up to 75' at 230 points. Clicking close removed it." },
    { "claim": "A card pinned by keyboard updates live when Recruiting Post is bought (interest drops, e.g. +50 to +40 at the PR's setup)", "verdict": "works", "evidence": "Enter on the focused Points button pinned the card at 370 points (Interest +30, after +280, up to 75). Buying Recruiting Post (100) updated the open card to Interest +20, 'After this battle: +270', still 'up to 75'. The PR's exact 500-point numbers were not reproduced; the live-update behavior was." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With Tithe owned (+20 income) the card showed Income +270 and never named the item. With War Chest owned the card showed the cap as 75 without naming War Chest." },
    { "claim": "The interest rule shown uses the run's own step and cap", "verdict": "works", "evidence": "Cap: with War Chest the card text changed from 'up to 50' to 'up to 75', matching the cap. Step: the card showed 'Interest pays 10 for every 100 points' at default. A modified step (Moneylender) was not checked." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
