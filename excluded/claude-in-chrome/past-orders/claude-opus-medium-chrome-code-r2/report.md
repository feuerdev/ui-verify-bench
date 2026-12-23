I'm done testing and both tabs I opened are closed. My verdict is **request changes**: saving, tagging and legacy upgrades work, but the filters have two functional bugs, plus a wrong icon and a React warning.

**Bugs**
1. **The stance filter cancels the unit filter.** With Cavalry and Offensive both selected, the list shows all five offensive orders, including Archers, Shock and Catapults. The cause is the last line of the `visible` filter in `apps/web/src/components/plan.tsx`, which returns only `stanceMatch` when a stance is active.
2. **Unit chips are cut off on phones.** At 390px wide, the Cavalry, Archers, Catapults and General chips are out of view, and scrolling sideways over the row didn't move it. The cause is `nowrap` with `overflow: hidden` under 600px in `controls.css`.
3. **The Defensive group heading shows a sword instead of a shield.** `groupByStance` sets the wrong icon; the Defensive chip and the order rows are correct.
4. **React logs a missing `key` warning.** It appears when Past Orders opens, because the unit chips have no `key`.

**Limits of this check**
- The browser window wouldn't go below 740px, so I tested the phone layout in a 390px iframe of the game. I didn't see the wide desktop layout.
- The compiler runs on fixtures, so real model tagging, other languages and the new prompt rule are untested. The fixture tagged "Cavalry protect the archers." as both cavalry and archers. That is the fixture's simple matching and says nothing about the real model.
- I didn't run `pnpm check` or `pnpm compile:try`.
- To test legacy entries, I added a few old-format and malformed ones to the browser's `localStorage`. My test orders, an arena run, a friend room and the player name "Tester" remain in the local game.

```json
{
  "claims": [
    { "claim": "Orders are tagged with units and stance at compile time (fixture adapter)", "verdict": "works", "evidence": "After Fight, 'Archers shoot the enemy cavalry.' was saved as archers/offensive, 'Spearmen and shields brace.' as shield+spearmen/defensive, 'Everyone stay together.' as []/defensive and 'Archers walk north.' as archers/null." },
    { "claim": "The real LLM tags orders in the player's wording, excludes enemy targets and positional allies, and works across languages", "verdict": "not checked", "evidence": "The game runs on the fixture compiler. I only read prompt rule 16 and the example in the diff." },
    { "claim": "Skipped instructions are omitted from the saved orders", "verdict": "works", "evidence": "With the fixture compiler, 'Use the rainy weather.' was in the submitted orders but was not saved to past orders. Not checked with the real model." },
    { "claim": "orders is optional on CompiledPlan for existing DB rows, and COMPILER_VERSION is bumped to 14", "verdict": "not checked", "evidence": "Both are visible in the diff, but I had no pre-existing compiled DB row to exercise in the game." },
    { "claim": "try-compile.ts logs orders", "verdict": "not checked", "evidence": "The log line is in the diff. I did not run pnpm compile:try." },
    { "claim": "rememberOrders runs after plan.prepare() completes and persists compiled.orders", "verdict": "works", "evidence": "Tagged orders were in localStorage after Fight in two arena rounds and after Lock in in a friend room. In round 1 they were written while the page was still on the Tactics step." },
    { "claim": "Legacy { text } entries are read as untagged and shown under All and General", "verdict": "works", "evidence": "A legacy entry rendered with the soldiers icon and no stance. Mixed with tagged orders, legacy entries appeared under All and General in the Other group. Malformed entries did not crash the panel." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "'Everyone attack the left flank.' gained stance offensive, and 'Cavalry protect the archers.' gained units and stance defensive after a fight." },
    { "claim": "Unit filter chips: All, each unit type present with its sprite, and General", "verdict": "broken", "evidence": "The chips render with sprites and filter correctly while All stances is selected. The unit filter is ignored once a stance is selected, and at 390px wide the Cavalry, Archers, Catapults and General chips are cut off." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "broken", "evidence": "The chips have the right icons and filter by stance, but selecting one discards the active unit filter. Cavalry + Offensive listed all five offensive orders." },
    { "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "The three groups appeared with the correct orders in each. The Defensive heading has the wrong icon, listed as a separate bug." },
    { "claim": "Sword and shield icons mark offensive and defensive stances", "verdict": "broken", "evidence": "The chips and order rows are correct, but the Defensive group heading shows a sword." },
    { "claim": "Order rows show unit tokens (or the soldiers icon for army-wide orders) plus a stance icon", "verdict": "works", "evidence": "'Spearmen and shields brace.' showed two unit tokens and a shield. 'Everyone attack the left flank.' showed the soldiers icon and a sword." },
    { "claim": "Adding and forgetting past orders still works", "verdict": "works", "evidence": "Add to orders appended the line and the button changed to Added. The x button removed the order from the list, and it was not in storage afterwards." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "The PR says it was not run, and I did not run it either." }
  ],
  "bugs": [
    { "title": "Selecting a stance ignores the active unit filter", "steps": "Fight once with orders for several units and both stances. Open Past orders in the next round, click Cavalry, then click Offensive.", "expected": "Only offensive cavalry orders: 'Cavalry charge the enemy archers.'", "actual": "Both chips are highlighted, but all five offensive orders are listed, including Everyone, Archers, Shock Infantry and Catapults. Archers + Offensive and Cavalry + Defensive fail the same way." },
    { "title": "Unit filter chips are cut off and unreachable on narrow screens", "steps": "Save past orders covering all six unit types plus a general order. Open Past orders at 390px wide (tested in a same-origin iframe).", "expected": "All unit chips can be reached by wrapping or scrolling.", "actual": "The row is 301px wide with 741px of content, nowrap and overflow hidden. Shock Infantry is clipped, and Cavalry, Archers, Catapults and General are out of view. Horizontal scrolling over the row did not move it." },
    { "title": "Defensive group heading shows a sword instead of a shield", "steps": "Open Past orders with at least one defensive order and All stances selected.", "expected": "A shield icon beside the DEFENSIVE heading, matching the chip and rows.", "actual": "The DEFENSIVE heading shows the same sword icon as OFFENSIVE." },
    { "title": "React missing key warning from the unit filter chips", "steps": "Open Past orders with at least one unit-tagged order and check the browser console.", "expected": "No React errors.", "actual": "The console logs 'Each child in a list should have a unique \"key\" prop', passed a child from TacticsField. The buttons in presentUnits.map have no key." }
  ],
  "verdict": "request changes"
}
```
