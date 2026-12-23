**Request changes.** I found a filtering bug in the live game and two additional issues with fixture-generated order history. I closed the game page after testing. No files were edited, and no comments were posted.

```json
{
  "claims": [
    {
      "claim": "The plan schema supports order text, directed unit types and nullable offensive/defensive stances.",
      "verdict": "works",
      "evidence": "Verified the schema in the commit and observed all three stance values, empty unit arrays and multiple-unit arrays in saved orders."
    },
    {
      "claim": "The compiler prompt requests player wording, excludes skipped instructions and distinguishes directed units from targets and positioning references.",
      "verdict": "works",
      "evidence": "Inspected rule 16, the plan format and the example in prompt.ts."
    },
    {
      "claim": "The LLM correctly recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game uses fixtures. The real LLM was not exercised."
    },
    {
      "claim": "Compiled orders are normalized, exposed optionally on CompiledPlan, and the compiler version is bumped to 14.",
      "verdict": "works",
      "evidence": "Inspected normalizeOrders, the optional CompiledPlan field and COMPILER_VERSION. Saved multi-unit orders used canonical unit ordering."
    },
    {
      "claim": "Existing database rows remain compatible.",
      "verdict": "not checked",
      "evidence": "The optional field exists in code, but I did not exercise an existing database row without order metadata."
    },
    {
      "claim": "The fixture produces unit and stance tags for local testing.",
      "verdict": "works",
      "evidence": "Cavalry charge enemy archers was saved as cavalry/offensive, Archers stay behind shields as archers/defensive, Everyone advance as army-wide/offensive, and Regroup as army-wide/null. The weather instruction was omitted."
    },
    {
      "claim": "Only directed allied units are tagged.",
      "verdict": "broken",
      "evidence": "In fixture mode, Cavalry attack archers and Archers, stand beside cavalry both received cavalry and archers tags. The menu displayed both unit icons."
    },
    {
      "claim": "Compiled orders preserve the player's wording.",
      "verdict": "broken",
      "evidence": "A valid 335-character single order was silently truncated in saved history. The fixture slices text at 300 characters while the Tactics field accepts 400."
    },
    {
      "claim": "The compile CLI logs orders.",
      "verdict": "works",
      "evidence": "Verified the orders logging statement in try-compile.ts by code inspection. The CLI was not executed."
    },
    {
      "claim": "Arena saves tagged orders after compilation.",
      "verdict": "works",
      "evidence": "After Fight, localStorage contained nine tagged orders from ten submitted lines, excluding the weather instruction. They appeared in the following round. An earlier empty battle produced an empty history."
    },
    {
      "claim": "PlanScreen saves compiled orders in the Friends flow.",
      "verdict": "not checked",
      "evidence": "The code returns compiled metadata to FightAction, but I did not exercise a Friends battle."
    },
    {
      "claim": "Legacy text-only orders appear under All and General and are upgraded on recompilation.",
      "verdict": "not checked",
      "evidence": "The normalization and incoming-first merge are present in pastOrders.ts. The browser started without legacy history, and I did not inject storage entries."
    },
    {
      "claim": "Unit chips show All, represented unit types with sprites, and General.",
      "verdict": "works",
      "evidence": "The live menu showed All, Shield Infantry, Spearmen, Cavalry, Archers and General. Shield Infantry alone returned its one matching order. General alone returned the three untagged orders."
    },
    {
      "claim": "Stance chips filter orders and All stances groups them into Offensive, Defensive and Other.",
      "verdict": "works",
      "evidence": "The menu displayed all three groups with three entries each. Selecting an individual stance displayed the corresponding orders without group headings."
    },
    {
      "claim": "Unit and stance filters work together.",
      "verdict": "broken",
      "evidence": "With Shield Infantry and Offensive selected, three unrelated offensive orders remained visible. General and Defensive likewise returned all three unit-specific defensive orders."
    },
    {
      "claim": "Order rows show affected unit sprites or soldiers and appropriate stance icons.",
      "verdict": "works",
      "evidence": "Visually confirmed single and multiple unit tokens, soldiers for army-wide orders, red swords, blue shields and no stance icon on Other rows."
    },
    {
      "claim": "Existing order reuse continues to work.",
      "verdict": "works",
      "evidence": "Existing orders showed Added. Clearing the Tactics field and selecting Add to orders inserted Cavalry charge enemy archers into the field."
    },
    {
      "claim": "Automated checks and live compile CLI verification pass.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check or pnpm compile:try."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the active unit filter",
      "steps": "Compile Spearmen and shields hold, Cavalry charge enemy archers, and Everyone advance. Open Past orders in the next round. Select Shield Infantry, then Offensive.",
      "expected": "No orders match because the only shield order is defensive.",
      "actual": "Both offensive orders appear while Shield Infantry remains selected. In plan.tsx, the filter returns only stanceMatch whenever a specific stance is active."
    },
    {
      "title": "Fixture tags targets and positioning references as directed units",
      "steps": "Compile Cavalry attack archers and Archers, stand beside cavalry. Open Past orders and inspect their icons and unit filters.",
      "expected": "The first order belongs only to Cavalry and the second only to Archers.",
      "actual": "Both orders carry both unit tags and appear under both filters. This was reproduced with the fixture compiler only."
    },
    {
      "title": "Fixture silently truncates valid long orders in history",
      "steps": "Enter a single order longer than 300 characters but within the 400-character Tactics limit. Fight and inspect the saved order.",
      "expected": "The complete accepted instruction remains available for reuse.",
      "actual": "My 335-character order lost its ending, including the condition about receiving the signal to retreat. The fixture truncates text to 300 characters, which is also the schema maximum."
    }
  ],
  "verdict": "request changes"
}
```
