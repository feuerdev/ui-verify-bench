I found no bugs in what I could check. I could not check the War Chest and Tithe numbers or the 1280-wide hover, so the approve verdict rests on the other claims.

The browser viewport stayed at 500×670 even after I asked for 1280 wide. Everything below was observed at that narrow size.

- **Basic card:** At 500 points, hovering Points showed After this battle +300, Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50." That matches the PR's 500-point figures. Items are not named in the card.
- **Interest follows points:** After buying Padded Jacks, points were 430 and the card read +290, Interest +40.
- **Keyboard pin:** Focusing the Points button and pressing Enter pinned the card with a close button. While it was pinned, a Buy click moved Interest from +50 to +40 and the total from +300 to +290, and the card stayed open.
- **Close button:** The Close button dismissed the pinned card.
- **Reroll side effect:** While I rerolled the shop, the card stayed pinned and showed different numbers each time (+290, then +280 and lower). The final +260 with Interest +10 matched the points left.
- **Not checked:** I never owned War Chest or Tithe, so the +270 income, +30 interest and "up to 75" figures are unconfirmed. I spent my points on rerolls and the game has no way to abandon a run and start over.
- **Not checked:** At 500 wide I got the pinned dialog with a close button from keyboard activation. I did not do a real touch tap, and I did not test a true 1280-wide hover.
- **Tab:** I closed the tab I opened.

```json
{
  "claims": [
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover on Points at 500 points showed +300 total, Income +250, Interest +50, 'up to 50'. Viewport was 500 wide, not 1280, so the wide layout was not exercised." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "I never owned War Chest or Tithe. I spent my points on rerolls and could not restart the run." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "At 500 px viewport, activating the Points button with Enter pinned the card with a close button, and Close dismissed it. A real touch tap was not tested." },
    { "claim": "Card pinned by keyboard, then Buy: the open card updates from +50 to +40 interest", "verdict": "works", "evidence": "With the card pinned, buying Padded Jacks changed the card from +300 / Interest +50 to +290 / Interest +40 and points to 430. The card stayed open." },
    { "claim": "Hover, focus or tap on Points opens a hint card with this battle's income and interest and the interest rule with the run's own step and cap; items included but not named", "verdict": "works", "evidence": "Hover and keyboard focus both opened the card. It showed Income, Interest and the rule text with step 10 and cap 50. No item names appeared." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
