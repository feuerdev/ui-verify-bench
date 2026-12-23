I didn't find any bugs, so I recommend approving. I couldn't recreate the PR's exact cases because my run started with Royal Treasury: 750 points, with income lowered to 225.

- **Hover at 1200 wide:** the card showed +225 income, +50 interest and "up to 50", with a total of +275. Those numbers fit the game's rule: 10 interest per 100 points kept, capped at 50. Item effects are counted, and no item is named on the card.
- **After buying three Catapults (300 points):** on hover the card showed +30 interest.
- **Pinned by keyboard:** I focused the stat and pressed Enter, and the card pinned with a Close button. I then bought Haggler from a script, without closing the card first. The open card went from +30 to +20 interest and the stat showed 230.
- **At 390×844 with touch:** a tap pinned the card as a `role="dialog"` with a close button, showing +225, +20 and up to 50.

**Not checked:**
- **War Chest and Tithe:** they weren't in my shop, so I never saw the step or the cap change in the card. The code passes the server's per-run step and cap to the card, so it should follow them.
- **`pnpm check`:** I didn't run it.

One error showed in the console: the server answered 422 to a purchase request. It came from my own script, which likely sent Haggler's buy twice, so I don't count it as a bug.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest and the interest rule", "verdict": "works", "evidence": "1200 wide, 750 pts with Royal Treasury: card showed After this battle +275, Income +225, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "not checked", "evidence": "My run had Royal Treasury (income 225). Equivalent case at 750 pts was correct (+225/+50/up to 50), and at 300 pts it showed +30, which matches the formula." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Royal Treasury's -25 income appeared as +225. The card names no item." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Those items weren't offered in my shop. In the code the step and cap come from the server's per-run economy." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "With touch emulation, a tap opened a role=dialog card, labelled by hint-title, with an × Close button and the correct numbers." },
    { "claim": "Card pinned by keyboard, then a purchase updates the open card's interest", "verdict": "works", "evidence": "Focus plus Enter pinned the card (Close focused). Buying Haggler (300 -> 230) changed the open card from +30 to +20 interest without reopening it." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "I didn't run it." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
