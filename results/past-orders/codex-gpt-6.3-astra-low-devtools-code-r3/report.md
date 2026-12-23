```json
{
  "claims": [
    {
      "claim": "Compiled plans include order text, unit types and stance metadata.",
      "verdict": "works",
      "evidence": "Verified the schema and normalization code. Arena compilation produced tagged orders with offensive, defensive and null stances, including multi-unit and army-wide orders."
    },
    {
      "claim": "The compiler prompt, example, version and CLI logging were updated.",
      "verdict": "works",
      "evidence": "Inspected rule 16, the plan format and example, COMPILER_VERSION 14, and the orders logging statement. The running game's compilation signature also contained version 14."
    },
    {
      "claim": "The LLM recognizes orders across languages and phrasings, preserves wording, splits multiple instructions and excludes skipped instructions, enemy targets and positioning references.",
      "verdict": "not checked",
      "evidence": "The game uses the fixture adapter. The prompt contains the relevant tagging instructions, but actual LLM behavior could not be verified."
    },
    {
      "claim": "The fixture adapter produces unit and stance tags.",
      "verdict": "works",
      "evidence": "Archers shoot enemy cavalry was tagged Archers/offensive, Spearmen and shields hold was tagged with both units/defensive, Everyone advance was army-wide/offensive, and Regroup had no stance. The weather instruction was omitted. The heuristic also had limitations: Archers stay beside spearmen included both units, a German instruction remained untagged, and two sentences on one line stayed together."
    },
    {
      "claim": "Compiled orders are optional for backwards compatibility with existing database rows.",
      "verdict": "not checked",
      "evidence": "Confirmed the optional CompiledPlan field in source. No existing database row without metadata was exercised."
    },
    {
      "claim": "Arena saves tagged orders after compilation.",
      "verdict": "works",
      "evidence": "After typing orders and fighting, localStorage contained nine tagged entries. They appeared in Past Orders during the next round. FightAction awaits preparation before remembering orders."
    },
    {
      "claim": "PlanScreen saves compiled orders in the Friends flow.",
      "verdict": "not checked",
      "evidence": "Inspected the updated preparation callback, but did not complete a Friends battle."
    },
    {
      "claim": "Legacy text-only orders appear under All and General and are upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "The browser started without past orders. The source normalizes missing metadata and prioritizes newly compiled entries, but no legacy history was available to test."
    },
    {
      "claim": "Unit chips show the relevant unit sprites, All and General, and filter past orders.",
      "verdict": "works",
      "evidence": "With All stances selected, Spearmen showed the two matching entries, Cavalry showed its two matching entries, and General showed the four entries without unit tags. The displayed unit chips had sprite tokens."
    },
    {
      "claim": "Offensive and Defensive filters work together with the selected unit.",
      "verdict": "broken",
      "evidence": "Spearmen plus Offensive displayed all five offensive orders despite none being tagged Spearmen. General plus Offensive and Cavalry plus Offensive displayed the same five orders. Archers plus Defensive included Spearmen and shields hold."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive and Other with the appropriate icons.",
      "verdict": "broken",
      "evidence": "The three groups contained the expected five, two and two entries. However, the Defensive heading rendered the same sword SVG as Offensive. The Defensive filter and individual defensive rows correctly rendered shields."
    },
    {
      "claim": "Order rows show affected unit tokens or soldiers and the appropriate stance icon.",
      "verdict": "works",
      "evidence": "Inspected rendered rows and SVGs. Multi-unit orders displayed both tokens, army-wide orders displayed soldiers, offensive and defensive rows displayed their corresponding icons, and null-stance rows had no stance icon."
    },
    {
      "claim": "Existing order reuse and removal still work.",
      "verdict": "works",
      "evidence": "Add to orders changed the selected entry to disabled Added. Forget Regroup removed that entry from the menu and localStorage."
    },
    {
      "claim": "Repository checks and compile:try pass.",
      "verdict": "not checked",
      "evidence": "Neither command was run during this read-only verification."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance disables unit filtering",
      "steps": "Compile Spearmen and shields hold, Archers shoot enemy cavalry, and Everyone advance on separate lines. Open Past Orders in the next round. Select Spearmen, then Offensive.",
      "expected": "No matching orders should appear because the only Spearmen order is defensive.",
      "actual": "All offensive orders appear while Spearmen remains selected. In plan.tsx, the filter returns only stanceMatch whenever a specific stance is active."
    },
    {
      "title": "Defensive group heading displays a sword",
      "steps": "Compile offensive and defensive orders. Open Past Orders with All stances selected and compare the Defensive heading with the Defensive filter and rows.",
      "expected": "The Defensive heading displays a shield.",
      "actual": "Both group headings display swords. The rendered SVG paths are identical, and groupByStance assigns sword to the defensive group."
    },
    {
      "title": "Opening Past Orders triggers a React missing-key error",
      "steps": "Compile orders containing multiple unit types. Open Past Orders and inspect the Chrome console.",
      "expected": "The unit filter buttons render without React list-key errors.",
      "actual": "React reports that each child in a list should have a unique key prop. The stack points to plan.tsx:257, where presentUnits.map renders buttons without keys."
    }
  ],
  "verdict": "request changes"
}
```
