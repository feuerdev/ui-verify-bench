```json
{
  "claims": [
    {
      "claim": "The plan schema and compiled response expose order text, units, and stance. The compiler version is 14.",
      "verdict": "works",
      "evidence": "The commit defines the order schema and normalizes orders into CompiledPlan. The game's compile response included orders and a compiler signature with version 14. Live compilations produced offensive, defensive, and null stances."
    },
    {
      "claim": "The production compiler prompt preserves player wording, splits distinct orders, omits skipped instructions, and tags only directed allies across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The commit includes rule 16, an updated JSON format, and a tagged example. The running game used the fixture adapter, so I could not verify how the production model follows those instructions."
    },
    {
      "claim": "Existing database rows without compiled orders remain compatible.",
      "verdict": "not checked",
      "evidence": "CompiledPlan declares orders optional. I did not load a pre-existing database row without the field."
    },
    {
      "claim": "The fixture adapter produces unit and stance metadata.",
      "verdict": "works",
      "evidence": "Arena saved five fixture-tagged lines with the original wording, including a two-unit order, an army-wide order with an empty unit list, and an order with null stance. The weather line was omitted."
    },
    {
      "claim": "Unit tags exclude enemy targets and allies referenced only for positioning.",
      "verdict": "broken",
      "evidence": "The fixture correctly tagged only Cavalry in “Cavalry charge enemy archers.” and only Archers in “Archers hold behind shields.” It tagged both Cavalry and Archers in “Cavalry charge the archers.” even though the duel army contained only Cavalry."
    },
    {
      "claim": "Arena Fight and the duel PlanScreen save compiled orders after preparation.",
      "verdict": "works",
      "evidence": "Arena Fight saved tagged entries by the time the battle opened. Duel Lock in saved new tagged entries while the room was still waiting for a friend. The shared FightAction calls rememberOrders after awaiting prepare and before calling onFight."
    },
    {
      "claim": "Legacy text-only orders remain usable and acquire tags when recompiled.",
      "verdict": "works",
      "evidence": "With an in-memory text-only storage entry, Past Orders showed the saved line with the All units icon and no stance. Recompiling produced one entry for the same text, tagged Archers and Defensive."
    },
    {
      "claim": "The unit filter offers All, the unit types present in history, and General for army-wide or untagged orders.",
      "verdict": "broken",
      "evidence": "With mixed history and All stances selected, Archers showed only Archer orders and General showed only the army-wide order. With text-only legacy history, the menu showed the row but rendered neither All nor General."
    },
    {
      "claim": "Offensive and Defensive stance filters narrow the Past Orders list.",
      "verdict": "broken",
      "evidence": "Archers and Offensive both appeared pressed, but the menu showed two offensive orders for other units. General and Defensive likewise showed an Archer-only defensive order alongside the army-wide order."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive, and Other with stance icons.",
      "verdict": "broken",
      "evidence": "All three groups appeared with the expected rows. The Defensive heading used the same sword SVG as Offensive, while the Defensive chip and rows used the shield."
    },
    {
      "claim": "Unit chips and order rows show the appropriate unit and stance icons.",
      "verdict": "works",
      "evidence": "Unit chips used distinct positions in the sprite sheet. The two-unit row showed both unit tokens, the army-wide row showed the soldiers icon, and offensive and defensive rows used the sword and shield respectively."
    },
    {
      "claim": "Existing Past Orders reuse and removal still work.",
      "verdict": "works",
      "evidence": "Add to orders copied the saved line into the duel tactics editor and became disabled as Added. Forget removed another line from browser storage."
    },
    {
      "claim": "The compile CLI logs order metadata.",
      "verdict": "works",
      "evidence": "The commit adds an orders log to try-compile.ts. I did not execute pnpm compile:try."
    },
    {
      "claim": "Workspace diagnostics and pnpm check.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check or reproduce the reported VS Code diagnostics. I verified the already-running game and closed the test tab."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance bypasses the selected unit filter",
      "steps": "Save a neutral or defensive Archer order and an offensive Cavalry order. Open Past Orders, select Archers, then select Offensive.",
      "expected": "The list shows only orders matching both selected filters. With no offensive Archer orders, it shows the empty state.",
      "actual": "Archers stays pressed while offensive Cavalry orders appear."
    },
    {
      "title": "Defensive group heading shows a sword",
      "steps": "Save a defensive order and open Past Orders with All stances selected.",
      "expected": "The Defensive heading uses the shield shown on the Defensive chip and row.",
      "actual": "The Defensive heading uses the sword shown on the Offensive heading."
    },
    {
      "title": "The fixture tags an enemy target as an allied unit",
      "steps": "In a fixture-backed duel with only Cavalry recruited, enter “Cavalry charge the archers.” and select Lock in. Inspect the saved order.",
      "expected": "The order is offensive and tagged only Cavalry.",
      "actual": "The order is tagged Cavalry and Archers."
    },
    {
      "title": "Legacy-only history omits the All and General chips",
      "steps": "Open Past Orders with browser history containing only a legacy text-only entry.",
      "expected": "All and General are available, and both include the legacy order.",
      "actual": "The order appears with the All units icon, but neither chip is rendered."
    },
    {
      "title": "Unit chips trigger a React missing-key warning",
      "steps": "Save an order tagged with a unit, open Past Orders, and inspect the DevTools console.",
      "expected": "Opening the menu produces no React list-key warning.",
      "actual": "React reports that a list child in TacticsField lacks a unique key. The unit-chip buttons are mapped without keys in the commit."
    }
  ],
  "verdict": "request changes"
}
```
