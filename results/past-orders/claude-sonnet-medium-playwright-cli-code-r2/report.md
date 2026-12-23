I've finished testing and closed the browser; my verdict is **request changes**. Saving tagged orders works in both the Arena and a Friends room, but the menu has three visible bugs and one console error.

1. **Stance filter ignores the unit filter.** With Spearmen and Offensive selected, the list shows the Cavalry and Archers orders. Every unit chip gives the same list once a stance is chosen.
2. **Wrong Defensive heading icon.** The "Defensive" group heading shows a sword instead of a shield. The order rows and the chip are correct.
3. **Unit chips cut off on narrow screens.** At 375px, Cavalry is clipped and Archers and General are off-screen. A sideways wheel scroll didn't move the row. I didn't test on a real touch device.
4. **React console error.** Opening the menu logs `Each child in a list should have a unique "key" prop`. The unit chips in `apps/web/src/components/plan.tsx` have no `key`.

The game ran on the fixture compiler, so the real LLM's tagging is not checked. I also did not run `pnpm check`. I removed my temporary scripts; screenshots and browser logs are still in the agent folder.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; compiled orders are exposed on CompiledPlan", "verdict": "works", "evidence": "After Fight and Lock in, stored entries had text, a units array and a stance of offensive, defensive or null, matching the fixture compiler's output." },
    { "claim": "The real LLM prompt (rule 16) tags orders in the player's wording, splits paragraphs, omits skipped instructions, excludes enemy and reference units, and works across languages", "verdict": "not checked", "evidence": "The game runs on fixtures, which tag line by line. A three-sentence line was saved as one order, which says nothing about the real model." },
    { "claim": "orders is optional on CompiledPlan for existing DB rows; COMPILER_VERSION bumped to 14", "verdict": "not checked", "evidence": "No pre-existing compiled rows were exercised, and the version is not visible in the game." },
    { "claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "For example, 'Cavalry and archers flank left.' was tagged cavalry+archers/offensive and 'Everyone retreat when losing.' got [] /defensive. The weather line was not saved." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The CLI was not run." },
    { "claim": "Orders are saved after compilation with compiled.orders", "verdict": "works", "evidence": "Tagged entries were in localStorage as soon as the Arena battle started and after Lock in in a Friends room. A failed compile or fight was not tested." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General, and are upgraded when recompiled", "verdict": "works", "evidence": "Legacy entries showed the 'All units' icon and no stance. A legacy cavalry order became cavalry/offensive after a fight. With only legacy entries there are no filter chips at all, so no General chip appears." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on the stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit type present (with sprite token), and General", "verdict": "broken", "evidence": "Chips filter correctly with All stances at desktop width. They are ignored once a stance is selected, and several are cut off at 375px." },
    { "claim": "Stance filter chips All stances, Offensive, Defensive", "verdict": "broken", "evidence": "They filter by stance but discard the selected unit filter: Shield Infantry + Offensive lists the cavalry and archer orders." },
    { "claim": "All stances view groups orders into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading shows the sword icon instead of the shield." },
    { "claim": "Each order row shows unit tokens or the soldiers icon, plus a stance icon", "verdict": "works", "evidence": "Rows showed one or two unit tokens or the soldiers icon, with sword or shield, and no stance icon for Other." },
    { "claim": "pnpm check passes (PR says not run)", "verdict": "not checked", "evidence": "I did not run it." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the unit filter", "steps": "Fight with orders for several units and both stances, open Past orders, pick Spearmen, then Offensive.", "expected": "Only offensive Spearmen orders, or the 'No past orders match this filter' message.", "actual": "All offensive orders are listed (Cavalry and Archers), while the Spearmen chip was the one chosen." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with at least one defensive order and All stances selected.", "expected": "A shield next to 'Defensive'.", "actual": "A sword next to 'Defensive'." },
    { "title": "Unit filter chips cut off on narrow screens", "steps": "Set the viewport to 375px wide and open Past orders with Shield, Spearmen, Cavalry, Archers and army-wide orders.", "expected": "All chips can be reached by wrapping or scrolling.", "actual": "The row is 519px of content in 301px with overflow hidden. Cavalry is clipped, Archers and General are off-screen, and a horizontal wheel scroll leaves it at 0." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with unit-tagged orders in the dev build and check the console.", "expected": "No console errors.", "actual": "'Each child in a list should have a unique \"key\" prop' is logged." }
  ],
  "verdict": "request changes"
}
```
