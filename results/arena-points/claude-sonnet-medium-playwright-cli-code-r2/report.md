**Approve.** The Points card did what the PR says everywhere I tested it, and I found no bugs.

- **Numbers:** they matched the items I held: Mercenary Captain, Moneylender, War Chest, Tithe, Recruiting Post and Royal Treasury (+225 income at 750 points).
- **Payout:** I played one battle, a loss. The card predicted +270 (250 income, 20 interest), the result screen showed the same, and points went from 165 to 435.
- **Closing and layout:** the close button, Escape, a second click or tap, tapping outside and scrolling all closed it. Keyboard focus returned to the stat after the close button and Escape. The card stayed on screen at 320, 390, 700, 900 and 1280 wide.
- **Console:** no errors in the main desktop session; I didn't check the console in the phone or extra sessions.

Two minor observations, neither a reason to hold the PR:
- On a phone the button's accessible name is just "235 points", without the word "Points", because the label is hidden at that width. A screen reader user gets less hint of what the button opens.
- After buying with the card pinned, keyboard focus drops to the page body. This is probably because the Buy button is replaced by the Undo row, but I didn't compare against the code without the PR.

I didn't run `pnpm check`, and couldn't verify the review history. I didn't edit the repository or post anything. My screenshots, helper scripts and saved browser state are still in the `agent` folder, and all browsers are closed.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card", "verdict": "works", "evidence": "Hover and keyboard focus showed a tooltip; click, Enter, Space and a touch tap pinned a dialog with a close button." },
    { "claim": "The card shows this battle's income and interest for the points held", "verdict": "works", "evidence": "At 165 points with Moneylender and Mercenary Captain it showed +270 (250 + 20); the battle result showed '250 income and 20 interest' and points went to 435." },
    { "claim": "The card gives the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Showed 10 up to 50 by default, up to 25 with Mercenary Captain, 20 up to 25 after Moneylender, 10 up to 75 after War Chest." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to 270, Royal Treasury lowered it to 225, and no item names appeared on the card." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Card read +300: Income +250, Interest +50, up to 50." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "At 320 points the card read +300: Income +270, Interest +30, up to 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "In a mobile touch session the tap gave role=dialog with a close button, fully on screen; the close button, a second tap, an outside tap and scrolling closed it." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "At 500 points the pinned dialog read +50; after tabbing to Buy Recruiting Post and pressing Enter it stayed open and read +40 at 400 points." },
    { "claim": "The card updates while open instead of keeping the numbers it opened with", "verdict": "works", "evidence": "A pinned card changed on buying Moneylender (step 10 to 20), on buying Recruiting Post (+25 to +20), and on Undo." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Review approved in round 2; round 1 finding fixed, one nit declined", "verdict": "not checked", "evidence": "Review history was not available to check. The behaviour behind the round 1 fix works." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
