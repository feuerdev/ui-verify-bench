I recommend approving: every claim in the pull request worked in the running game, and I found no bugs. I played a fresh run at 1280×800, 900×800 and 390×844 (touch emulation). I closed the page I opened; the blank tab was already there.

**What I saw**
- **Hover at 1280 wide, 500 points:** the card showed "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50."
- **Items:** my reroll costs left me with different points totals than the pull request's 320, so the numbers below differ from its list.
  - After buying Tithe (380 points): +270 income, +30 interest, up to 50.
  - After also buying War Chest (230 points): +270 income, +20 interest, up to 75.
  - Neither card names the items.
- **Phone, 390×844:** tapping the points pins the card as a dialog with a Close button, and focus moves to that button. Close shuts the card and returns focus to the points.
- **Keyboard:** focus opens the card unpinned. Enter pins it as a dialog. With the card pinned, buying Whetstones by keyboard changed the open card from +50 to +30 interest. Buying Recruiting Post the same way took it from +20 to +10 interest. Escape closes it and returns focus.
- **Against a real battle:** with 35 points, the card said +270 (interest +0). The defeat screen paid "+270 Round income", and round 2 opened at 305 points, with the card showing +270 income and +30 interest.
- **Elsewhere:** the card also works on the tactics step, and at 900 wide, where the "Points" label is hidden. Clicking the points while a unit card is pinned switches to the points card. Resizing the window closes the card. The console had only PixiJS texture warnings from the battle replay, nothing from this change.

**Screen-reader note (not a blocker):** when the points stat has keyboard focus, the screen-reader description it gets is "Points After this battle Interest pays 10 for every 100 points you keep, up to 75." The income, interest and total are missing. The cause is the `aria-label="After this battle"` on the `dl`: it replaces the list's content in the description. The unit cards already behave this way: their stats are described only as "Stats with upgrades". It's the same pattern the reviewer's declined nit was about. For this card the dropped numbers are the main content, so it's worth a follow-up. It doesn't affect sighted users, and once the card is pinned, focus is inside the dialog and everything can be read there.

**Not checked:** `pnpm check` (lint, typecheck, tests), since I only used the running game.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat in the Arena run bar opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "1280x800, round 1, 500 points: hover opened a card 'Points / After this battle: +300 / Income +250 / Interest +50'." },
    { "claim": "Focusing the Points stat opens the hint card", "verdict": "works", "evidence": "Focusing the button opened the card as role=tooltip; at round 2 with 305 points it showed +270 income, +30 interest." },
    { "claim": "Tapping the Points stat opens the hint card", "verdict": "works", "evidence": "390x844 mobile+touch emulation: tapping '130 points' opened the card pinned as a dialog with Close; Close shut it and returned focus to the button." },
    { "claim": "The card shows the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Base run: 'Interest pays 10 for every 100 points you keep, up to 50.'; after War Chest it read 'up to 75'." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income to +270 and War Chest raised the cap to 75; the card text contained no item names." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly these values on a fresh run with 500 points." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Reproduced with both items at 230 points (rerolls cost extra): +270 income, +20 interest, up to 75; at 305 points in round 2: +270 income, +30 interest, up to 75. Matches floor(points/100)*10 capped at 75." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Card role=dialog, 'Close' button focused, closing returned focus to the points button. Screenshot showed the card fitting the viewport." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card updates its interest (round 1 fix: card no longer keeps the numbers it opened with)", "verdict": "works", "evidence": "Pinned with Enter, bought Whetstones by keyboard: open card went +50 -> +30 interest (500 -> 340). Pinned again, bought Recruiting Post by keyboard: +20 -> +10 interest (230 -> 130), dialog stayed open." },
    { "claim": "Card's 'After this battle' total matches what the battle pays", "verdict": "works", "evidence": "At 35 points with Tithe+War Chest the card said +270 (interest 0); the defeat screen showed '+270 Round income' and round 2 started with 305 points." },
    { "claim": "pnpm check: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Only the running game was used; tests and lint were not run." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
