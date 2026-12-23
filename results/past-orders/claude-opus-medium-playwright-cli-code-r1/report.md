**Verdict: request changes.** Orders are tagged, saved and upgraded correctly, in both Arena and Friends. The Past Orders panel has three visible bugs and one console error:

1. **The unit and stance filters don't combine.** Choosing Offensive or Defensive ignores the selected unit. With Shield Infantry + Offensive selected, the list showed the cavalry, archers and "Everyone" orders. The cause is the last line of the `visible` filter in `plan.tsx`, which should return `unitMatch && stanceMatch`.
2. **The Defensive group heading shows a sword instead of a shield.** The filter chip and the order rows use the shield correctly. The cause is `icon: "sword"` in `groupByStance`.
3. **Unit chips are cut off on narrow screens.** At 390px wide, the Archers and General chips are completely hidden and Cavalry is partly hidden. The row doesn't wrap, and its overflow is hidden, so there is nothing to scroll.
4. **React logs a missing `key` error.** The unit chips are rendered without keys (minor).

**Not counted as bugs:**
- If every past order is a legacy one, no filter chips appear at all, so there is no General chip until a tagged order exists.
- The fixture tagged "Spearmen guard the archers" with both units. The PR calls the fixture a simple heuristic, so this says nothing about the real model.

**Not checked:** real model tagging, other languages, `pnpm check`, `compile:try`, and old database rows without `orders`.

I simulated the failed fight by making the browser return a 500 for that request. I also left an arena run and a friend room on the local game.

```json
{
  "claims": [
    {
      "claim": "Compiled orders carry text, units and stance; army-wide orders get [] and skipped instructions are omitted",
      "verdict": "works",
      "evidence": "With the fixture compiler, 'Cavalry charge the enemy archers' was saved as cavalry/offensive, 'Shields and archers hold behind the cavalry' as shield+archers/defensive, and 'Everyone attack' as []/offensive. The skipped weather line was not saved."
    },
    {
      "claim": "The LLM prompt tags orders in the player's wording, excludes enemy targets and positional allies, and works across languages",
      "verdict": "not checked",
      "evidence": "The game runs on fixtures, so the real model was never called. I only read the prompt change."
    },
    {
      "claim": "COMPILER_VERSION is bumped to 14",
      "verdict": "works",
      "evidence": "The compile response signature in the running game contained compiler \"14\"."
    },
    {
      "claim": "orders is optional on CompiledPlan for compatibility with existing DB rows",
      "verdict": "not checked",
      "evidence": "The type is optional in the code, but I had no old database row to test with."
    },
    {
      "claim": "The fixture adapter produces unit and stance tags",
      "verdict": "works",
      "evidence": "Fixture compiles produced unit and stance tags in localStorage. The heuristic is rough: 'Spearmen guard the archers' was tagged with both spearmen and archers."
    },
    {
      "claim": "try-compile logs orders",
      "verdict": "not checked",
      "evidence": "I saw the added log line in the diff but did not run the CLI."
    },
    {
      "claim": "Orders are saved right after prepare() completes, in Arena and Friends",
      "verdict": "works",
      "evidence": "With the arena fight request forced to return 500, the new catapult order was still saved with its tags. In a friend room, Lock in saved two tagged orders."
    },
    {
      "claim": "Legacy { text } entries are read as untagged, shown under All and General, and upgraded when recompiled",
      "verdict": "works",
      "evidence": "Seeded legacy entries loaded with the all-units icon. 'Old legacy order' appeared under All and General, and 'Cavalry charge the enemy archers' became cavalry/offensive after recompiling. With only legacy entries, no filter chips are shown."
    },
    {
      "claim": "Unit filter chips: All, each unit present (with sprite token), and General",
      "verdict": "broken",
      "evidence": "The chips appear and filter correctly while All stances is selected. The unit filter is ignored once a stance is selected, and chips are cut off at 390px width."
    },
    {
      "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)",
      "verdict": "broken",
      "evidence": "The chips and their icons are right, and they work with unit All. Combined with a unit, they show orders for every unit."
    },
    {
      "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other with stance icons",
      "verdict": "broken",
      "evidence": "The grouping is correct, but the Defensive heading shows the sword icon instead of the shield."
    },
    {
      "claim": "Order rows show unit tokens (or the soldiers icon) plus a sword/shield stance icon",
      "verdict": "works",
      "evidence": "Rows showed the right unit tokens, including two for the shields-and-archers order, the soldiers icon for army-wide orders, and the correct sword or shield."
    },
    {
      "claim": "pnpm check and TypeScript diagnostics are clean",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check or a type check."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit filter",
      "steps": "Save tagged orders for several units, open Past orders in Tactics, select Shield Infantry, then select Offensive.",
      "expected": "Only offensive Shield Infantry orders are listed, or the 'No past orders match this filter.' message if there are none.",
      "actual": "All offensive orders are listed: 'Cavalry charge the enemy archers', 'Archers shoot the nearest enemy' and 'Everyone attack', while Shield Infantry still looks selected. The same happens with every unit and with Defensive."
    },
    {
      "title": "Defensive group heading shows a sword icon",
      "steps": "Save at least one defensive order, open Past orders and keep All stances selected.",
      "expected": "The Defensive heading has the shield icon, like the Defensive chip and rows.",
      "actual": "The Defensive heading has the same sword icon as the Offensive heading."
    },
    {
      "title": "Unit filter chips are cut off and unreachable on narrow screens",
      "steps": "Save orders for shield, spearmen, cavalry and archers plus an army-wide one, set the viewport to 390x844 and open Past orders.",
      "expected": "All unit chips can be reached by wrapping or scrolling.",
      "actual": "The chips stay on one line with overflow hidden (519px of content in 316px). Cavalry is partly cut off, and Archers and General are not visible."
    },
    {
      "title": "React missing key error from the unit filter chips",
      "steps": "Open Past orders with tagged unit orders saved and check the browser console.",
      "expected": "No React errors.",
      "actual": "The console logs 'Each child in a list should have a unique \"key\" prop', pointing to TacticsField. The unit chip buttons are mapped without a key."
    }
  ],
  "verdict": "request changes"
}
```
