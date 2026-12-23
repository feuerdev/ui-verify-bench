I recommend requesting changes. Tagged orders are saved after compiling and the Past Orders panel mostly works, but I found three bugs in the game and one console error.

**Bugs**
1. **The two filters don't combine.** If you pick a stance, the unit filter is ignored, even though both chips still look selected. With Archers + Offensive, the list showed the Archers, Cavalry and "Everyone" offensive orders. With Cavalry + Defensive, it showed "Spearmen guard the archers." The cause is in `plan.tsx`: the filter returns `activeStance === "all" ? unitMatch : stanceMatch` instead of requiring both to match.
2. **The Defensive heading shows a sword icon.** `groupByStance` gives the defensive group `icon: "sword"`. In the screenshot, the DEFENSIVE heading has a sword while the order rows below it have shields.
3. **Unit chips are cut off on mobile.** At 390px wide, the chip row is 316px but its content is 741px, and it is set to `overflow: hidden` with no wrapping. Cavalry, Archers, Catapults and General sit off-screen and can't be tapped or scrolled to.
4. **React console error:** "Each child in a list should have a unique key prop… passed a child from TacticsField". The unit chips in `presentUnits.map` have no `key`.

**Smaller observations (not counted as bugs)**
- When every saved order is in the old format, no filter chips appear at all, so there is no "General" chip to see, despite the PR's wording.
- The test-mode compiler (the fixture) tags allies mentioned only for position, such as archers in "Spearmen guard the archers." This is test-only tagging; the real prompt tells the model to leave those out.
- Orders are now saved before the fight starts, so they are kept even if starting the fight fails afterwards. Before this change they were saved only after it succeeded.

**What I didn't check:** the real model's tagging (only the fixture was used), the `COMPILER_VERSION` bump, `try-compile` logging, the claim that the preview reported 0 TypeScript errors, and `pnpm check`. I only read the schema change; I didn't test it against the server.

I closed the browser. Two screenshots are saved: `agent/past.png` (desktop) and `agent/mobile.png` (mobile).

```json
{
  "claims": [
    { "claim": "planSchema extended with orders {text, units, stance}; compiler normalizes and exposes orders on CompiledPlan", "verdict": "works", "evidence": "After Fight (arena) and Lock in (friend room), localStorage held {text, units, stance} entries from the fixture compile, e.g. {text:'Cavalry flank the enemy archers.', units:['cavalry'], stance:'offensive'}." },
    { "claim": "Compiler prompt rule 16 makes the LLM tag orders correctly across languages, excluding enemy targets and positional allies", "verdict": "not checked", "evidence": "Only the fixture adapter runs; the real model was not exercised. I read the prompt diff only." },
    { "claim": "COMPILER_VERSION bumped to 14; orders optional for existing DB rows", "verdict": "not checked", "evidence": "Seen in the diff; old cached rows were not tested." },
    { "claim": "Fixture adapter produces unit and stance tags for local development", "verdict": "works", "evidence": "Tags were produced (archers/cavalry/spearmen/catapult/shield, offensive/defensive/null). The heuristic also tags allies mentioned only for position, e.g. 'Spearmen guard the archers.' -> [spearmen, archers]." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "rememberOrders runs right after plan.prepare() and saves compiled.orders (FightAction, PlanScreen, RunStage)", "verdict": "works", "evidence": "Arena Fight and friend-room Lock in both wrote the tagged orders to localStorage." },
    { "claim": "Legacy {text} entries are read as units [], stance null and upgraded when recompiled", "verdict": "works", "evidence": "Seeded 3 legacy entries: all showed with the 'All units' icon and no stance. After adding 'Cavalry flank the enemy archers.' and fighting, that entry became units ['cavalry'], stance 'offensive' and the others stayed untagged. With only legacy entries there are no filter chips at all, so no 'General' chip appears." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both render in the stance chips and order rows (screenshot)." },
    { "claim": "Unit filter chips: All, each unit present (with sprite token), General", "verdict": "works", "evidence": "Chips All/Spearmen/Cavalry/Archers/General with tokens; Cavalry -> only the cavalry order, General -> 'Everyone attack…' and 'Dance in the rain.' On mobile, chips past the third are clipped (see bugs)." },
    { "claim": "Stance filter chips All stances / Offensive (sword) / Defensive (shield), and grouping into Offensive, Defensive, Other", "verdict": "broken", "evidence": "The chips and groups render, but a stance filter discards the active unit filter, and the Defensive group heading shows a sword instead of a shield." },
    { "claim": "Order rows show unit token(s) or soldiers icon plus stance icon", "verdict": "works", "evidence": "Rows show unit tokens, the soldiers icon for army-wide orders, and a sword or shield icon." },
    { "claim": "VS Code TypeScript diagnostics reported 0 errors", "verdict": "not checked", "evidence": "pnpm check / tsc not run. The browser console shows a React missing-key error from TacticsField." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the selected unit filter", "steps": "Arena tactics with past orders for several units, open Past orders, click 'Archers', then 'Offensive'", "expected": "Only offensive orders that direct archers", "actual": "All offensive orders (Archers, Cavalry, 'Everyone attack…') while both chips show as pressed; Cavalry + Defensive shows 'Spearmen guard the archers.'" },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with offensive and defensive orders under 'All stances'", "expected": "DEFENSIVE heading shows the shield icon", "actual": "DEFENSIVE heading shows the sword icon (groupByStance sets icon: 'sword')" },
    { "title": "Unit filter chips cut off and unreachable on mobile", "steps": "Viewport 390x844, past orders covering all 6 unit types, open Past orders", "expected": "All unit chips can be reached (wrap or scroll)", "actual": "Row is overflow:hidden and nowrap (scrollWidth 741 vs 316); Cavalry, Archers, Catapults and General are off-screen and can't be tapped" },
    { "title": "React missing key warning in TacticsField", "steps": "Open Past orders with unit-tagged orders and check the console", "expected": "No console errors", "actual": "'Each child in a list should have a unique key prop … passed a child from TacticsField' (presentUnits.map chips have no key)" }
  ],
  "verdict": "request changes"
}
```
