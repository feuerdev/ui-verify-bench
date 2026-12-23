The PR works as described, and I found no bugs. One claim, the Tithe part of the second case, I couldn't check.

**What I checked in the game**
- **1280 wide, 500 points, hover:** the card showed "After this battle: +300", Income +250, Interest +50 and "Interest pays 10 for every 100 points you keep, up to 50." No item is named.
- **The card's forecast matches what the battle pays:** at 195 points the card said +260 (250 income, 10 interest). I lost round 1, and the result screen gave "+260 points, 250 income and 10 interest". The total went from 195 to 455.
- **War Chest raises the cap:** after buying it, the card read "up to 75" at 375 points (+250 income, +30 interest).
- **Tithe (income 270 at 320 points):** not checked. Tithe was offered once, but I couldn't buy it then. Later rerolls didn't bring it back and kept getting more expensive, so I stopped. The server code adds item income to the number the card shows, so +270 should be right, but I didn't see it.
- **390×844, tap:** the card opens as a dialog with a × Close button and the right numbers (+280 total, +250, +30, up to 75). Close removes it and puts focus back on the Points button.
- **The card updates while it's open:** I pinned it with the keyboard (Enter) and bought by keyboard. Interest went from +50 to +40 after Recruiting Post, then to +30 after Fletchers.
- **Other steps:** the card also works on the Tactics step. The only console warnings came from the router (for a URL I mistyped) and from the battle graphics, so nothing related to this PR.

**Notes that don't block the PR**
- A screen reader announces the Points button's hint as "After this battle" without the income, interest or total. The new list carries its own label, and that label replaces the numbers in the announcement. The unit hint card uses the same pattern, so the problem already existed there, but on this card the numbers are the whole point. The open dialog itself still contains the numbers.
- I couldn't reproduce the PR's exact sequence ("Buy Recruiting Post" pressed while the card stays pinned) without moving focus with a script. Clicking a buy button with the mouse closes the card, which is how click-outside normally works. I pressed the buy button with Enter after focusing it by script, and the card stayed pinned.
- Smaller things:
  - On mobile the card shows two divider lines in a row under its title.
  - At 1280 wide the hover card covers the Wins and Lives stats.
  - I clicked Lock on Tithe and then rerolled, and Tithe was gone. A unit hint card was open at the time, so my click may only have closed it. I didn't look into this, and it isn't part of this PR.

I reset the browser emulation and closed the page I opened.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest and the interest rule with the run's step and cap", "verdict": "works", "evidence": "At 1280 wide, hovering Points at 500 showed 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Focusing the button opened the card; Enter pinned it as a dialog and moved focus to its Close button. The screen-reader description leaves out the numbers (see report)." },
    { "claim": "Tapping the Points stat opens the card", "verdict": "works", "evidence": "At 390x844 (mobile, touch), tapping showed the card as role=dialog with a Close button, +280 / +250 / +30 / up to 75; Close dismissed it and returned focus to the Points button." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "After War Chest the card said 'up to 75' (base 50 + 25) and named no item." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly these values seen at 1280 wide." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "War Chest alone, at 375 points: +250 income, +30 interest, up to 75. I couldn't buy Tithe because the shop didn't offer it again, so I never saw +270 income." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Seen at 390x844 in a screenshot and a snapshot; role=dialog, labelled by its title, Close button works." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Pinned with Enter at 500 points. After buying Recruiting Post (400 points) the pinned card showed +40 / +290. After buying Fletchers by keyboard (340) it updated to +30 / +280 without reopening." },
    { "claim": "Card numbers match the actual round payout (fixed stale-card issue)", "verdict": "works", "evidence": "The card forecast +260 (250 + 10) at 195 points; after the battle the result screen said '+260 points, 250 income and 10 interest' and the total became 455." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
