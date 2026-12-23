**Request changes:** selecting a stance ignores the selected unit filter, and the Defensive group heading displays a sword. When only general orders remain, the unit filter chips also disappear.

The isolated test page was closed. I did not run `pnpm check` or `pnpm compile:try`, test a real LLM, or modify existing storage to simulate legacy entries.

```json
{
  "claims": [
    {
      "claim": "Compiled orders carry text, directed allied units, and stance metadata.",
      "verdict": "works",
      "evidence": "In the fixture-backed game, four submitted lines were saved with their text and expected tags for the tested examples: archers holding behind cavalry, cavalry charging enemy archers, everyone advancing, and archers regrouping. The positioning reference and enemy target were excluded from unit tags."
    },
    {
      "claim": "The compiler recognizes orders across languages and phrasings and omits skipped instructions.",
      "verdict": "not checked",
      "evidence": "The running game used fixtures. I did not test a real LLM, multilingual instructions, or skipped instructions."
    },
    {
      "claim": "The schema, normalization, optional backwards-compatible CompiledPlan field, compiler version, prompt, and CLI logging are updated.",
      "verdict": "not checked",
      "evidence": "The commit contains these changes, but I did not run schema, compatibility, compiler, or CLI checks."
    },
    {
      "claim": "Compiled orders are saved after preparation and persist in localStorage.",
      "verdict": "works",
      "evidence": "After fighting in an arena run, the four compiled orders appeared in Past Orders and in localStorage. A remaining order was still present after reloading the page. I did not separately exercise the other preparation paths."
    },
    {
      "claim": "Legacy text-only orders appear under All and General and are upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "I did not introduce legacy storage entries or test their recompilation."
    },
    {
      "claim": "Unit and stance chips filter past orders.",
      "verdict": "broken",
      "evidence": "Archers alone showed the two archer orders, but selecting Offensive as well showed cavalry and army-wide orders. When only an army-wide order remained, the All and General unit chips were absent."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive, and Other with stance icons.",
      "verdict": "broken",
      "evidence": "All three groups appeared for the test orders, but the Defensive heading contained the same sword SVG as the Offensive heading."
    },
    {
      "claim": "Order rows show affected unit or army-wide icons and stance icons.",
      "verdict": "works",
      "evidence": "The tested rows exposed Archers, Cavalry, and All units labels alongside Offensive or Defensive labels as appropriate; the row markup uses the corresponding unit and stance icons."
    },
    {
      "claim": "Past orders can be reused and forgotten.",
      "verdict": "works",
      "evidence": "Add to orders appended an archer order to the tactics text, and Forget removed a different order from the menu."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the unit filter",
      "steps": "Compile an offensive cavalry order, an offensive army-wide order, and a defensive archer order. Open Past Orders, select Archers, then select Offensive.",
      "expected": "Only offensive archer orders appear, or an empty result if there are none.",
      "actual": "The cavalry and army-wide offensive orders appear while Archers remains selected."
    },
    {
      "title": "Defensive group heading displays a sword",
      "steps": "Compile a defensive order and open Past Orders with All stances selected.",
      "expected": "The Defensive group heading displays the shield icon.",
      "actual": "The Defensive heading displays the same sword SVG as the Offensive heading."
    },
    {
      "title": "General unit filter disappears when all saved orders are general",
      "steps": "Save an army-wide order and at least one unit-specific order, open Past Orders, then forget all unit-specific orders.",
      "expected": "The All and General unit chips remain available for the army-wide order.",
      "actual": "The unit filter row disappears, leaving only the stance filters."
    }
  ],
  "verdict": "request changes"
}
```
