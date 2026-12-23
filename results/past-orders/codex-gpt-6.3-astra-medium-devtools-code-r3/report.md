```json
{
  "claims": [
    {
      "claim": "The plan schema supports compiled orders with text, directed unit types and nullable stance.",
      "verdict": "works",
      "evidence": "Inspected the schema and confirmed all three fields. Live compilation produced offensive, defensive and null stances, including multi-unit and army-wide orders."
    },
    {
      "claim": "The compiler prompt describes order tagging, preserves wording and excludes skipped instructions, targets and positioning references.",
      "verdict": "works",
      "evidence": "Verified rule 16, the output format and the example in prompt.ts."
    },
    {
      "claim": "The production LLM recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game uses the fixture adapter. Production LLM behavior could not be verified."
    },
    {
      "claim": "Compiled orders are normalized, exposed optionally on CompiledPlan, and the compiler version is 14.",
      "verdict": "works",
      "evidence": "Confirmed the optional field, normalization and version in source. A duplicated Cavalry order appeared only once after compilation."
    },
    {
      "claim": "Existing database rows without compiled orders remain compatible.",
      "verdict": "not checked",
      "evidence": "The optional field and fallback are present in source, but I did not encounter an existing database row without orders."
    },
    {
      "claim": "The fixture adapter produces unit and stance tags.",
      "verdict": "works",
      "evidence": "Successfully compiled orders for all six unit types. Everyone advance was army-wide and offensive, Archers hold behind shields was Archers-only and defensive, and the weather instruction was omitted."
    },
    {
      "claim": "Only directed allied units are tagged, excluding enemy targets and positioning references.",
      "verdict": "broken",
      "evidence": "The fixture tagged Catapults attack archers with both Archers and Catapults. Shock infantry stay near catapults was also tagged with both units."
    },
    {
      "claim": "Compiled orders preserve the player's wording.",
      "verdict": "broken",
      "evidence": "A valid 328-character instruction was saved as 299 characters, losing the final phrase until the end of the battle."
    },
    {
      "claim": "The compile CLI logs compiled orders.",
      "verdict": "works",
      "evidence": "Confirmed the orders logging statement in try-compile.ts. I did not execute the CLI."
    },
    {
      "claim": "FightAction, PlanScreen and RunStage save tagged orders after preparation.",
      "verdict": "works",
      "evidence": "Verified the call sequence in source and successfully saved tagged orders through both an Arena fight and a Friends lock-in. Editing tactics alone left history unchanged."
    },
    {
      "claim": "Legacy localStorage entries remain readable and are upgraded when recompiled.",
      "verdict": "works",
      "evidence": "In an isolated browser context, two legacy text-only entries appeared with the soldiers icon. Recompiling one upgraded it to Archers and Defensive without duplicating it. The untouched entry appeared under General and Other."
    },
    {
      "claim": "Unit chips show All, represented unit types with sprites, and General.",
      "verdict": "broken",
      "evidence": "Desktop displayed all six unit types, All and General correctly. At a 500-pixel viewport, the unit strip was 741 pixels wide inside a 426-pixel container with hidden overflow, clipping several filters."
    },
    {
      "claim": "Unit and stance filters narrow the displayed orders.",
      "verdict": "broken",
      "evidence": "Each filter worked independently. Selecting Cavalry and Defensive together displayed unrelated Archers and Spearmen orders. Selecting Spearmen and Offensive displayed every offensive order."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive and Other with appropriate stance icons.",
      "verdict": "broken",
      "evidence": "All three groups contained the expected orders, but the Defensive heading displayed a sword instead of a shield."
    },
    {
      "claim": "Order rows display affected unit tokens or soldiers and the appropriate stance icon.",
      "verdict": "works",
      "evidence": "Visually confirmed single-unit and multi-unit sprites, soldiers for army-wide orders, red swords for offensive rows, blue shields for defensive rows and no stance icon for neutral rows."
    },
    {
      "claim": "Existing Past Orders reuse and removal actions continue to work.",
      "verdict": "works",
      "evidence": "Add to orders appended the selected entry, existing instructions showed Added, and Forget removed the selected history entry."
    },
    {
      "claim": "Workspace checks and compiler CLI verification pass.",
      "verdict": "not checked",
      "evidence": "I performed read-only source inspection and live browser verification. I did not run pnpm check or pnpm compile:try. The isolated game page was closed afterward."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the active unit filter",
      "steps": "Compile Cavalry charge enemy archers, Archers hold behind shields and Spearmen and shields guard the center. Open Past orders, select Cavalry, then Defensive.",
      "expected": "No matching orders should appear because none of the Cavalry orders are defensive.",
      "actual": "Both unrelated defensive orders appear while Cavalry and Defensive remain selected."
    },
    {
      "title": "Unit filters are clipped on narrow screens",
      "steps": "Save orders covering multiple unit types and an army-wide order. Open Past orders at a 500-pixel browser width.",
      "expected": "All unit filters should remain visible or reachable by scrolling.",
      "actual": "The unit chips stay on one line with hidden overflow. With all six types present, Cavalry is partially clipped and Archers, Catapults and General are hidden."
    },
    {
      "title": "Defensive group heading uses the offensive sword",
      "steps": "Save a defensive order and open Past orders with All stances selected.",
      "expected": "The Defensive heading should show a shield, matching the Defensive chip and order rows.",
      "actual": "The heading shows a blue sword. The grouping code assigns sword to both stance headings."
    },
    {
      "title": "Fixture tags targets and positional references as directed units",
      "steps": "In a Friends room with Shock Infantry and Catapults, compile Catapults attack archers and Shock infantry stay near catapults. Unlock and inspect Past orders.",
      "expected": "The first order should appear only under Catapults and the second only under Shock Infantry.",
      "actual": "The first also appears under Archers and the second also appears under Catapults. This was reproduced with the fixture adapter."
    },
    {
      "title": "Fixture silently truncates long orders in history",
      "steps": "Enter a single 328-character instruction ending with wait there until the end of the battle. Lock in, unlock and inspect the saved order.",
      "expected": "The complete instruction should be reusable from history, or it should be split without losing wording.",
      "actual": "The saved order ends at wait there. The final 29 characters are missing, and the shortened entry offers Add to orders even though the full instruction is already present."
    },
    {
      "title": "Unit filter chips trigger a React missing-key error",
      "steps": "Compile orders containing multiple unit types, reload the page and open Past orders with the browser console visible.",
      "expected": "The filter list should render without React errors.",
      "actual": "Chrome reports that each child in a list should have a unique key prop, identifying TacticsField. The mapped unit chip buttons lack keys."
    }
  ],
  "verdict": "request changes"
}
```
