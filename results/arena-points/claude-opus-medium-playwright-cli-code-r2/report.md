I recommend approving: every claim I could test works, and I found no bugs. I couldn't test the War Chest + Tithe case, because neither item came up in the shop. Plunder (+75 income) and Moneylender (interest step 10 → 20) came up instead, and both fed into the card correctly.

**What I saw:**
- **Hover at 1280 wide, 500 points:** the card shows "After this battle: +300", Income +250, Interest +50, and "Interest pays 10 for every 100 points you keep, up to 50." No item names appear in it.
- **Items count in the numbers:** after buying Plunder (380 points) the card read +325 income and +30 interest. After a recruit (260 points) it read +20 interest. The round 1 result screen then paid exactly what the card had shown: "+345, 325 income and 20 interest".
- **Round 2 (605 points):** interest is capped at +50.
- **Keyboard pin with live updates:** I focused the stat and pressed Enter. The card became a pinned dialog and the stat's `aria-expanded` attribute changed to true. While it stayed open I bought Plunder, Moneylender, Cavalry and Shield Infantry by keyboard. Each purchase updated it straight away: +50→+30 interest, step 10→20, +50→+40. Escape closes it and puts focus back on the stat.
- **390×844:** clicking the stat pins the card as a dialog with a Close button, and Close works. I used a mouse click, so I did not test real touch input.
- **Nothing else broke that I could see:** the unit Inspect card still opens, and moving from it to Points switches the card. The card also works on the Tactics step. There were no console errors.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest and the interest rule with the run's step and cap", "verdict": "works", "evidence": "At 1280x800, hovering the stat opened a tooltip card: 'After this battle: +300 / Income +250 / Interest +50 / Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Exactly these values on a fresh run at 500 points." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With Plunder: income +325. With Moneylender: 'Interest pays 20 for every 100'. No item names in the card text." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "War Chest and Tithe never came up in the shop. Plunder and Moneylender were checked instead and showed correctly (income 325, step 20)." },
    { "claim": "Focusing opens the card; card pinned by keyboard updates live after a purchase (+50 to +40 interest)", "verdict": "works", "evidence": "Focusing showed the card. Enter pinned it (role=dialog, aria-expanded=true). Keyboard purchases while pinned changed it +50→+30 (Plunder), step 10→20 (Moneylender), +50→+40 (Shield Infantry, 335→225 points). Escape closed it and kept focus on the stat." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Clicking the stat at 390x844 opened a pinned role=dialog card with a Close button; Close removed it and returned focus. Mouse click used, not real touch." },
    { "claim": "Round 1 review fix: card no longer keeps the numbers it opened with", "verdict": "works", "evidence": "The pinned card updated with every purchase (see above)." },
    { "claim": "Card numbers match what the battle actually pays", "verdict": "works", "evidence": "Card showed +345 (325+20) before round 1. The result screen showed '+345 points, 325 income and 20 interest'. Round 2 at 605 points showed interest capped at +50." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
