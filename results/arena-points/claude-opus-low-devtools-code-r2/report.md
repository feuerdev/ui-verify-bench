I found no bugs, so I'd approve. Every claim I tested held up in the game. I couldn't test the War Chest case, because War Chest never showed up in my shop.

**What I saw at 1280 wide**
- **500 points, hover:** the card showed income +250, interest +50, "After this battle: +300", and "Interest pays 10 for every 100 points you keep, up to 50." That matches the PR.
- **Items are counted but not named:** after buying Tithe (400 points) the card showed income +270 and interest +40. After also buying Moneylender (260 points) the rule changed to "pays 20 for every 100" with interest +40. Neither item's name appeared on the card.
- **Pinned by keyboard, then a purchase:** I focused the Points button and pressed Enter, and the card pinned with `role="dialog"`. I then bought Archers with the card still open. It updated right away from +40 to +20 interest (165 points). The round 1 fix for numbers that didn't update works. I bought Archers instead of Recruiting Post, which wasn't offered, but it's the same check.

**On a 390×844 phone screen:** tapping the Points stat pinned the card with a close button. It fits on screen and the layout looks fine.

**What I couldn't check**
- The War Chest + Tithe numbers (+270 income, +30 interest, up to 75). The code takes the cap from the run's rules, so it should show War Chest's raised cap, but I didn't see it.
- `pnpm check` and the review rounds. I didn't run the checks or look at the review history.

```json
{
  "claims": [
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover card: After this battle +300, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "War Chest was not offered in my shop. Tithe alone at 400 points gave +270 income, +40 interest, which is correct; Moneylender changed the step to 20, so the run's rules feed the card." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to +270 and Moneylender raised the step to 20; neither item was named on the card." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Tapped the Points stat in mobile emulation; a screenshot shows the pinned card with an X close button, fully on screen." },
    { "claim": "Card pinned by keyboard, then a buy updates the open card's interest (round 1 fix)", "verdict": "works", "evidence": "Focused the Points button and pressed Enter (role=dialog), then bought Archers while it was open: interest went from +40 to +20 at 165 points. Recruiting Post was not offered, so I used Archers." },
    { "claim": "pnpm check passes (182 tests)", "verdict": "not checked", "evidence": "Not run; read-only browser verification." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
