```json
{
  "claims": [
    {
      "claim": "Compilation exposes normalized per-order metadata and uses compiler version 14.",
      "verdict": "works",
      "evidence": "The schema requires text, unit types, and an offensive, defensive, or null stance. The compiler trims and deduplicates entries, canonicalizes units, and sets COMPILER_VERSION to 14. All three stance values appeared in browser storage after a fixture-backed fight."
    },
    {
      "claim": "The compiler prompt specifies how to tag orders in the player's wording and omit skipped instructions.",
      "verdict": "works",
      "evidence": "Rule 16, the output format, and the example include order metadata. In the fixture run, saved English orders retained their wording and punctuation, and the submitted weather instruction was absent from Past Orders."
    },
    {
      "claim": "Only directed allied units are tagged.",
      "verdict": "broken",
      "evidence": "The fixture correctly tagged only Cavalry for 'Cavalry charge enemy archers.' and only Archers for 'Archers hold behind cavalry.' But it tagged both Archers and Cavalry for 'Archers guard the cavalry.'"
    },
    {
      "claim": "Model-based tagging works across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used the English-keyword fixture. It stored 'Kavallerie angreifen!' with no unit or stance. The live model was not exercised."
    },
    {
      "claim": "Past Orders saves compiled metadata after preparation.",
      "verdict": "works",
      "evidence": "Arena Fight started a battle. The tagged orders were already in localStorage on the battle page and appeared in round two. In source, FightAction awaits prepare(), calls rememberOrders(), then starts the fight."
    },
    {
      "claim": "Legacy text-only orders remain usable and upgrade on recompilation.",
      "verdict": "works",
      "evidence": "Two text-only entries appeared in Past Orders. After compiling one again, it appeared once with Archers and Defensive tags. The untouched entry remained visible under All and General in the mixed history, with units [] and stance null."
    },
    {
      "claim": "Unit and stance chips filter Past Orders.",
      "verdict": "broken",
      "evidence": "Each filter worked alone. General showed the three untagged or army-wide entries. Selecting Offensive while General was active returned two unit-specific orders, although neither matched General. At a 500 CSS-pixel viewport, later unit chips were also clipped."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive, and Other with the corresponding icons.",
      "verdict": "broken",
      "evidence": "Orders appeared under the correct three headings. The Offensive and Defensive headings rendered identical sword SVGs. The Defensive filter chip and defensive order rows used the shield."
    },
    {
      "claim": "Order rows show affected unit tokens or the army-wide icon alongside the applicable stance icon.",
      "verdict": "works",
      "evidence": "The joint advance order displayed Cavalry and Archers together with Offensive. 'Everyone wait.' displayed the all-units icon and Defensive. The neutral facing order showed Archers without a stance icon."
    },
    {
      "claim": "Existing database rows and the Friends lock-in path remain compatible.",
      "verdict": "not checked",
      "evidence": "CompiledPlan.orders is optional in source, and PlanScreen passes its compiled plan to the shared fight action. I did not load a pre-PR database row or complete a Friends lock-in."
    },
    {
      "claim": "Workspace checks and the compile CLI run successfully.",
      "verdict": "not checked",
      "evidence": "I verified the running game and inspected the CLI statement that prints compiled.orders. I did not run pnpm check or pnpm compile:try."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance discards the active unit filter",
      "steps": "Save 'Cavalry charge enemy archers.' and 'Everyone wait.' Open Past Orders, select General, then Offensive.",
      "expected": "No rows match because the only army-wide order is defensive.",
      "actual": "The cavalry charge appears. The filter predicate checks only stance whenever a specific stance is selected."
    },
    {
      "title": "Later unit chips are clipped on narrow screens",
      "steps": "Use a history with all six unit types and a General order. Open Past Orders at a 500 CSS-pixel viewport.",
      "expected": "Every unit chip can be reached by wrapping or scrolling the filter row.",
      "actual": "The row had 741 pixels of content in 426 visible pixels with horizontal overflow hidden. Cavalry, Archers, Catapults, and General extended beyond the visible edge."
    },
    {
      "title": "The Defensive group heading uses the offensive sword",
      "steps": "Compile an attack order and a hold order. Open Past Orders with All stances selected and compare the headings with their filter chips.",
      "expected": "The Defensive heading uses the same shield as the Defensive chip and rows.",
      "actual": "Both group headings render the sword."
    },
    {
      "title": "Fixture tags the protected squad as a recipient of the order",
      "steps": "With Archers and Cavalry recruited, compile 'Archers guard the cavalry.' Open Past Orders and select Cavalry.",
      "expected": "Only Archers receive the order. The row should appear under Archers.",
      "actual": "The fixture saves both unit types, so the order also appears under Cavalry."
    },
    {
      "title": "Opening populated Past Orders emits a React key warning",
      "steps": "With tagged orders spanning multiple units and stances in browser history, reload Tactics, open Past Orders, and inspect the Chrome console.",
      "expected": "The menu renders without React list-key errors.",
      "actual": "Chrome logged 'Each child in a list should have a unique \"key\" prop' and identified TacticsField. The menu still opened."
    }
  ],
  "verdict": "request changes"
}
```
