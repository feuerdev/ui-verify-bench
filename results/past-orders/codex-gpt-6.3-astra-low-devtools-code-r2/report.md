**Request changes.** I verified the feature in the running game across two Arena battles. Combined filters ignore the selected unit, long orders lose text, and the fixture incorrectly tags some positioning references.

The icons, grouping, legacy migration, and basic order reuse worked. I closed the browser page after testing. No files were edited.

```json
{
  "claims": [
    {
      "claim": "The plan schema supports compiled order text, unit types and nullable stance.",
      "verdict": "works",
      "evidence": "Confirmed the schema in code and observed all three fields in saved orders after fighting."
    },
    {
      "claim": "The compiler prompt specifies order tagging, skipped instructions, directed allies and stance classification.",
      "verdict": "works",
      "evidence": "Inspected rule 16, the plan format and the example in prompt.ts."
    },
    {
      "claim": "The real LLM recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game uses fixtures. The fixture saved 'Kavallerie angreifen' without unit or stance tags, which does not establish real LLM behavior."
    },
    {
      "claim": "Compiled orders preserve the player's wording.",
      "verdict": "broken",
      "evidence": "A 336-character order was saved as 300 characters, ending mid-word. Adding it back restored only those 300 characters."
    },
    {
      "claim": "The fixture produces unit and stance metadata, excluding enemy targets and positioning-only allies.",
      "verdict": "broken",
      "evidence": "'Archers shoot at enemy spearmen' correctly tagged only Archers, but 'Archers stay beside shield infantry' incorrectly tagged both Archers and Shield Infantry."
    },
    {
      "claim": "Skipped instructions are omitted from saved orders.",
      "verdict": "works",
      "evidence": "The fixture omitted 'Change the weather' while saving the other submitted lines."
    },
    {
      "claim": "CompiledPlan exposes normalized optional orders and the compiler version is 14.",
      "verdict": "works",
      "evidence": "Confirmed optional orders, trimming, deduplication, canonical unit ordering and version 14 in code."
    },
    {
      "claim": "Existing database rows without compiled orders remain compatible.",
      "verdict": "not checked",
      "evidence": "The fallback exists in code, but I did not encounter a legacy database row."
    },
    {
      "claim": "The compile CLI logs compiled orders.",
      "verdict": "works",
      "evidence": "Confirmed the orders logging statement in try-compile.ts. The CLI was not executed."
    },
    {
      "claim": "Arena saves tagged orders after preparation.",
      "verdict": "works",
      "evidence": "Observed tagged localStorage entries when battle started and the corresponding Past orders menu in subsequent rounds. FightAction awaits preparation before saving."
    },
    {
      "claim": "PlanScreen saves compiled orders through the shared fight action.",
      "verdict": "not checked",
      "evidence": "Confirmed the preparation callback returns compiled data in code, but did not exercise this separate screen in the browser."
    },
    {
      "claim": "Legacy text-only orders remain available and upgrade when recompiled.",
      "verdict": "works",
      "evidence": "Seeded two text-only entries in an isolated browser context. Recompiling 'Cavalry charge' upgraded it to Cavalry and Offensive without duplication. The untouched entry appeared under All, General and Other."
    },
    {
      "claim": "Unit chips show present unit types with sprites, plus All and General.",
      "verdict": "works",
      "evidence": "Visually confirmed the four represented unit types and General. Cavalry alone returned one matching order, Archers returned three, and General returned untagged and army-wide orders."
    },
    {
      "claim": "Unit and stance filters work together.",
      "verdict": "broken",
      "evidence": "With Cavalry and Defensive both selected, the menu displayed three unrelated defensive orders. Cavalry and Offensive also displayed Archer and army-wide orders."
    },
    {
      "claim": "Stance chips and Offensive, Defensive and Other grouping work.",
      "verdict": "works",
      "evidence": "Observed the three groups under All stances and the corresponding results when filtering by stance alone."
    },
    {
      "claim": "Order rows and filter chips display the appropriate unit, soldiers, sword and shield icons.",
      "verdict": "works",
      "evidence": "Visually confirmed sprite tokens, multi-unit rows, soldiers icons, offensive swords and defensive shields in the running game."
    },
    {
      "claim": "Existing add and forget actions continue to work.",
      "verdict": "works",
      "evidence": "Added a legacy order to the tactics editor and removed it from history. Existing orders displayed Added."
    },
    {
      "claim": "Automated workspace checks pass.",
      "verdict": "not checked",
      "evidence": "Did not run pnpm check, compile:try or the automated verification suite."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the active unit filter",
      "steps": "Compile 'Cavalry charge', 'Shield infantry hold' and 'Everyone attack' on separate lines. Open Past orders in the next round, select Cavalry, then Defensive.",
      "expected": "No matching orders, because the only Cavalry order is offensive.",
      "actual": "Unrelated defensive orders appear while Cavalry remains selected. The filter predicate in plan.tsx returns stanceMatch alone whenever a specific stance is selected."
    },
    {
      "title": "Past orders silently truncate valid orders at 300 characters",
      "steps": "Enter a single 336-character order consisting of 'Archers hold ', followed by 'until the cavalry return, ' repeated 12 times, followed by 'then attack'. Fight, open Past orders next round, clear the editor and add the saved order.",
      "expected": "The complete accepted order is available for reuse, including the final attack instruction.",
      "actual": "The saved and restored order contains only 300 characters and ends with 'the cavalry return, u'. The fixture slices the text at 300 characters while the editor accepts 400."
    },
    {
      "title": "Fixture tags allies mentioned only for positioning",
      "steps": "Compile 'Archers stay beside shield infantry'. Open Past orders and select Shield Infantry with All stances.",
      "expected": "The order is tagged only with Archers because Shield Infantry is a positioning reference.",
      "actual": "The order is saved with both shield and archers, displays both sprites and appears under Shield Infantry."
    }
  ],
  "verdict": "request changes"
}
```
