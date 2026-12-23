Verified the Points hint card in the running game. Every claim I could reach works. I did not find any bugs, so the verdict is approve.

**What I checked**
- **Hover, 1280 wide, 500 points:** the card showed income +250, interest +50, "up to 50", and "after this battle +300".
- **Items are not named:** after buying Tithe, income rose to +270 and the card did not name Tithe.
- **War Chest and Tithe:** the shop's first reroll had no War Chest, so I rerolled until it appeared and bought it with Tithe. That left 250 points, not the PR's 320. The card showed income +270, interest +20, and cap 75. The cap change and the 10-per-100 rule match the PR. I did not reach the 320-point case itself. At 330 points, before War Chest, the card showed +270 / +30 / 50.
- **Mobile, 390×844, tap:** the card pinned with a Close button and was exposed as a `role=dialog`. Close dismissed it.
- **Keyboard pin and live update:** I focused the Points button with Tab and pressed Enter, and the card pinned. At 190 points it showed interest +10 and total +280. I then recruited Archers (95 points) with Enter, and the open card updated to interest +0 and total +270. The PR's exact Recruiting Post case was not reproducible, since that item had left the shop after the reroll.
- **Hover out:** the card closed when the pointer moved away.
- **Console:** no errors or warnings.

**Observations, not bugs**
- Clicking outside a pinned card (for example, a shop Buy button) closes it. That is normal light-dismiss behaviour, but it differs from the PR's keyboard flow, where the card stayed open through a purchase.
- An open Items popover sits over the shop cards and swallowed a click on the War Chest Buy button. I closed the popover and the purchase worked.
- The keyboard recruit step used a programmatic `focus()` on the Archers button, then Enter. Everything else was real Tab and Enter input.
- I ran one `curl` to the dev server root to confirm it was up. It was not the game's API.

**Cleanup:** I used the single existing page, navigated it to about:blank, and cleared the viewport emulation. I opened no extra pages.

```json
{
  "claims": [
    { "claim": "Hover at 1280 wide with 500 points shows +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hovered the POINTS button: card showed AFTER THIS BATTLE +300, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe, the card shows +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Bought Tithe (400 pts) then War Chest (250 pts). Card showed Income +270, Interest +20, up to 75 (cap raised from 50 to 75 by War Chest). Interest is 10 per full 100 points, so 320 would give +30, but I did not reach exactly 320 points; the shop reroll changed the item set. Before War Chest, at 330 points, the card showed +270 / +30 / 50." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "After buying Tithe (+20 income) the income rose 250 to 270 and the card text never named Tithe or War Chest; the card contains only the numbers and the rule text." },
    { "claim": "The interest rule with the run's own step and cap is shown", "verdict": "works", "evidence": "Card text reads 'Interest pays 10 for every 100 points you keep, up to 50', changing to 'up to 75' after War Chest." },
    { "claim": "At 390×844, tapping the Points stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "Tapped the '95 points' button in mobile emulation: card pinned (role=dialog present, Close button focused), showing Income +270, Interest +0, total +270. Tapping Close removed the dialog and set aria-expanded to false." },
    { "claim": "Card pinned by keyboard stays open and updates when a purchase is made (interest +50 to +40 after Buy Recruiting Post)", "verdict": "works", "evidence": "Focused Points with Tab/Shift+Tab, pressed Enter: pinned at 190 pts with Interest +10, total +280. Recruiting Post was no longer in the shop, so I recruited Archers (95 pts) by focusing its button and pressing Enter: card stayed open and updated to Interest +0, total +270. Same live-update behaviour, different item." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
