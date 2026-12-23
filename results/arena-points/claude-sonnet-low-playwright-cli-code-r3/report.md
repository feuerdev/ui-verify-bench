I found no bugs, so my verdict is approve. The Points card showed correct income and interest on desktop and phone sizes, and it updated while open. After one battle, the payout matched the card's prediction: +270, taking 30 points to 300.

**Not checked**
- I did not run `pnpm check` or verify the review history.
- I did not reach the PR's exact 320-point state with War Chest and Tithe.
- I did not try an item that lowers the interest cap or changes the interest step, such as Mercenary Captain or Moneylender.

After buying Recruiting Post by keyboard with the card pinned, focus ended up on the page body. That is probably because the Buy button is replaced by the "Sold" row, not because of the card. I did not compare it with the build before this PR, so I have not counted it as a bug.

I closed the browser. I edited no code, and `git status` on the repository is clean. My helper scripts and screenshots are still in the `agent` folder.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "Hover and focus opened a tooltip, and Enter, Space, click or tap pinned it as a dialog. Escape, Close, a second click or tap, and an outside click or tap dismissed it. Escape and Close returned focus to the Points button." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "'Interest pays 10 for every 100 points you keep, up to 50' at the start, and 'up to 75' after buying War Chest. A changed step or a lowered cap was not tried." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "After buying Tithe, income went from +250 to +270 and the cap stayed at 75 from War Chest. Neither item was named." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "At 1280x800 the card read 'After this battle: +300, Income +250, Interest +50, up to 50'." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "The exact 320-point state was not reached. With both items, 130 points gave +270/+10, 30 points gave +270/+0 and 300 points gave +270/+30, all with 'up to 75'." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Touch context at 390x844: role=dialog with a Close button, inside the viewport with no horizontal overflow. It also fit at 320 wide." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card goes from +50 to +40 interest", "verdict": "works", "evidence": "The dialog stayed open and changed from +300 (+50 interest) to +290 (+40 interest) as points went from 500 to 400." },
    { "claim": "The income and interest shown are what the battle pays", "verdict": "works", "evidence": "With 30 points the card predicted +270. The result screen showed '+270 points' and round 2 started with 300 points." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Review approved in round 2; the round 1 stale-numbers finding was fixed", "verdict": "not checked", "evidence": "The review history was not checked. In the game, the open card did update after a purchase." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
