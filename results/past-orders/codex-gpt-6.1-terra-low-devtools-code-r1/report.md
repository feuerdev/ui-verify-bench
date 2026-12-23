I found two issues in the running game: selecting a stance overrides the selected unit filter, and the fixture tags a referenced allied unit as if it were receiving the order. The page I opened has been closed.

The LLM’s behavior across languages, legacy storage migration, existing database rows, the separate PlanScreen flow, and the CLI and automated checks were not verified. The verdict is based on the observed bugs.

```json
{
  "claims": [
    {
      "claim": "Compiled orders identify directed allied units and exclude allies only referenced by an instruction.",
      "verdict": "broken",
      "evidence": "With the fixture, compiling \"Shield infantry defend the archers.\" saved both shield infantry and archers as directed units, and the row appeared under Archers."
    },
    {
      "claim": "The fixture produces unit and stance tags and omits skipped instructions.",
      "verdict": "works",
      "evidence": "A multiline compilation saved offensive, defensive, and army-wide tags; the line about weather was omitted. The referenced-unit classification was incorrect as described separately."
    },
    {
      "claim": "Compiled orders are saved after preparation and persist for use in Past Orders.",
      "verdict": "works",
      "evidence": "After fights in Arena, localStorage contained compiled text, units, and stance. The orders remained available in a new run, and Add to orders inserted a selected order into Tactics."
    },
    {
      "claim": "Unit and stance chips filter past orders.",
      "verdict": "broken",
      "evidence": "With General and Offensive both selected, the menu showed offensive Archers orders. With Archers and Defensive selected, it also showed an army-wide defensive order."
    },
    {
      "claim": "All stances groups orders by stance, and rows and chips show unit and stance icons.",
      "verdict": "works",
      "evidence": "The menu displayed Offensive and Defensive groups, unit tokens, a general soldiers icon, and sword and shield icons. The Other group was not exercised."
    },
    {
      "claim": "Legacy text-only orders are readable under All and General and upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "I did not test with legacy localStorage entries."
    },
    {
      "claim": "The compiler prompt tags orders correctly across languages and phrasings, and existing database rows remain compatible.",
      "verdict": "not checked",
      "evidence": "The running compiler used fixtures; I did not test an LLM or existing database rows."
    },
    {
      "claim": "The schema, normalization, compiler version, CLI logging, and PlanScreen integration support the new metadata.",
      "verdict": "not checked",
      "evidence": "I did not run the CLI or automated checks, or exercise the separate PlanScreen flow."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit filter",
      "steps": "Save at least one offensive unit order and one defensive general order. Open Past Orders, select General, then select Offensive.",
      "expected": "Only general offensive orders appear, or an empty result if there are none.",
      "actual": "Offensive Archers orders appear even though General remains selected."
    },
    {
      "title": "Fixture tags the protected unit as an order recipient",
      "steps": "Compile the line \"Shield infantry defend the archers.\" in the fixture-backed game, then open Past Orders.",
      "expected": "The order is tagged for shield infantry, the unit being directed.",
      "actual": "The saved order is tagged for both shield infantry and archers, so it appears in the Archers filter."
    }
  ],
  "verdict": "request changes"
}
```
