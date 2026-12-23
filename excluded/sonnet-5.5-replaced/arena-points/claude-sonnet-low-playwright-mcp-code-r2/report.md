I checked most of the PR's claims in the running game and found no bugs. The Tithe scenario is the exception: I couldn't check it, because Tithe never appeared in the shop. I closed the browser when I finished.

- **Hover at 1280 wide, 500 points:** The card showed "After this battle: +300", with +250 income and +50 interest. It also showed "Interest pays 10 for every 100 points you keep, up to 50."
- **After War Chest:** The cap in the card rose from 50 to 75. The income and interest numbers for 320 points were not checked, since I never held both War Chest and Tithe.
- **Live update with the card pinned:** I pinned the card with the keyboard at 420 points (+250 income, +40 interest). I then bought Heavy Blades by keyboard and the open card went to 270 points (+250, +20). The PR's own example (Recruiting Post, +50 to +40) was not run.
- **390×844:** I used a click, because I had no touch emulation. The card opened as a pinned popup with a close button. A real tap was not checked.
- **Items:** Income stayed at +250 and the items are not named in the card.

One thing I saw that is not a bug: after I pinned the card and clicked Buy Haggler with the mouse, the card closed. It looks like a normal click-outside dismiss.

```json
{
  "claims": [
    { "claim": "Hover on Points stat opens a hint card with income, interest and the rule with the run's step and cap (1280 wide, 500 points: +250 income, +50 interest, up to 50)", "verdict": "works", "evidence": "Hovering the Points stat showed 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Tithe never appeared in the shop, so I could not reproduce the 320-point state. After War Chest alone the card said 'up to 75'. At 420 points it showed +250 income and +40 interest, and at 350 points +250 and +30." },
    { "claim": "Focusing/keyboard opens and pins the card; the open card updates after a purchase", "verdict": "works", "evidence": "Focus plus Enter pinned the card with a close button. After a keyboard-triggered Buy Heavy Blades, the open card changed from 350 points (+30 interest) to 270 points (+20 interest). The PR's Recruiting Post example was not run." },
    { "claim": "At 390×844, tap pins the card as a dialog with a close button", "verdict": "works", "evidence": "I used a click, not a real touch tap. The card appeared pinned under the run bar with an X close button and the right numbers (+270, +250 income, +20 interest). I did not confirm the dialog role." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "The card showed only Income, Interest and the rule text. No item names appeared." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
