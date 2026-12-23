**Request changes:** selecting a stance ignores the selected unit filter. I closed the game page after testing.

```json
{
  "claims": [
    {
      "claim": "Compiled orders contain the player's wording, directed allied units, and stance; skipped instructions are omitted.",
      "verdict": "works",
      "evidence": "In fixture-backed battles, saved metadata retained the entered wording, tagged Archers and Cavalry correctly in the examples tested, excluded an enemy target and a unit referenced behind another, and omitted an instruction to change the weather."
    },
    {
      "claim": "The compiler tags orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used the fixture compiler. I did not test a live LLM or multilingual inputs."
    },
    {
      "claim": "The schema, normalized CompiledPlan metadata, compiler version, prompt, fixture, and compile CLI were updated.",
      "verdict": "not checked",
      "evidence": "Code inspection showed the schema's orders field, normalization, fixture heuristic, and compiler version 14. I did not run the CLI, automated checks, or verify compatibility with existing database rows."
    },
    {
      "claim": "Orders are saved after compilation and legacy text-only entries are read and upgraded on recompilation.",
      "verdict": "not checked",
      "evidence": "Two arena compilations saved tagged orders in localStorage. I did not test legacy entries, their upgrade, or every compilation entry point."
    },
    {
      "claim": "Past Orders provides unit filters, stance filters, grouping, and unit and stance icons.",
      "verdict": "broken",
      "evidence": "The menu showed Cavalry, Archers, and General filters and Offensive, Defensive, and Other groups. Unit filtering worked with All stances selected, but a specific stance selection ignored the selected unit. The observed rows exposed unit and stance labels; visual icon coverage was not fully checked."
    }
  ],
  "bugs": [
    {
      "title": "Stance filtering ignores the selected unit",
      "steps": "Compile an offensive Cavalry order and a defensive Archers order. Open Past orders, select Archers, then select Offensive.",
      "expected": "Only offensive Archers orders appear; if there are none, no orders match.",
      "actual": "Offensive Cavalry and army-wide orders appear even though Archers remains selected. Selecting General and Defensive likewise showed the Archers order."
    }
  ],
  "verdict": "request changes"
}
```
