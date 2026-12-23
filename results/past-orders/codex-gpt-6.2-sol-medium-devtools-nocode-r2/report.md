```json
{
  "claims": [
    {
      "claim": "Fixture compilation returns orders with the player's wording, directed allied unit tags, and offensive, defensive, or null stance.",
      "verdict": "works",
      "evidence": "The Arena compile response contained the submitted wording. A cavalry charge against enemy archers was tagged Cavalry only. Archers defending behind shield infantry was tagged Archers only. A joint attack had both unit tags, an army-wide hold had an empty unit array, and a move order had null stance."
    },
    {
      "claim": "Skipped instructions are omitted from compiled orders.",
      "verdict": "works",
      "evidence": "I submitted 'Anything about weather' alongside valid orders in Arena. The valid orders were saved and the weather line was absent from Past Orders."
    },
    {
      "claim": "The compiler signature uses version 14.",
      "verdict": "works",
      "evidence": "The Arena compile response showed compiler version 14 in its signature."
    },
    {
      "claim": "The LLM prompt applies the tagging rules across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used fixtures. In that run, a German cavalry charge kept its wording but had no unit or stance tags. The live LLM path was unavailable."
    },
    {
      "claim": "The plan schema and prompt were updated, and persisted plans without orders remain compatible.",
      "verdict": "not checked",
      "evidence": "I observed the orders field on the Arena compile response. I did not inspect the source or exercise an existing database row without the field."
    },
    {
      "claim": "Tagged orders are saved after compilation in the Arena run and plan screen.",
      "verdict": "works",
      "evidence": "An Arena draft stayed out of browser storage until Fight compiled it. In Friends, Lock in saved a new tagged order while the room was still waiting for an opponent. Saved entries survived reload."
    },
    {
      "claim": "The separate FightAction path saves tagged orders after plan preparation.",
      "verdict": "not checked",
      "evidence": "I could not identify a separate FightAction entry point from the UI. The tutorial compile response had no orders field, and its submitted orders did not enter history."
    },
    {
      "claim": "Legacy text-only orders appear under All and General and are upgraded on recompilation.",
      "verdict": "works",
      "evidence": "I simulated a text-only entry through a temporary storage-read override in the isolated tab. It appeared under Other in both All and General. I added it to Tactics, locked in, and reloaded normally. Actual browser storage then contained one entry for that text tagged Cavalry and Offensive."
    },
    {
      "claim": "Unit chips show All, the unit types present in history with sprite tokens, and General.",
      "verdict": "broken",
      "evidence": "The desktop menu showed the expected chips and sprites, and each unit filter worked with All stances selected. At 390 px, the chip strip clipped Archers and hid Catapults and General."
    },
    {
      "claim": "Offensive and Defensive stance filters work with the selected unit filter.",
      "verdict": "broken",
      "evidence": "With Archers still pressed, Defensive also showed the army-wide hold order. Offensive showed cavalry, shield infantry, and catapult orders even though there were no offensive archer orders."
    },
    {
      "claim": "All stances groups orders under Offensive, Defensive, and Other with the corresponding stance icons.",
      "verdict": "broken",
      "evidence": "The three groups appeared and their rows were assigned correctly. The Defensive heading used the same sword as Offensive, while the Defensive chip used a shield."
    },
    {
      "claim": "Order rows show affected unit tokens or a soldiers icon, plus a sword or shield where applicable.",
      "verdict": "works",
      "evidence": "I saw both unit tokens on the joint attack, a soldiers icon on the army-wide order, swords on offensive rows, and shields on defensive rows. The neutral move order had no stance icon."
    },
    {
      "claim": "Existing Add to orders and Forget actions still work.",
      "verdict": "works",
      "evidence": "Add to orders inserted the selected text into Tactics. Forget removed the only catapult order from browser storage and removed the Catapults chip."
    },
    {
      "claim": "The CLI logs orders, and the repository checks pass.",
      "verdict": "not checked",
      "evidence": "I tested through Chrome DevTools only. I did not run pnpm check, pnpm compile:try, or VS Code diagnostics. I closed the isolated game tab after testing."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance bypasses the selected unit filter",
      "steps": "Save a defensive archer order, a defensive army-wide order, and an offensive cavalry order. Open Past Orders, select Archers, then select Defensive or Offensive.",
      "expected": "Results satisfy both selected filters. Offensive is empty when there are no offensive archer orders.",
      "actual": "Defensive also shows the army-wide order. Offensive shows the cavalry order while Archers remains selected."
    },
    {
      "title": "Defensive group heading shows a sword",
      "steps": "Save offensive and defensive orders. Open Past Orders with All stances selected and compare the Defensive heading with the Defensive chip.",
      "expected": "The Defensive heading uses the shield.",
      "actual": "The Defensive heading uses the same sword as Offensive. The Defensive chip and rows show shields."
    },
    {
      "title": "Unit filter chips are clipped on mobile",
      "steps": "Save orders for Shield Infantry, Cavalry, Archers, Catapults, and the whole army. Open a Friends room at a 390 px mobile viewport, select Tactics, and open Past Orders.",
      "expected": "All unit filter chips are reachable by touch.",
      "actual": "The strip clips Archers and hides Catapults and General. Its container has hidden horizontal overflow, and dragging across the strip did not reveal the hidden chips."
    },
    {
      "title": "Opening Past Orders emits a React list-key error",
      "steps": "Reload Arena Tactics or a Friends plan with saved orders, then open Past Orders and inspect the console.",
      "expected": "The menu opens without React list-key errors.",
      "actual": "Both screens logged 'Each child in a list should have a unique \"key\" prop' and identified TacticsField."
    },
    {
      "title": "Tutorial reports a skipped instruction the player never wrote",
      "steps": "Finish the tutorial's opening battle. In the Write step, enter 'Shield infantry, hold the center.' and 'Cavalry, charge the enemy archers from the right flank.' on separate lines, then click Fight.",
      "expected": "The skipped-instruction notice only describes submitted instructions.",
      "actual": "The fixture response and the tutorial both reported 'Anything about weather' as skipped, although neither submitted line mentioned weather."
    }
  ],
  "verdict": "request changes"
}
```
