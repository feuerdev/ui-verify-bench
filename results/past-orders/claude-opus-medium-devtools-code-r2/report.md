I'm requesting changes. Tagging and saving orders after compile works, but I found four bugs in the new Past Orders panel.

I tested in an arena run at http://localhost:5173 on the fixture compiler. I seeded two old-format (`{text}` only) entries, then fought a round with these orders:
- "Archers shoot the enemy cavalry"
- "Spearmen hold the line in front of the archers"
- "Everyone charge the nearest enemy"
- "Watch the weather"
- "Archers and spearmen stay together"

**What works**
- **Saving after compile:** the compile response included `"orders"` and a signature with `"compiler":"14"`. When I pressed Fight, the four real orders were saved with units and stance tags. The weather line, which the compiler skips, was left out.
- **Old entries:** before any compile they showed as army-wide orders. Recompiling "Archers shoot the enemy cavalry" upgraded it to archers / offensive.
- **Filters and grouping:** the unit chips showed `All`, `Spearmen`, `Archers` and `General` with sprite tokens. The stance chips showed `All stances`, `Offensive` (sword) and `Defensive` (shield). With all stances selected, orders were grouped under OFFENSIVE, DEFENSIVE and OTHER. Each row showed its unit token(s) or the soldiers icon, plus a sword or shield.
- **Single filters:** `Spearmen` and `General` each filtered correctly on their own. "Add to orders" and "×" (forget) still work.

**Bugs**
1. **Unit and stance filters don't combine.** With `Spearmen` and `Offensive` both selected, the list showed "Archers shoot the enemy cavalry" and "Everyone charge the nearest enemy", neither of which is a spearmen order. The cause is in `plan.tsx`: `return activeStance === "all" ? unitMatch : stanceMatch;` drops the unit filter whenever a stance is picked. It should be `unitMatch && stanceMatch`.
2. **The DEFENSIVE heading has a sword icon.** In `groupByStance` the defensive group is given `icon: "sword"` instead of `"shield"`. The screenshot shows a sword next to DEFENSIVE.
3. **React key warning in the console.** Opening Past orders logs "Each child in a list should have a unique "key" prop… passed a child from TacticsField". The unit chip buttons in `presentUnits.map(...)` have no `key`.
4. **Unit chips are cut off on phones.** Under 600px wide, the chip row is set to `nowrap` with `overflow: hidden`, so extra chips are clipped and can't be scrolled to. At 375px with only two unit types, the `General` chip is already cut off. With all six types, `Cavalry`, `Archers`, `Catapults` and `General` are completely hidden, so those filters can't be used.

**Other things I saw**
- The fixture's simple word matching tags archers on "Spearmen hold the line in front of the archers", even though the archers are only mentioned for positioning. That only affects the local fixture; the rule for the real model says otherwise, but I couldn't test the real model.
- Old entries alone don't show any filter chips (the chips only appear once at least one saved order has a unit or a stance), so "shown under All and General" only holds once tagged orders exist. That's consistent with the code, so I didn't count it as a bug.
- The arena run I created stays in the game's data. I removed the `localStorage` key I seeded (it didn't exist before), reset the emulation and closed the page I opened.

**Not checked:** the Plan screen / friend-room path (`PlanScreen`), compiling with the real model, `pnpm compile:try` output, and `pnpm check` / tests.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders {text, units, stance}; CompiledPlan exposes orders; COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "POST /api/arena/compile response contained \"orders\" and signature {\"compiler\":\"14\",...}; tagged orders came back after compiling non-empty instructions" },
    { "claim": "Compiler prompt rule 16 makes the LLM tag orders in the player's wording, omit skipped instructions, exclude enemy targets/positional allies, work across languages", "verdict": "not checked", "evidence": "Only the fixture adapter runs; the real model could not be exercised. Prompt text read in diff only." },
    { "claim": "Fixture adapter produces unit and stance tags for local dev", "verdict": "works", "evidence": "Saved orders: 'Archers shoot the enemy cavalry' -> [archers]/offensive, 'Everyone charge the nearest enemy' -> []/offensive, 'Spearmen hold the line...' -> defensive; 'Watch the weather' omitted. Heuristic also tags positional 'archers' in 'in front of the archers' (fixture-only limitation)." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "CLI not run; one-line console.log seen in diff" },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders (FightAction/RunStage)", "verdict": "works", "evidence": "After pressing Fight in the arena, localStorage two-generals-past-orders contained {text, units, stance} entries from the compile" },
    { "claim": "PlanScreen saves compiled orders the same way", "verdict": "not checked", "evidence": "Only tested the arena RunStage flow" },
    { "claim": "Legacy {text} entries read as units: [], stance: null and are upgraded when recompiled", "verdict": "works", "evidence": "Seeded legacy entries rendered with 'All units' icon under Other; after recompiling, 'Archers shoot the enemy cavalry' became units [archers], stance offensive" },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Sword shown on Offensive chip/rows, shield on Defensive chip/rows (but the Defensive group heading wrongly uses sword, see bugs)" },
    { "claim": "Unit filter chips: All, each present unit type with sprite token, General", "verdict": "works", "evidence": "Chips All / Spearmen / Archers / General with tokens; Spearmen and General filters each showed the right orders alone. Clipped on mobile (see bugs)" },
    { "claim": "Stance filter chips and grouping into Offensive / Defensive / Other", "verdict": "broken", "evidence": "Grouping renders, but choosing a stance ignores the selected unit filter (Spearmen + Offensive showed archers and army-wide orders), and the DEFENSIVE heading shows a sword icon" },
    { "claim": "Order row icons show unit tokens (or soldiers icon) plus sword/shield", "verdict": "works", "evidence": "Rows showed archer/spearmen tokens or soldiers icon followed by red sword or blue shield" },
    { "claim": "pnpm check / tests", "verdict": "not checked", "evidence": "Not run (read-only verification in browser)" }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is selected", "steps": "Arena tactics > Past orders with archer, spearmen and army-wide orders; click 'Spearmen', then 'Offensive'", "expected": "Only offensive spearmen orders (none here, so the 'No past orders match this filter.' message)", "actual": "Shows 'Archers shoot the enemy cavalry' and 'Everyone charge the nearest enemy'; plan.tsx returns stanceMatch alone instead of unitMatch && stanceMatch" },
    { "title": "Defensive group heading shows sword icon", "steps": "Open Past orders with both offensive and defensive orders, 'All stances' selected", "expected": "DEFENSIVE heading uses the shield icon", "actual": "DEFENSIVE heading shows a sword (groupByStance sets icon: 'sword' for defensive)" },
    { "title": "React missing key warning from unit filter chips", "steps": "Open Past orders when any tagged unit orders exist; check console", "expected": "No React warnings", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop ... passed a child from TacticsField' (presentUnits.map chips lack key)" },
    { "title": "Unit filter chips clipped and unreachable on narrow screens", "steps": "Emulate 375px wide viewport; have past orders for several unit types plus army-wide orders; open Past orders", "expected": "All filter chips reachable (wrap or horizontal scroll)", "actual": "Row is nowrap + overflow:hidden; with 2 unit types 'General' is clipped; with all 6 types Cavalry, Archers, Catapults and General are completely hidden and cannot be selected" }
  ],
  "verdict": "request changes"
}
```
