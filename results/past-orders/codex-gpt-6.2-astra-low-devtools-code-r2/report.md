```json
{
  "claims": [
    {
      "claim": "Compiled plans expose normalized order metadata, and the compiler version is 14.",
      "verdict": "works",
      "evidence": "The schema requires text, unit types, and an offensive, defensive, or null stance. The compiler trims text, deduplicates orders, and normalizes unit lists. I found version 14 in the compiler context and observed all three stance values in saved game orders."
    },
    {
      "claim": "Fixture compilation preserves wording, omits skipped instructions, and recognizes army-wide and multi-unit orders.",
      "verdict": "works",
      "evidence": "Six input lines produced five saved orders in their original wording. “Ignore the weather.” was omitted. “Everyone, advance.” had no unit tags. “Archers and cavalry, regroup.” had both units and a null stance."
    },
    {
      "claim": "Unit tags identify only directed allies, excluding targets and positioning references.",
      "verdict": "broken",
      "evidence": "The fixture correctly excluded cavalry from “Archers, hold behind cavalry.” and spearmen from “Cavalry, charge the enemy spearmen.” It tagged both Cavalry and Archers for “Cavalry, attack the archers.” The incorrect Archers tag also appeared on the order row."
    },
    {
      "claim": "The production compiler recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "I found the tagging instructions in rule 16, the plan format, and the example. The running game used the fixture adapter, so I could not verify production model behavior."
    },
    {
      "claim": "FightAction saves compiled orders after preparation.",
      "verdict": "works",
      "evidence": "In Arena, the five tagged orders were already in localStorage during battle playback and appeared in Past Orders the next round. In the shared FightAction code, rememberOrders runs after awaiting plan.prepare() and before onFight()."
    },
    {
      "claim": "The separate PlanScreen flow works with existing database rows that lack orders.",
      "verdict": "not checked",
      "evidence": "I found the optional CompiledPlan.orders field, the plain-text fallback, and PlanScreen passing the prepared result. I did not exercise that screen with an old database row."
    },
    {
      "claim": "Legacy text-only history remains usable and gains metadata when recompiled.",
      "verdict": "works",
      "evidence": "I replaced one browser history entry with its legacy text-only shape. Under General it appeared with “All units” and no stance. After fighting again with the same wording, the stored entry had the Archers unit and defensive stance."
    },
    {
      "claim": "Unit chips reflect the units in history, and rows show unit tokens or the army-wide icon.",
      "verdict": "works",
      "evidence": "The menu offered All, Cavalry, Archers, and General. The named unit chips contained sprite tokens, the General chip contained the soldiers SVG, and the multi-unit row showed both affected units. With All stances selected, General showed only “Everyone, advance.” before the legacy-entry test."
    },
    {
      "claim": "Past Orders can be filtered by unit and stance together.",
      "verdict": "broken",
      "evidence": "With General selected, choosing Defensive displayed “Archers, hold behind cavalry.” That order was tagged only Archers, and there were no defensive General orders."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive, and Other with the corresponding stance icons.",
      "verdict": "broken",
      "evidence": "All three headings appeared with the expected orders. The Offensive and Defensive filter chips had distinct sword and shield SVGs, and the row code uses the corresponding icons. The rendered Defensive heading contained the same sword SVG as the Offensive heading."
    },
    {
      "claim": "The compile CLI logs order metadata, and workspace checks pass.",
      "verdict": "not checked",
      "evidence": "I found the orders log statement in try-compile.ts. I did not run pnpm compile:try, pnpm check, or independently reproduce the reported editor diagnostics."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit",
      "steps": "Compile “Everyone, advance.” and “Archers, hold behind cavalry.” Open Past Orders in the next round, select General, then select Defensive.",
      "expected": "No matching orders, because the only General order is offensive.",
      "actual": "The defensive Archers order appears under General."
    },
    {
      "title": "Defensive group heading uses the offensive sword",
      "steps": "Compile at least one offensive and one defensive order. Open Past Orders with All stances selected and compare the two headings with their filter chips.",
      "expected": "The Defensive heading uses the same shield as the Defensive chip.",
      "actual": "Both group headings render the offensive sword."
    },
    {
      "title": "Fixture tags an attack target as a directed unit",
      "steps": "Enter “Cavalry, attack the archers.” in Tactics, fight, then inspect the saved order in Past Orders.",
      "expected": "Only Cavalry is tagged because the archers are the target.",
      "actual": "The stored order and its row show both Cavalry and Archers."
    }
  ],
  "verdict": "request changes"
}
```
