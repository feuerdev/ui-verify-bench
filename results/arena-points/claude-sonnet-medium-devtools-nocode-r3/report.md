I've finished testing and closed the page I opened. I recommend **approve**. The numbers on the card were correct in every state I tried, and I found one minor accessibility bug.

**What I checked**
- **Payouts:** three real battles paid what the card forecast: 270 + 0, 270 + 20 and 270 + 50.
- **Items:** Tithe raised income to 270. War Chest raised the cap to 75. Moneylender changed the rule to "20 for every 100". No item is named on the card.
- **Cap:** at 845 points the card showed +75, not +80.
- **Interaction:** hover, keyboard focus, Enter to pin, the close button, Escape, and a tap at 390×844 all behaved.

**The bug**
When the Points button has focus, its accessible description is "Points After this battle Interest pays 10 for every 100 points you keep, up to 50." The total, income and interest figures are missing, so a screen reader would likely skip them. The unit card's stat list is built the same way, so this looks like an existing pattern. I didn't test with a real screen reader.

**Differences from the PR's description**
- A mouse click on Buy closes a pinned card. The card only updates while open if you buy with the keyboard.
- I couldn't set up the PR's exact 320-point state. I got the same rules and arithmetic at other point totals.

I couldn't check `pnpm check`, the review history or the text of issue #181.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest", "verdict": "works", "evidence": "Hover at 500 points showed 'After this battle: +300', Income +250, Interest +50 and the interest rule." },
    { "claim": "Focusing the Points stat opens the card", "verdict": "works", "evidence": "Tab onto the stat opened the same card and Enter pinned it as a dialog with a close button. The accessible description omits the numbers (see bugs)." },
    { "claim": "Tapping the Points stat opens the card (390×844: pins as a dialog with a close button)", "verdict": "works", "evidence": "In 390×844 touch emulation, activating the stat opened a pinned dialog with a close button. The close button dismissed it and returned focus to the stat. No horizontal overflow." },
    { "claim": "The card states the interest rule with the run's own step and cap", "verdict": "works", "evidence": "Default was 10 per 100 up to 50. After War Chest, up to 75. After Moneylender, 20 per 100 up to 75." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe raised income from 250 to 270, War Chest raised the cap and Moneylender raised the step. The card named none of them." },
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Observed exactly these values." },
    { "claim": "After War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "The exact 320 state was not reproduced. With both items at 235 points the card showed +270, +20, up to 75. At 335 points with Tithe only it showed +270, +30, up to 50." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: the open card went from +50 to +40 interest", "verdict": "works", "evidence": "With Buy activated by keyboard the card stayed open and went from +300/+50 to +290/+40. A mouse click on Buy closed the pinned card instead." },
    { "claim": "The card does not keep the numbers it opened with (round 1 review fix)", "verdict": "works", "evidence": "The open pinned card updated after the purchase." },
    { "claim": "The forecast matches what the battle pays (implied by 'this battle's income and interest')", "verdict": "works", "evidence": "Battles paid +270 at 65 points, 270 + 20 at 235 and 270 + 50 at 525, matching the card or the rule it states." },
    { "claim": "pnpm check passes: lint, typecheck, 182 tests passed, 1 skipped", "verdict": "not checked", "evidence": "Only the running game was verified." },
    { "claim": "Review approved in round 2; title div inside the dl follows UnitCard's pattern", "verdict": "not checked", "evidence": "The review history was not checked. In the DOM, both the Points card and the Archers unit card have a title div inside a labelled dl." },
    { "claim": "Closes #181", "verdict": "not checked", "evidence": "The issue was not opened." }
  ],
  "bugs": [
    { "title": "Minor: accessible description of the Points stat omits the total, income and interest", "steps": "Start an Arena run, take a first item, Tab to the Points stat and inspect the button's accessible description in the accessibility tree.", "expected": "The description includes the amount after this battle, the income and the interest, as the visible card does.", "actual": "It reads 'Points After this battle Interest pays 10 for every 100 points you keep, up to 50.' The stats list appears to be reduced to its label, 'After this battle'. The figures are in the card's DOM and can be reached after pinning." }
  ],
  "verdict": "approve"
}
```
