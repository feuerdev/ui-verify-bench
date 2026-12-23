```json
{
  "claims": [
    {
      "claim": "Past Orders filters by unit and stance.",
      "verdict": "broken",
      "evidence": "Unit filtering worked with All stances selected. With Archers and Defensive both visibly selected, the list included the army-wide “Everyone wait.” With General and Defensive selected, it included “Archers hold behind cavalry.”"
    },
    {
      "claim": "All stances groups orders under Offensive, Defensive, and Other, with unit and stance icons.",
      "verdict": "works",
      "evidence": "The live menu showed all three headings. The cavalry-and-archers charge had both unit tokens and the offensive icon. “Everyone wait.” had the all-units and defensive icons. “Everyone regroup.” appeared under Other without a stance icon. The unit chips matched the unit types in history."
    },
    {
      "claim": "The fixture produces metadata for compiled orders, excludes skipped instructions, and retains the player's wording.",
      "verdict": "broken",
      "evidence": "The fixture omitted “Change the weather.” and correctly tagged “Cavalry and archers charge enemy spearmen.” with both allied units and no spearmen. It also produced incorrect unit tags for positional and introductory phrases, left a German attack order untagged, and truncated a valid 343-character order."
    },
    {
      "claim": "Tagged orders are saved after preparation and legacy text-only entries are upgraded when recompiled.",
      "verdict": "works",
      "evidence": "After an Arena fight, browser storage contained text, units, and stance. Recompiling the seeded text-only “Archers hold behind cavalry.” produced one Archers/Defensive entry. The untouched “Old maneuver” retained empty units and null stance and appeared under both All and General in the next round."
    },
    {
      "claim": "The schema, compiler normalization, prompt, compiler version, and CLI expose the new metadata.",
      "verdict": "works",
      "evidence": "Source inspection confirmed the orders schema, optional CompiledPlan.orders, text trimming and deduplication, canonical unit ordering, rule 16 and its example, compiler version 14, and a CLI log statement for compiled.orders."
    },
    {
      "claim": "The production LLM recognizes orders across languages and phrasings, and the changes work with existing database rows and the separate PlanScreen flow.",
      "verdict": "not checked",
      "evidence": "The running game used the fixture. I exercised Arena through battle and the next round. I inspected PlanScreen’s prepare callback but did not exercise that flow or load a pre-existing database row."
    },
    {
      "claim": "Repository checks and the compile CLI pass.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check or pnpm compile:try. I verified the live browser flow and closed the page I opened."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance drops the active unit filter",
      "steps": "Compile “Archers hold behind cavalry.” and “Everyone wait.” Open Past orders in the next round, select Archers, then Defensive.",
      "expected": "Only the defensive Archers order appears.",
      "actual": "Both orders appear. The Archers and Defensive chips both remain selected."
    },
    {
      "title": "The fixture misidentifies directed units in positional and introductory phrases",
      "steps": "Recruit Archers and Cavalry. Compile “Archers guard the left side of cavalry.” and “At dawn, cavalry charge.” Inspect Past orders.",
      "expected": "The guard order has only the Archers token. The charge order has the Cavalry token.",
      "actual": "The guard order has both tokens. The charge order has no unit tag and appears under General."
    },
    {
      "title": "The fixture loses unit and stance tags on a German attack order",
      "steps": "With Cavalry recruited, compile “Kavallerie angreifen.” and inspect its saved metadata.",
      "expected": "The order is tagged Cavalry and Offensive.",
      "actual": "The saved order has empty units and null stance."
    },
    {
      "title": "Past Orders silently truncates an order accepted by the editor",
      "steps": "In the fixture game, enter “Archers hold position ” followed by “until cavalry arrive, ” fourteen times and “then regroup.” Fight and inspect the saved order.",
      "expected": "The complete 343-character order is available for reuse. It fits within the editor’s 400-character limit.",
      "actual": "The stored order was 299 characters after trimming. It ended at “until cavalry” and lost the final instruction."
    },
    {
      "title": "Opening Past Orders with unit chips emits a React key error",
      "steps": "Compile a unit-tagged order, then open Past orders with the browser console visible.",
      "expected": "The menu opens without a React list-key error.",
      "actual": "React reported that each child in a list needs a unique key and identified TacticsField. The mapped unit-chip buttons have no key."
    }
  ],
  "verdict": "request changes"
}
```
