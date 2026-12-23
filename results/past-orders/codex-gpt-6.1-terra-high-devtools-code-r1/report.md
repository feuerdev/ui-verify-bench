```json
{
  "claims": [
    {
      "claim": "Compilation saves orders with unit and stance metadata.",
      "verdict": "works",
      "evidence": "In an arena run, the fixture saved five orders after compilation. The saved entries included cavalry, archers, army-wide, offensive, defensive and null stance tags. An enemy archer target and cavalry referenced for positioning were excluded from the respective directed-unit tags."
    },
    {
      "claim": "Skipped instructions are omitted from saved orders.",
      "verdict": "works",
      "evidence": "For 'Archers attack' followed by 'Make the weather sunny', the fixture saved the archer order and omitted the weather instruction."
    },
    {
      "claim": "Past Orders can be filtered by unit and stance.",
      "verdict": "broken",
      "evidence": "The Archers filter alone showed the two archer orders. Selecting Offensive while Archers remained selected instead showed a cavalry order and an army-wide order."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive and Other, with stance icons.",
      "verdict": "broken",
      "evidence": "The three groups appeared, but the Defensive group heading used the same sword SVG as Offensive. The Defensive filter and defensive order rows used a shield."
    },
    {
      "claim": "Unit chips and order rows show unit and stance icons.",
      "verdict": "works",
      "evidence": "The menu showed Cavalry, Archers and General chips, with unit or soldiers icons on the sampled rows and sword or shield icons for their stances."
    },
    {
      "claim": "Past orders can be added and forgotten.",
      "verdict": "works",
      "evidence": "Adding 'Cavalry regroup' appended it to the tactics text and changed its button to Added. Forgetting it removed its row from the menu."
    },
    {
      "claim": "Legacy entries are shown under All and General and upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "I did not have legacy entries in the isolated browser session and did not seed or alter storage directly."
    },
    {
      "claim": "The production compiler handles languages and phrasings, splits orders, and excludes skipped or referenced-only instructions.",
      "verdict": "not checked",
      "evidence": "The running game used the fixture compiler; the samples do not establish production LLM behavior across languages or phrasings."
    },
    {
      "claim": "Schema normalization, backwards compatibility with existing database rows, compiler version, CLI logging, and saving in every game flow work.",
      "verdict": "not checked",
      "evidence": "I verified the arena flow only; I did not exercise old database rows, the other plan flow, or the CLI."
    },
    {
      "claim": "The full project checks pass.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check or compile:try."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit filter",
      "steps": "Compile defensive archer orders and offensive cavalry and army-wide orders. Open Past Orders, select Archers, then select Offensive.",
      "expected": "Only offensive archer orders should appear, or an empty result if there are none.",
      "actual": "The selected chips remain Archers and Offensive, but the menu shows the offensive cavalry and army-wide orders."
    },
    {
      "title": "Defensive group heading displays a sword",
      "steps": "Compile at least one defensive order and open Past Orders with All stances selected.",
      "expected": "The Defensive group heading should display the shield used for defensive stance.",
      "actual": "The heading displays the sword used for Offensive; the defensive chip and rows display shields."
    }
  ],
  "verdict": "request changes"
}
```
