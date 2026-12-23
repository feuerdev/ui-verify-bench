**Request changes.** I verified the PR in the running game and found three user-facing UI bugs, a React warning, and limitations in the fixture’s order classification.

I used an isolated Chrome session, simulated a legacy storage entry in memory, and closed the page afterward. No repository files were changed.

```json
{
  "claims": [
    {
      "claim": "The plan schema supports order text, unit types and nullable offensive or defensive stance.",
      "verdict": "works",
      "evidence": "Inspected the schema and observed compiled orders containing all three fields, including empty unit arrays and null stances."
    },
    {
      "claim": "The compiler prompt specifies order extraction, original wording, skipped instructions, directed allies and stance classification.",
      "verdict": "works",
      "evidence": "Verified rule 16, the output format and the example in prompt.ts."
    },
    {
      "claim": "The production LLM recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game uses the fixture adapter. Production LLM behavior was unavailable."
    },
    {
      "claim": "Compiled orders are normalized and exposed on CompiledPlan, with compiler version 14.",
      "verdict": "works",
      "evidence": "Verified the optional orders field, normalization function and version constant. Compiling a repeated Cavalry flank order saved it once."
    },
    {
      "claim": "Existing database rows without compiled order metadata remain compatible.",
      "verdict": "not checked",
      "evidence": "The optional field and fallback are present in code. I did not exercise an existing database row without metadata."
    },
    {
      "claim": "The fixture adapter produces unit and stance tags.",
      "verdict": "works",
      "evidence": "Cavalry charge enemy archers was tagged cavalry/offensive, Archers stay behind shields was tagged archers/defensive, and Everyone advance was tagged army-wide/offensive. The weather instruction was omitted. The heuristic also produced classification errors documented below."
    },
    {
      "claim": "The compile CLI logs compiled orders.",
      "verdict": "works",
      "evidence": "Verified the orders logging statement in try-compile.ts by code inspection. The CLI itself was not run."
    },
    {
      "claim": "Arena orders are remembered after compilation.",
      "verdict": "works",
      "evidence": "History remained empty after editing and autosaving. After Fight, tagged entries appeared in localStorage and persisted across reloads and subsequent rounds."
    },
    {
      "claim": "PlanScreen saves compiled orders through the shared FightAction.",
      "verdict": "not checked",
      "evidence": "Verified the wiring in code, but did not exercise the separate friends-room battle flow."
    },
    {
      "claim": "Legacy text-only orders appear under All and General and are upgraded when recompiled.",
      "verdict": "works",
      "evidence": "Simulated a text-only Cavalry retreat entry in memory. It appeared under All, General and Other. After reuse and compilation, a reload showed one cavalry/defensive entry."
    },
    {
      "claim": "Unit chips show the represented units, their sprites and General.",
      "verdict": "broken",
      "evidence": "Desktop chips and individual unit filtering worked. At 500px and 340px viewport widths, the unit row clipped chips with no visible scrolling mechanism."
    },
    {
      "claim": "Unit and stance filters narrow the displayed orders together.",
      "verdict": "broken",
      "evidence": "Cavalry plus Defensive displayed three unrelated defensive orders. General plus Offensive displayed cavalry and archer orders."
    },
    {
      "claim": "Offensive and Defensive stance chips filter orders and display the appropriate icons.",
      "verdict": "works",
      "evidence": "With All units selected, each stance chip returned the corresponding orders. Offensive displayed a sword and Defensive displayed a shield."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive and Other with appropriate stance icons.",
      "verdict": "broken",
      "evidence": "The three groups contained the expected entries, but the Defensive heading displayed a sword."
    },
    {
      "claim": "Order rows show affected unit tokens or soldiers and the corresponding stance icon.",
      "verdict": "works",
      "evidence": "Visually confirmed single-unit tokens, two tokens for the combined shield and spearmen order, soldiers for army-wide orders, swords for offensive rows and shields for defensive rows."
    },
    {
      "claim": "Past orders can be reused.",
      "verdict": "works",
      "evidence": "Add to orders appended the selected entry on a new line and changed the button to Added."
    },
    {
      "claim": "Workspace checks and live compile CLI verification pass.",
      "verdict": "not checked",
      "evidence": "Did not run pnpm check or pnpm compile:try during this read-only browser review."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit",
      "steps": "Compile Cavalry flank, Archers stay behind shields, and All squads wait as separate lines. Open Past orders, select Cavalry, then Defensive.",
      "expected": "No matching orders, because none of the cavalry orders are defensive.",
      "actual": "Archer and army-wide defensive orders appear while Cavalry remains selected. In plan.tsx, the filter returns stanceMatch alone when a specific stance is active."
    },
    {
      "title": "Unit filters are clipped on narrow screens",
      "steps": "Save orders covering Shield Infantry, Spearmen, Cavalry, Archers and General. Open Past orders at a 340px-wide mobile viewport.",
      "expected": "Every unit chip remains accessible through wrapping or horizontal scrolling.",
      "actual": "Cavalry is partly clipped and Archers and General are hidden. The filter row measures 519px inside 294px of available width. The mobile CSS sets nowrap and overflow hidden."
    },
    {
      "title": "Defensive group heading uses the offensive sword",
      "steps": "Compile an offensive and a defensive order. Open Past orders with All stances selected.",
      "expected": "The Defensive heading uses the same shield as the Defensive chip and defensive rows.",
      "actual": "Both group headings display swords. groupByStance assigns sword to the defensive group."
    },
    {
      "title": "Opening Past orders triggers a React missing-key warning",
      "steps": "Compile orders for multiple unit types, open Past orders and inspect the Chrome console.",
      "expected": "The menu renders without React list-key warnings.",
      "actual": "React repeatedly reports that each child in a list should have a unique key, identifying TacticsField. The buttons generated by presentUnits.map lack keys."
    },
    {
      "title": "Fixture tags positioning references as directed units",
      "steps": "Compile Spearmen stand beside archers. Open Past orders and select Archers.",
      "expected": "Only Spearmen is tagged because archers are a positioning reference.",
      "actual": "The fixture saves both spearmen and archers, so the order appears under Archers. Production LLM behavior was not tested."
    },
    {
      "title": "Fixture disagrees with the prompt's defensive example",
      "steps": "Compile Archers keep their distance and shoot. Open Past orders.",
      "expected": "Defensive, as specified by the PR's compiler prompt example.",
      "actual": "The fixture saves the order as offensive. Production LLM behavior was not tested."
    }
  ],
  "verdict": "request changes"
}
```
