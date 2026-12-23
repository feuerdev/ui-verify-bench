I've finished testing and closed the browser. **My verdict is to request changes.** Compiling, tagging, saving and upgrading old orders all work, but the Past Orders menu has four bugs.

**Bugs**
1. **Choosing a stance ignores the unit filter.** With Spearmen and Offensive both selected, the list shows cavalry, archer and army-wide orders. The cause is in the `visible` filter in `apps/web/src/components/plan.tsx`, which returns only `stanceMatch` when a stance is active.
2. **Unit chips are cut off on phones.** At 390 px with all six unit types saved, the chip row is 741 px wide in a 316 px box. It has `overflow: hidden`, so Cavalry, Archers, Catapults and General are out of view, and a sideways mouse wheel did not move the row.
3. **The Defensive group heading shows a sword.** The Defensive chip and order rows correctly show a shield. `groupByStance` uses `icon: "sword"` for both groups.
4. **React logs a missing "key" error from `TacticsField`.** The unit chips are rendered in a `.map` without a `key`.

**Also worked**
- Forgetting and re-adding orders.
- Fighting again with unchanged orders, which kept the tags.
- Saving from a Friends room.
- A failed compile saved nothing.

**Not checked**
- **Real model tagging:** the game runs on fixtures, so I could not test the new prompt rule, other languages or varied phrasings.
- **`pnpm check` and `pnpm compile:try`:** I did not run either. The checkout has no `node_modules`, and installing them would have changed the folder.
- **Older database rows without `orders`:** I had none to test.

```json
{
  "claims": [
    { "claim": "Compiled plans carry orders with text, units and stance", "verdict": "works", "evidence": "After fights, the orders saved in localStorage had units and stance, e.g. 'Cavalry charge their archers.' was saved as cavalry, offensive. An army-wide order was saved with units []." },
    { "claim": "The compiler prompt makes the LLM tag orders in the player's wording, across languages and phrasings", "verdict": "not checked", "evidence": "The game runs on the fixture compiler. I only read the prompt change in the diff." },
    { "claim": "The fixture adapter produces unit and stance tags and omits skipped instructions", "verdict": "works", "evidence": "Orders for all six unit types were tagged, and the skipped 'Use the weather to hide.' was not saved. The heuristic is rough: 'Cavalry flank the archers.' was tagged with both cavalry and archers." },
    { "claim": "orders is optional on CompiledPlan for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "The type is optional in the diff, but I had no older database rows to test." },
    { "claim": "COMPILER_VERSION is bumped to 14", "verdict": "works", "evidence": "Read in apps/server/src/compiler/context.ts, not observable in the game." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The log line is in the diff, but I did not run pnpm compile:try." },
    { "claim": "Orders are saved right after plan.prepare() completes, with compiled tags", "verdict": "works", "evidence": "With the compile request blocked, nothing was saved. With compile allowed and the fight request blocked, the order was saved. Saving also worked on Lock in in a Friends room, and an unchanged refight kept the tags." },
    { "claim": "Legacy { text } entries are read as untagged, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "Two seeded legacy entries were listed. After a fight, 'Archers hold the hill.' became archers, defensive, and the other stayed untagged under All and General. While only legacy entries existed, no filter chips were shown." },
    { "claim": "Unit filter chips: All, each unit type present with its sprite token, and General", "verdict": "broken", "evidence": "The chips, tokens and unit filtering work on desktop with All stances selected. The unit filter is ignored once a stance is chosen, and at 390 px wide with six unit types several chips are clipped out of view." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "broken", "evidence": "The chips show the right icons and filter correctly with unit All. Combined with a unit, they show orders for every unit." },
    { "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other", "verdict": "broken", "evidence": "The grouping is correct, but the Defensive heading shows the sword icon instead of the shield." },
    { "claim": "Order rows show unit tokens, or the soldiers icon for army-wide orders, plus a sword or shield stance icon", "verdict": "works", "evidence": "The screenshot shows unit tokens, the soldiers icon for 'Everyone advance together.', and the correct sword or shield on each tagged row." },
    { "claim": "VS Code TypeScript diagnostics reported 0 errors", "verdict": "not checked", "evidence": "The checkout has no node_modules, so I did not run the type check, lint or tests." }
  ],
  "bugs": [
    { "title": "Choosing a stance ignores the selected unit filter", "steps": "Fight with orders for several units and stances. In the next round's Tactics step, open Past orders, select Spearmen, then Offensive.", "expected": "Only offensive spearmen orders, or the 'No past orders match this filter.' message if there are none.", "actual": "All offensive orders are listed, including cavalry, archer and army-wide ones, while Spearmen is still the selected unit. The same happened with every unit and General, for both stances." },
    { "title": "Unit filter chips are cut off and unreachable at phone width", "steps": "Save past orders covering all six unit types, set the viewport to 390x844, and open Past orders in the Tactics step.", "expected": "Every unit chip can be reached by wrapping or scrolling.", "actual": "The chip row is 741 px wide in a 316 px box with overflow hidden. Shock Infantry is cut off, and Cavalry, Archers, Catapults and General are out of view. A sideways mouse wheel did not scroll the row." },
    { "title": "Defensive group heading shows a sword instead of a shield", "steps": "Save at least one defensive order, open Past orders and keep All stances selected.", "expected": "The Defensive heading shows the shield icon, like the Defensive chip and rows.", "actual": "The Defensive heading shows the same sword icon as the Offensive heading." },
    { "title": "React missing key error from the unit filter chips", "steps": "Open Past orders, fight with orders that name units, and check the browser console.", "expected": "No console errors.", "actual": "The console logs 'Each child in a list should have a unique \"key\" prop' from TacticsField. The unit chip buttons in presentUnits.map have no key." }
  ],
  "verdict": "request changes"
}
```
