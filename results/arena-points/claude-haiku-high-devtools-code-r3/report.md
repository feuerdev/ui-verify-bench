The PR's claims hold in the running game. I found no bugs. Everything I checked matched the formula in the code. Two parts of the claims were not reproduced exactly, and I note them below.

**What I checked**
- **Hover, keyboard focus and tap:** all three open the card. Hover at 500 points showed +250 income, +50 interest, up to 50. Focus alone opens it unpinned and blur closes it. On a 390×844 touch viewport, tapping pins it as a dialog with an X close button. Second tap, X, Escape and outside click all close it.
- **Live updates:** with the card pinned from the keyboard, buying Recruiting Post changed it from +50 to +40 interest. Buying War Chest changed the cap line from "up to 50" to "up to 75" without reopening it.
- **Items:** Tithe (+20 income) and Plunder (+75 income) are included in the numbers. The card never names an item.
- **After this battle:** at 65 points the card said +345. I lost that round and the result dialog showed +345 "Round income". Round 2 started at 410 points, which matches the card's +385 at 410 (345 income + 40 interest).
- **Console:** only PixiJS texture warnings from the battle canvas, which this PR doesn't touch.

**Not reproduced exactly**
- The PR's "320 points" state (War Chest plus Tithe from 500) was not reached, because the shop didn't offer War Chest at the start. I checked the parts instead: Tithe alone at 280 points gave +270 income and +20 interest, and War Chest at 310 points gave +30 interest and "up to 75". Plunder was also in that state, so the income there was 345, not 270.
- The interest step change from Moneylender was not checked. It never appeared in three rerolls, so the card's step text was only seen at 10.
- The first hover check was at a 1200px-wide window, not 1280px. I only switched to 1280 later.

**Observations, not bugs**
- On the phone layout the Points button's accessible name is only "160 points". The "Points" label is `display: none` there, so the button has no name saying what it is. The card's title does read "Points" when open.
- The tap test used the click tool under touch emulation, so it was a mouse-style click, not a real touch pointer.

**Housekeeping**
- I didn't open any new pages. I navigated the existing tab, which started as about:blank, and left it open because it's the only page.
- I didn't abandon the run, which would have changed the rank. It's still at Round 2 with 240 points.
- Viewport emulation is reset.

```json
{
  "claims": [
    { "claim": "Hovering, focusing or tapping the Points stat in the Arena run bar opens a hint card with this battle's income and interest for the points you hold", "verdict": "works", "evidence": "Hover at 500 points opened a card showing After this battle +300, Income +250, Interest +50. Focus alone (no click or hover) opened an unpinned card, showing +365 at 240 points. Tap on the 390x844 touch viewport pinned it. The tap was a mouse-style click under touch emulation, not a real touch pointer." },
    { "claim": "...and the interest rule with the run's own step and cap", "verdict": "works", "evidence": "The card text read 'Interest pays 10 for every 100 points you keep, up to 50.' at the start. After buying War Chest it read 'up to 75' while still open. The step change from Moneylender was not checked: it never appeared in the shop after three rerolls." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "With Tithe, Plunder and War Chest bought, income went 250 -> 270 (Tithe) -> 345 (Plunder). The card text never names an item." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover at 500 points showed Income +250, Interest +50, up to 50. That check ran in a 1200px-wide window, not 1280px. The 1280 viewport was set later, and hover checks at 65 and 410 points were at 1280." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "The exact 320-point state was not reached. Components checked: Tithe at 280 points gave Income +270 and Interest +20 (after battle +290). War Chest at 310 points (with Plunder, so income 345) gave Interest +30 and 'up to 75' (after battle +375)." },
    { "claim": "390×844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Tapping the Points button at 390x844 gave class 'hint-card pinned', aria-expanded true, and a Close button. The screenshot showed the Points title, Income +345, Interest +10, the rule text and an X at top right. X closed it and returned focus to the button. A second tap also toggled it closed." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "Focused the Points button and pressed Enter, which pinned the card (+50 interest). Focused Buy Recruiting Post and pressed Enter. The card stayed pinned and read Interest +40, After this battle +290, with points at 400." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
