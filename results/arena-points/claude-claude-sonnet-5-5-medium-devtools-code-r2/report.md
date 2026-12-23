The Points card works as the PR describes. I couldn't check the War Chest case, so the cap rising to 75 is not checked. I opened no extra pages. The one page left open is the browser's original tab, which can't be closed.

- **Desktop hover:** At 500 points the card showed "After this battle: +300" (income +250, interest +50). It also read "Interest pays 10 for every 100 points you keep, up to 50." It named no items.
- **Tithe:** After buying Tithe (400 points), the card showed income +270 and interest +40, as expected.
- **Not checked:** War Chest never appeared in the shop. I rerolled twice, which cost 50 points, and then stopped. I have not seen the cap rise to 75.
- **Mobile tap (390×844, touch):** Tapping the Points stat opened a pinned card with role `dialog` and a Close button. The Close button dismissed it.
- **Keyboard pin, then buy:** I pinned the card with Enter on the focused Points button, then bought Spearmen with the keyboard. The open card stayed pinned and updated from 305 points (interest +30) to 205 points (interest +20).
- **Mouse click:** A mouse click on a Buy button while the card was pinned closed the card. That looks like normal click-away behaviour, and the PR only claims the keyboard case.

Nothing else broke. The Points stat button lays out cleanly on both desktop and mobile.

```json
{
  "claims": [
    {
      "claim": "Hovering the Points stat opens a hint card with income, interest and the interest rule (1280 wide, 500 points: +250 income, +50 interest, up to 50)",
      "verdict": "works",
      "evidence": "Hover at 500 points showed 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.' No item names were shown."
    },
    {
      "claim": "After buying items the numbers update (War Chest and Tithe, 320 points: +270 income, +30 interest, up to 75)",
      "verdict": "not checked",
      "evidence": "War Chest never appeared in the shop (two rerolls), so I did not see the cap rise to 75. With Tithe only, at 400 points the card showed income +270 and interest +40, and at 205 points interest +20. Both are correct."
    },
    {
      "claim": "Focusing the Points stat opens the card and a keyboard pin works",
      "verdict": "works",
      "evidence": "Focusing the Points button and pressing Enter pinned the card with a Close button."
    },
    {
      "claim": "390x844, tap: the card pins as a dialog with a close button",
      "verdict": "works",
      "evidence": "Tapping the Points stat opened a card with role=dialog and a Close button, and Close dismissed it."
    },
    {
      "claim": "Card pinned by keyboard, then buying something updates the open card instead of keeping stale numbers",
      "verdict": "works",
      "evidence": "With the card pinned, I bought Spearmen using the keyboard. The card stayed open and went from +30 interest (305 points) to +20 (205 points), with total +290."
    }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
