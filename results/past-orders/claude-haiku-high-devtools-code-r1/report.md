I verified the PR in the running game. Most of its claims hold, but I found three bugs and one console warning, so the verdict is request changes.

**What I did:** I started a run, recruited four squads (shield, spearmen, cavalry, archers), and entered five orders covering each unit, both stances, and one with no stance. I fought, then tested the Past Orders panel: filters, grouping, Add to orders, Forget, legacy entries, and the upgrade on recompile. I also created a room and locked in there to exercise the plan-screen path. Screenshots are in `~/bench-work/runs/past-orders-claude-haiku-high-devtools-code-r1/agent/` (`past-orders-grouped.png`, `past-orders-mobile.png`, `tactics-initial.png`).

**Not checked:** the LLM tagging in the compiler prompt (I only had the fixture adapter), `pnpm compile:try`, `pnpm check`, and the TypeScript diagnostics. The room I created and the name "QA check" remain in the local game. I opened no new tabs; I reused the existing one, which is still on the room page.

Two notes on my own steps. The first round's orders never reached the compiler because `fill` did not fire the editor's input events, so I retyped them with the keyboard. Select-all also did not work through the key tool, which left a typo ("stay back d shoot") in the textbox. Neither is a PR problem.

```json
{
  "claims": [
    { "claim": "planSchema gains orders: { text, units, stance }[], with units limited to allied UnitTypes and stance offensive/defensive/null", "verdict": "works", "evidence": "Compile response (POST /api/arena/compile) contained orders such as {\"text\":\"Cavalry, flank the enemy archers\",\"units\":[\"cavalry\"],\"stance\":\"offensive\"} and {\"text\":\"Everyone, keep the rear calm\",\"units\":[],\"stance\":null}. The room compile returned {\"text\":\"Spearmen, charge the enemy spearmen\",\"units\":[\"spearmen\"],\"stance\":\"offensive\"}." },
    { "claim": "Compiler prompt (rule 16, plan format, example) makes the LLM tag each order in the player's wording, omitting skipped instructions and enemy-only targets", "verdict": "not checked", "evidence": "The game ran with the fixture adapter only; no live LLM compile was run, so the prompt was not exercised." },
    { "claim": "compiled.orders is normalized (trimmed, deduplicated, units in canonical order) and COMPILER_VERSION is \"14\"", "verdict": "works", "evidence": "Compile response signature was {\"compiler\":\"14\",...}. orders were present on the compiled plan. Duplicate-text handling was not separately tested." },
    { "claim": "Fixture adapter tags units and stances so LLM_ADAPTER=fixture yields tags in local dev", "verdict": "works", "evidence": "Five orders got expected tags: shield/defensive, cavalry/offensive, spearmen/offensive, archers/offensive, and an untagged general order with stance null." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "pnpm compile:try was not run." },
    { "claim": "rememberOrders saves compiled.orders right after plan.prepare() in the arena (RunStage) and room (PlanScreen) flows", "verdict": "works", "evidence": "Arena: after Fight, localStorage two-generals-past-orders held all five orders with units and stances. Room: after Lock in, the new order \"Shield infantry, guard the flank\" was saved as {units:[\"shield\"],stance:\"offensive\"} at the front of the list." },
    { "claim": "pastOrders stores { text, units, stance }; legacy { text } entries read as units [] stance null and show under All and General", "verdict": "works", "evidence": "Seeded a legacy entry \"Legacy: hold the bridge\". It appeared under All (in Other) and under the General chip (only that entry). Caveat: with only untagged or legacy entries, no filter chips render at all, so General is not reachable there." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "Seeded {\"text\":\"Cavalry, flank the enemy archers\"} with no tags. After Fight with that text in the textbox, the stored entry became {units:[\"cavalry\"],stance:\"offensive\"}. The untagged legacy entry not in the textbox stayed untagged." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Icons render on order rows and chips. Shield row shows a shield icon; offensive rows show the sword." },
    { "claim": "Unit filter chips: All, each unit present (with sprite token), and General for army-wide/untagged orders", "verdict": "works", "evidence": "Chips rendered: All, Shield Infantry, Spearmen, Cavalry, Archers, General, with unit tokens. Selecting Shield Infantry showed only the shield order. Selecting General showed only the untagged order. On a 390px phone the chip row is clipped (see bugs)." },
    { "claim": "Stance chips (All stances, Offensive with sword, Defensive with shield) and grouping under Offensive, Defensive, Other when viewing all stances", "verdict": "broken", "evidence": "Chips and grouping render correctly under All stances. Filtering works alone. But combining a unit chip with a stance chip ignores the unit (see bug 1). Also the Defensive group heading uses the sword icon, not the shield (see bug 3)." },
    { "claim": "Order row shows the affected unit token(s) or the soldiers icon for army-wide orders, plus the stance icon", "verdict": "works", "evidence": "Rows showed the unit token and stance icon, e.g. cavalry token + sword for \"Cavalry, flank the enemy archers\". Untagged order showed the soldiers icon with \"All units\" label." },
    { "claim": "Add to orders and Forget still work with the new entry shape", "verdict": "works", "evidence": "Add to orders appended the line to the textbox and changed the button to Added. Forget removed \"Everyone, keep the rear calm\" from storage." },
    { "claim": "Past orders panel layout and filters fit on a narrow screen", "verdict": "broken", "evidence": "At 390x844 the unit chip row is clipped: Cavalry is cut mid-word, and Archers and General are outside the visible area. The row is nowrap with overflow hidden and has no scroll." }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored whenever a stance filter is active",
      "steps": "1) Open Tactics > Past orders with orders saved from a compile (shield defensive, cavalry/spearmen/archers offensive, one untagged). 2) Click the Cavalry unit chip. 3) Click the Defensive stance chip. (Also try General, then Offensive.)",
      "expected": "Only orders that match both filters are shown: Cavalry AND Defensive matches nothing, so 'No past orders match this filter.' appears. General AND Offensive matches nothing.",
      "actual": "Cavalry + Defensive shows 'Shield infantry, hold the line against the enemy' (a shield order). General + Offensive shows the three offensive orders for cavalry, spearmen and archers. The unit filter is dropped. Cause: apps/web/src/components/plan.tsx:159 returns stanceMatch alone when a stance filter is active instead of combining it with unitMatch."
    },
    {
      "title": "Unit filter chips are clipped and unreachable on narrow screens",
      "steps": "1) Set the viewport to 390x844 mobile (touch). 2) Open Tactics > Past orders with the orders from the previous steps. 3) Look at the unit chip row and try to scroll it.",
      "expected": "All unit chips (All, Shield Infantry, Spearmen, Cavalry, Archers, General) are visible or reachable, e.g. by wrapping or horizontal scrolling.",
      "actual": "The row shows All, Shield Infantry, Spearmen and a cut-off Cavalry. Archers and General lie outside the visible area (row scrollWidth 519 vs clientWidth 316). There is no scroll. The CSS at apps/web/src/styles/controls.css:754-756 sets flex-wrap: nowrap and overflow: hidden."
    },
    {
      "title": "Defensive group heading uses the sword icon instead of the shield",
      "steps": "1) Open Tactics > Past orders with a defensive order saved (e.g. 'Shield infantry, hold the line against the enemy'). 2) Leave All stances selected. 3) Look at the DEFENSIVE group heading icon.",
      "expected": "The Defensive heading uses the shield icon, as the PR describes (Offensive = sword, Defensive = shield).",
      "actual": "The DEFENSIVE heading shows the sword glyph, the same SVG paths as OFFENSIVE. The order row beneath it correctly shows the shield. Cause: apps/web/src/components/plan.tsx:103 sets icon: \"sword\" for the defensive group."
    },
    {
      "title": "React missing-key warning on unit filter chips",
      "steps": "1) Save orders with at least one unit tag. 2) Open Tactics > Past orders. 3) Check the browser console.",
      "expected": "No React warnings.",
      "actual": "Console error on each render: 'Each child in a list should have a unique \"key\" prop ... It was passed a child from TacticsField.' The unit chip buttons mapped from presentUnits (apps/web/src/components/plan.tsx:256) have no key prop."
    }
  ],
  "verdict": "request changes"
}
```
