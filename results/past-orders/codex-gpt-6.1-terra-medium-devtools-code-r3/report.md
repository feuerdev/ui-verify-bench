The game compiled and saved orders, and the Past Orders menu displayed them, but two issues affect filtering and icons. I closed the test page.

```json
{
  "claims": [
    {
      "claim": "Compiled orders retain the player's wording, directed units, and offensive or defensive stance, and omit skipped instructions.",
      "verdict": "works",
      "evidence": "With the fixture compiler, 'Archers hold back.' was saved as archers/defensive, 'Cavalry charge the enemy.' as cavalry/offensive, and 'Everyone wait.' as army-wide/defensive. 'Change the weather.' was omitted."
    },
    {
      "claim": "Compiler tagging excludes enemy targets and allies referenced only for positioning and works across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "I did not test these cases or a non-fixture LLM compiler."
    },
    {
      "claim": "The schema, normalized CompiledPlan metadata, backwards compatibility with existing database rows, compiler version, and CLI logging are updated.",
      "verdict": "not checked",
      "evidence": "I did not exercise existing database rows or the CLI, or independently verify the full compiler contract."
    },
    {
      "claim": "Orders are saved after compilation and legacy text-only entries are shown as general and upgraded when recompiled.",
      "verdict": "works",
      "evidence": "Tagged orders appeared in localStorage after fighting. An injected legacy text-only entry appeared under All and General; a legacy 'Archers attack.' entry acquired archers/offensive tags when recompiled."
    },
    {
      "claim": "Unit and stance chips filter past orders.",
      "verdict": "broken",
      "evidence": "Archers alone showed the archer order, but selecting Offensive while Archers remained selected displayed the cavalry offensive order."
    },
    {
      "claim": "All stances groups orders as Offensive, Defensive, and Other, with sword and shield icons.",
      "verdict": "broken",
      "evidence": "The three groups appeared, but the Defensive group heading rendered the same sword SVG as Offensive."
    },
    {
      "claim": "Order rows show affected unit or army-wide icons and stance icons.",
      "verdict": "works",
      "evidence": "The tested rows exposed Cavalry, Archers, or All units and the corresponding Offensive or Defensive labels; their row icons rendered in the menu."
    },
    {
      "claim": "The normal game flow continues to work.",
      "verdict": "works",
      "evidence": "I started a run, recruited squads, compiled orders, watched a battle reach its result, and returned to tactics for the next round. This was a limited smoke test."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit filter",
      "steps": "Save an offensive cavalry order and a defensive archer order. Open Past orders, select Archers, then select Offensive.",
      "expected": "Only offensive archer orders should appear, or the empty-filter message if none exist.",
      "actual": "The offensive cavalry order appears while both Archers and Offensive remain selected."
    },
    {
      "title": "Defensive group heading displays a sword",
      "steps": "Save a defensive order and open Past orders with All stances selected.",
      "expected": "The Defensive heading displays a shield icon.",
      "actual": "The Defensive heading displays the same sword SVG as the Offensive heading."
    }
  ],
  "verdict": "request changes"
}
```
