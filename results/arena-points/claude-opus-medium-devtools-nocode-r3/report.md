The Points card works as the PR describes, but I'm requesting changes for one accessibility bug: a screen reader user who focuses the Points button doesn't hear any of the numbers.

**What I checked (two runs, one at desktop size and one at 390×844 with touch):**
- **Hover at 1280 wide with 500 points:** the card shows "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50."
- **Items count but aren't named:**
  - Tithe raised income to +270.
  - Plunder raised it to +325.
  - Mercenary Captain dropped the cap to 25.
  - War Chest raised that 25 cap to 50, and the card updated while open (+25 to +30 interest, "up to 25" to "up to 50").
  - No item names appear on the card.
- **The prediction matches the real payout:** before a battle the card said +280 (270 + 10). The result screen then showed "+280 points, 270 income and 10 interest".
- **On a phone-sized screen:** tapping pins the card as a dialog with a close (×) button that works. Focus moves to the close button.
- **Keyboard:** Enter pins the card and Escape closes it, returning focus to the Points button.
- **The pinned card keeps up with changes:** buying Archers, a reroll and Undo all updated the open card straight away, so the round 1 fix holds.

**Not checked exactly:**
- **The War Chest + Tithe scenario at 320 points:** War Chest didn't show up in my first run's shop. I tested it in a run that also had Mercenary Captain instead, so I saw 25 → 50 rather than the PR's 50 → 75.
- **Recruiting Post:** this item doesn't change points income. In my run the interest was already capped at 25, so buying it couldn't show the PR's +50 → +40. Changes to the pinned card were checked with other purchases instead.

**The bug:** the card is linked to the button as its description, but the totals list has its own label ("After this battle"). That label replaces the list's contents, so a screen reader announces "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." The +300, the +250 income and the +50 interest are all missing. The unit cards (e.g. Shield Infantry) already have the same problem with their "Base stats" list, so the PR copied it. It matters more here because the numbers are the whole point of this card.

**Unrelated to this PR:**
- **Tabbing out of the pinned card:** from the close button, focus goes to the page body and then back to the top of the page. The card sits at the end of the page, outside the normal tab order.
- **Bottom navigation on the phone layout:** a tap aimed at a shop Buy button near the bottom of the screen opened the Friends page. The bottom navigation bar seems to cover the shop items.

```json
{
  "claims": [
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "At 1280x900, 500 points, hovering Points showed 'After this battle: +300', Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Exact scenario not reproduced: War Chest did not show up in my first run. Equivalent behaviour seen: Tithe alone gave +270 income at 400 points (+40 interest). In a second run with Mercenary Captain (cap 25) plus Tithe, buying War Chest moved the open card from 'up to 25'/+25 to 'up to 50'/+30 at 335 points." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe (+20), Plunder (+75), Mercenary Captain (cap -25) and War Chest (cap +25) all showed up in the numbers. No item names on the card." },
    { "claim": "Card shows this battle's income and interest (numbers are correct)", "verdict": "works", "evidence": "Card predicted +280 (270 income, 10 interest) at 135 points. The battle result showed '+280 points, 270 income and 10 interest', and round 2 started at 415 (135+280)." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "With 390x844 mobile/touch emulation, tapping the points stat opened role=dialog 'hint-card pinned' with a focused Close (x) button. Close dismissed it." },
    { "claim": "Hovering, focusing or tapping opens the card", "verdict": "works", "evidence": "Hover shows a tooltip. Keyboard focus + Enter pins it (aria-expanded=true). Escape closes it and returns focus to the button. Tap pins it on mobile." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "not checked", "evidence": "Recruiting Post doesn't change points income, and my run's interest was capped at 25, so buying it (410->310) left the card at +25. Not the PR's +50->+40 case. The pinned card's live updating was checked with other purchases: keyboard-pinned then buying Archers changed it from +10 to +0 interest (140->45 points). Undo while pinned changed +325/+25 back to +250/+25. A reroll also updated it." },
    { "claim": "Round 1 fix: card no longer keeps the numbers it opened with", "verdict": "works", "evidence": "The pinned card updated straight away after buys, Undo and a War Chest purchase, with no reopening." }
  ],
  "bugs": [
    { "title": "Points button's screen reader description omits all numbers", "steps": "Start an Arena run, focus or hover the Points stat, inspect the button's accessible description (aria-describedby=hint-card)", "expected": "Description includes the total (+300), Income +250 and Interest +50", "actual": "Description is 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' The dl's aria-label 'After this battle' replaces its contents, so screen reader users don't hear any income or interest figures. UnitCard's 'Base stats' dl has the same problem." }
  ],
  "verdict": "request changes"
}
```
