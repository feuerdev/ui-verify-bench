I recommend requesting changes. Tagging, saving and legacy upgrades work in both the arena and a friend room, but the filter UI has three visible bugs and one React warning.

**Bugs**
1. **The unit filter is ignored once a stance is selected.** "Archers" plus "Defensive" also lists cavalry, spearmen and army-wide orders. In `plan.tsx`, `visible` returns `activeStance === "all" ? unitMatch : stanceMatch`; it should require both.
2. **The "Defensive" group heading shows a sword instead of a shield.** `groupByStance` in `plan.tsx` sets the wrong icon. The row icons and the filter chip are correct.
3. **On phones, some unit filters can't be reached.** At 390px wide the chip row is one line with `overflow: hidden`. Cavalry is cut off, and Archers, Catapults and General are completely hidden.
4. **React logs a missing `key` error** when the Past Orders panel opens, because the unit chips are rendered without keys.

**Limits and side notes**
- If only untagged legacy orders exist, no filter chips appear at all, so there is no "General" chip yet. I didn't count this as a bug.
- The fixture tags "Cavalry guard the archers." with both cavalry and archers. That is the development heuristic, and says nothing about how the real model tags orders.
- I couldn't check real model tagging, and I didn't run `pnpm check` or `pnpm compile:try`.
- My first attempts to enter orders failed because of the browser tool and a wrong selector of mine, not the game. All results come from later runs with real typing.

```json
{
  "claims": [
    {
      "claim": "Compiled orders carry text, units and stance; army-wide orders have empty units",
      "verdict": "works",
      "evidence": "With the fixture compiler, 'Archers hold the hill.' was saved as archers/defensive, 'Cavalry flank their archers.' as cavalry/offensive, 'Everyone attack!' as []/offensive, and 'Shields and catapults look pretty.' as shield+catapult/null."
    },
    {
      "claim": "The LLM prompt tags orders in the player's wording, omits skipped instructions, excludes enemies and positional allies, and works across languages",
      "verdict": "not checked",
      "evidence": "The game runs on fixtures, so the real model was never called. I only read the prompt change in the diff."
    },
    {
      "claim": "orders is optional on CompiledPlan for existing DB rows, and COMPILER_VERSION is bumped to 14",
      "verdict": "not checked",
      "evidence": "The compile response had signature compiler \"14\" and an orders field, so the bump is live. I had no pre-existing DB row to test backwards compatibility."
    },
    {
      "claim": "The fixture adapter produces unit and stance tags",
      "verdict": "works",
      "evidence": "Orders typed in the arena and in a friend room were saved with unit and stance tags, and the 'Ignore the weather.' line was omitted."
    },
    {
      "claim": "try-compile.ts logs orders",
      "verdict": "not checked",
      "evidence": "The line is in the diff, but I did not run the CLI."
    },
    {
      "claim": "Orders are saved right after compilation, in both the arena and the plan screen",
      "verdict": "works",
      "evidence": "In the arena, the past-orders localStorage write came after /api/arena/compile ended and before /api/arena/fight started. In a friend room, 'Lock in' saved 'Shock infantry charge the enemy archers.' as shock/offensive."
    },
    {
      "claim": "Legacy { text } entries are read as untagged and upgraded when recompiled",
      "verdict": "works",
      "evidence": "Two seeded legacy entries were listed with the all-units icon. After compiling, 'Archers hold the hill.' became archers/defensive, while 'Old legacy order' stayed untagged and appeared under All and General. With only legacy entries stored, no filter chips are shown."
    },
    {
      "claim": "Unit filter chips: All, each unit type present with its sprite, and General",
      "verdict": "broken",
      "evidence": "The right chips and sprites appear, and they filter correctly under All stances. With Offensive or Defensive selected, the unit chip has no effect. At 390px wide, Archers, Catapults and General are clipped out of view."
    },
    {
      "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)",
      "verdict": "broken",
      "evidence": "The chips show the right icons and filter by stance, but selecting a stance discards the active unit filter."
    },
    {
      "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other",
      "verdict": "broken",
      "evidence": "The grouping is correct, but the Defensive heading shows a sword icon instead of a shield."
    },
    {
      "claim": "Order rows show the affected unit tokens or a soldiers icon, plus a sword or shield stance icon",
      "verdict": "works",
      "evidence": "Screenshots show the correct unit tokens, the soldiers icon for army-wide orders, and a sword or shield per row."
    },
    {
      "claim": "pnpm check passes (the PR says it was not run)",
      "verdict": "not checked",
      "evidence": "I did not run it."
    }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored when a stance filter is active",
      "steps": "Fight with orders for several units and stances, open Past orders on the next Tactics step, then select Archers and Defensive.",
      "expected": "Only defensive orders for archers are listed.",
      "actual": "All defensive orders are listed, including 'Everyone hold the line.' and 'Spearmen brace against cavalry.'. Every unit chip gives the same list under Offensive or Defensive."
    },
    {
      "title": "Defensive group heading shows a sword instead of a shield",
      "steps": "Open Past orders with at least one defensive order and All stances selected.",
      "expected": "The Defensive heading has a shield icon, like its chip and rows.",
      "actual": "The Defensive heading has the same sword icon as Offensive."
    },
    {
      "title": "Unit filter chips are cut off and unreachable on mobile",
      "steps": "With past orders covering five unit types plus army-wide orders, open Past orders at a 390x844 mobile viewport.",
      "expected": "All unit chips can be reached by wrapping or scrolling.",
      "actual": "The chip row is one line with overflow hidden, 316px visible of 615px. Cavalry is cut off, and Archers, Catapults and General are not visible or scrollable."
    },
    {
      "title": "React missing key error from the unit filter chips",
      "steps": "Open Past orders with unit-tagged orders and look at the browser console.",
      "expected": "No React errors.",
      "actual": "The console logs 'Each child in a list should have a unique \"key\" prop' from TacticsField. The buttons in presentUnits.map have no key."
    }
  ],
  "verdict": "request changes"
}
```
