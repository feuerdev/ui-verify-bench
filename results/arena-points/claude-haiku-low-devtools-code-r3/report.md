The pull request's core claims hold in the running game. The War Chest and Tithe scenario and the "up to 75" cap could not be checked because those items never appeared in the shop.

**What I checked**
- **Hover at 1280 wide, 500 points:** the card showed Income +250, Interest +50, "After this battle: +300", and "Interest pays 10 for every 100 points you keep, up to 50." This matches the PR.
- **Points changes are reflected:** at 480 the card showed +250 / +40 / +290. At 380 it showed +250 / +30 / +280. After buying Better Bows at 380 it showed +250 / +20 / +270.
- **Keyboard pin, then buy:** I focused the Points stat, pressed Enter to pin the card, then focused the Better Bows buy button and pressed Enter. The purchase went through and the pinned card updated live from +30 to +20 interest.
- **Mouse click on Buy:** clicking a Buy button with the mouse while the card was pinned closed the card. The PR does not claim otherwise, so I am noting it only.
- **Phone, 390×844, tap:** the card pinned as a dialog with a close button. It showed +270 at 220 points, which is correct. The close button dismissed it and `aria-expanded` returned to false.
- **Console:** no errors or warnings were logged.

**Not checked**
- **War Chest and Tithe, 320 points, +270 / +30 / up to 75:** I rerolled once and the shop showed no War Chest or Tithe. I did not reroll further because each reroll costs points and the shop is random. The income and cap numbers from War Chest and Tithe are therefore unverified in the UI. The formula in `packages/engine/src/arena/run.ts` is consistent with the claim, but I did not run it.

**Observations (not bugs under the PR's claims)**
- On the phone layout the Points button's accessible name is just "220 points", with no "Points" label. The stat label is hidden at that width, so screen-reader users may not know what the number is.
- The card's `dl` has a `div` holding only the "After this battle" title, with no `dt`/`dd`. The reviewer already accepted this.

**Browser state:** I used one existing tab and navigated it to about:blank at the end. I did not open any extra pages, and I did not close the last tab because the tool does not allow it. I also restored desktop emulation. I did not edit files, commit, or comment anywhere.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat in the Arena run bar opens a hint card with this battle's income and interest (1280 wide, 500 points: +250 income, +50 interest, up to 50)", "verdict": "works", "evidence": "At 500 points the card showed Income +250, Interest +50, 'After this battle: +300', and 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "The shop never offered War Chest or Tithe (one reroll showed Barding, Shield Wall, Mercenary Contracts, Fletchers, Recruiting Post, Better Bows, Veteran Sergeant, Spare Stones, Swift Horses). The card's income/interest updated correctly at 480, 380 and 250 points, but the cap of 75 was not observed." },
    { "claim": "The card reflects the points held: at 480 +250/+40, at 380 +250/+30, at 250 +250/+20", "verdict": "works", "evidence": "Hover at 480 showed +250 / +40 / +290. After buying Recruiting Post the pinned card showed +250 / +30 / +280 at 380. After buying Better Bows the pinned card showed +250 / +20 / +270 at 250." },
    { "claim": "390×844 tap pins the card as a dialog with a close button", "verdict": "works", "evidence": "Tapping the Points button at 390×844 (touch) showed a 'Points' dialog with a Close button, aria-expanded true, +270 / +250 / +20 at 220 points. Tapping Close removed the card (no #hint-card, aria-expanded false)." },
    { "claim": "Card pinned by keyboard, then buying Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Focusing .run-points-hint and pressing Enter pinned the card. Pressing Enter on the focused Better Bows buy button bought it and the pinned card updated live from +30 to +20 interest (+270 total). The exact Recruiting Post step from 500 points was not replayed; I used the same flow at 380 points with Better Bows, and the Recruiting Post purchase earlier was done by mouse, which closed the card." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "The card lists only Income, Interest and the rule text; no item names appear in it." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
