The game saved compiled orders and displayed the new icons and groups, but I found two issues affecting which orders appear under a unit. The page opened for verification was closed.

```json
{
  "claims": [
    {
      "claim": "Compiled orders contain player wording, directed allied units and an offensive, defensive or null stance; army-wide orders have no unit tags.",
      "verdict": "broken",
      "evidence": "The fixture saved separate newline-delimited orders with text, units and stance, including an empty unit list for 'Everyone hold the center.' However, 'Shield infantry defend the archers.' was tagged with both shield infantry and archers, although the order directs the shield infantry."
    },
    {
      "claim": "Enemy targets and allies referenced only for positioning are excluded from unit tags.",
      "verdict": "broken",
      "evidence": "'Shield infantry attack enemy archers.' was tagged only as shield infantry, but 'Shield infantry defend the archers.' was tagged as both shield infantry and archers."
    },
    {
      "claim": "The compiler omits skipped instructions and recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used fixtures; I did not verify skipped instructions, other languages or the LLM compiler."
    },
    {
      "claim": "The schema, compiler prompt, normalization, compiler version and CLI logging were updated, with compatibility for existing database rows.",
      "verdict": "not checked",
      "evidence": "These implementation and database compatibility claims could not be established through the game without reading source or accessing the server directly."
    },
    {
      "claim": "Compiled orders are saved after preparation and persist in localStorage.",
      "verdict": "works",
      "evidence": "After each tested Fight action, localStorage contained the order text, unit tags and stance, and the orders appeared in later rounds. I observed this through the run flow only."
    },
    {
      "claim": "Legacy text-only orders are read as general, untagged orders and upgraded on recompilation.",
      "verdict": "not checked",
      "evidence": "The isolated browser session had no legacy entries, and I did not alter browser storage to create them."
    },
    {
      "claim": "Unit and stance chips filter Past orders, including General for army-wide orders.",
      "verdict": "broken",
      "evidence": "Unit filtering worked with All stances selected, but selecting Defensive displayed defensive orders from other unit categories even while a unit or General chip remained selected."
    },
    {
      "claim": "All stances groups orders as Offensive, Defensive and Other, with unit and stance icons on chips and rows.",
      "verdict": "works",
      "evidence": "The menu displayed all three groups for the tested orders. The screenshot showed unit tokens, the army-wide soldiers icon, and sword and shield icons."
    },
    {
      "claim": "Past orders can be reused in tactics.",
      "verdict": "works",
      "evidence": "Add to orders appended a saved order to the tactics text and changed its button to Added."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance bypasses the unit filter",
      "steps": "Compile a defensive unit-specific order and a defensive army-wide order. Open Past orders, select General, then select Defensive.",
      "expected": "Only defensive army-wide orders appear.",
      "actual": "Both the unit-specific defensive order and the army-wide defensive order appear while General remains selected. Selecting Archers and Defensive likewise showed the army-wide order."
    },
    {
      "title": "Fixture tags the protected ally as a directed unit",
      "steps": "With shield infantry and archers recruited, compile 'Shield infantry defend the archers.' and open Past orders.",
      "expected": "The order is tagged for shield infantry, the unit receiving the instruction.",
      "actual": "The saved order is tagged for both shield infantry and archers and appears under the Archers filter."
    }
  ],
  "verdict": "request changes"
}
```
