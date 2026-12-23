The pull request does not fully work. The unit filter is ignored whenever a stance filter is active, and the Defensive group heading shows the sword icon. The compile-and-save path, legacy upgrade, chips, grouping and row icons all worked in the running game.

I seeded Past Orders in localStorage and played a few rounds of a fixture run to test this. I also saved one screenshot to `~/bench-work/runs/past-orders-claude-haiku-medium-playwright-mcp-firefox-code-r1/agent/past-orders.png`. Both pages are closed.

**Bugs found**
1. **Unit filter ignored when a stance is active.** In `apps/web/src/components/plan.tsx`, the `visible` filter returns `stanceMatch` alone once a stance is selected, so the unit chip has no effect. With Cavalry + Defensive selected, the list showed "Archers kite back" and "Spearmen guard the center". Expected: "No past orders match this filter."
2. **Defensive group heading uses the sword icon.** `groupByStance` sets `icon: "sword"` for the Defensive group. The heading's SVG matches the Offensive one, while the row tags correctly use the shield. The screenshot shows a sword next to "DEFENSIVE".
3. **Missing React keys on unit chips** (minor). The chip `map` in `TacticsField` has no `key`, so the console logs "Each child in a list should have a unique key" each time the panel renders.

**Not checked:** the LLM prompt changes, `COMPILER_VERSION`, the optional `orders` field on `CompiledPlan`, `try-compile` logging, the PlanScreen and RunStage save paths, and the Forget button. Only the fixture adapter was exercised, so the real compiler's tagging is unverified. I also did not run `pnpm check`.

```json
{
  "claims": [
    { "claim": "Compiled plan carries per-order metadata (text, units, stance) and the fixture heuristic produces unit and stance tags under LLM_ADAPTER=fixture", "verdict": "works", "evidence": "After Fight on the tactics step, localStorage held entries such as {text:'Cavalry flank the enemy archers', units:['cavalry'], stance:'offensive'} and {text:'Spearmen hold the center', units:['spearmen'], stance:'defensive'}. The 'archers' word after 'enemy' was excluded from units, as the fixture's lead-split logic intends." },
    { "claim": "Compiler prompt (rule 16, plan format, example) makes the LLM tag orders in the player's wording across languages, omitting skipped and enemy-only orders", "verdict": "not checked", "evidence": "Only the fixture adapter was run; no real LLM compile was performed." },
    { "claim": "orders is optional on CompiledPlan for backwards compatibility with existing DB rows; COMPILER_VERSION bumped to 14", "verdict": "not checked", "evidence": "Not exercised against legacy DB rows or inspected at runtime." },
    { "claim": "pnpm compile:try logs orders", "verdict": "not checked", "evidence": "CLI was not run." },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "Clicking Fight on the tactics step (FightAction path) wrote tagged entries to localStorage before the battle page loaded. PlanScreen and RunStage paths were not exercised." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded {text:'Shields hold the ridge'} appeared under 'Other' in All view and under the General chip." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "After recompiling 'Shields hold the ridge', localStorage changed it to units:['shield'], stance:'defensive'." },
    { "claim": "Unit filter chips: All, each unit type present in past orders with its sprite token, and General for army-wide/untagged orders", "verdict": "works", "evidence": "Chips rendered All, Shield Infantry, Spearmen, Cavalry, Archers, General (only units present in the data). Cavalry chip showed 'Cavalry charge the flank' and 'Shields and cavalry push'. General showed 'Everyone attack!', 'Shields hold the ridge', 'Wait for the enemy'. Token images render in the screenshot." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips rendered; Offensive filter showed only offensive orders; Defensive filter showed only defensive orders when used alone. Sword and shield icons appear in the chips in the screenshot." },
    { "claim": "Stance grouping under All stances into Offensive, Defensive, and Other", "verdict": "works", "evidence": "Headings Offensive, Defensive, and Other appeared with correct membership; Other contained stance-null orders. Empty groups are hidden." },
    { "claim": "Defensive group uses the sword/shield stance icon consistently", "verdict": "broken", "evidence": "The 'Defensive' group heading contains the same sword SVG as 'Offensive' (verified in DOM and screenshot), while the row tags show the shield." },
    { "claim": "Order rows show affected unit token(s) or soldiers icon for army-wide orders, plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed tokens (e.g. shield + cavalry for 'Shields and cavalry push'), a soldiers icon for 'Everyone attack!' and 'All units', and sword/shield tags with titles and sr-only labels." },
    { "claim": "Unit and stance filters work together", "verdict": "broken", "evidence": "Cavalry chip + Defensive chip showed 'Archers kite back' and 'Spearmen guard the center' instead of an empty state." },
    { "claim": "Add to orders and Forget buttons on past order rows", "verdict": "not checked", "evidence": "Add was not clicked; the 'Added' state appeared for orders already in the textarea. Forget was not clicked." }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored when a stance filter is active",
      "steps": "Seed localStorage 'two-generals-past-orders' with a cavalry defensive order and an archers defensive order, start a run, buy a squad, open Tactics > Past orders, click the Cavalry unit chip, then click the Defensive stance chip.",
      "expected": "Only defensive orders tagged cavalry are shown; with none, 'No past orders match this filter.' is displayed.",
      "actual": "'Archers kite back' and 'Spearmen guard the center' are shown. The unit filter has no effect once a stance is selected. Cause: in apps/web/src/components/plan.tsx, the visible filter returns `activeStance === \"all\" ? unitMatch : stanceMatch`, dropping unitMatch when a stance is active."
    },
    {
      "title": "Defensive group heading shows the sword icon instead of the shield",
      "steps": "Seed past orders with at least one stance 'defensive' entry, open Tactics > Past orders with All stances selected, and inspect the 'Defensive' group heading icon.",
      "expected": "The Defensive heading uses the shield icon, matching the Defensive stance chip and row tags.",
      "actual": "The heading uses the sword SVG (same as Offensive). Cause: in apps/web/src/components/plan.tsx, groupByStance sets { id: \"defensive\", icon: \"sword\" }."
    },
    {
      "title": "Missing React key on unit filter chips (console error)",
      "steps": "Open Tactics > Past orders with past orders containing two or more unit types.",
      "expected": "No React key warnings in the console.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop ... It was passed a child from TacticsField.' The unit chip map in plan.tsx has no key prop."
    }
  ],
  "verdict": "request changes"
}
```
