I'm requesting changes. Saving tagged orders after compiling works on both the arena and friend-room screens, but there are three bugs in the Past Orders panel.

**Bugs found**
1. **Picking a stance ignores the unit filter.** The filter returns `activeStance === "all" ? unitMatch : stanceMatch` (`plan.tsx`), so the two filters never apply together. With **Cavalry** and **Defensive** both selected, the list showed "Spearmen hold the line in front of the archers". It should have shown "No past orders match this filter."
2. **The Defensive heading has a sword icon.** `groupByStance` sets `icon: "sword"` for the defensive group. The screenshot shows a sword next to DEFENSIVE; the stance chip and the order rows correctly use the shield.
3. **Chips are cut off and unreachable on phones.** Below 600px the chip row is set to not wrap and to hide overflow. At 390px wide with six unit types stored, the row is 741px wide in a 316px box. It stops at "Sho…", and Cavalry, Archers, Catapults and General can't be scrolled to or tapped.
4. **Minor: a React console error.** The unit filter chips have no `key`. The "Each child in a list should have a unique key" error appeared every time the panel opened.

**What works**
- Orders came back from the fixture compiler with units and stance and were stored in the browser. The skipped weather line was left out.
- An old-format entry showed up under All and General with the army-wide icon. After I added it to the orders and fought, it was upgraded to archers / defensive.
- When viewing all stances, orders are grouped into Offensive, Defensive and Other.
- Each row shows its unit tokens (or the army-wide icon) and the stance icon.
- Add, Forget and the "Added" state all work. After forgetting the last cavalry order, the selected Cavalry filter fell back to All.

**Not checked**
- I didn't run `pnpm check` or the tests: dependencies aren't installed in the repo.
- I didn't check how the real model follows the new prompt rule, or `pnpm compile:try`.

**Notes**
- The fixture's guesses are rough. "Archers hold back and guard the flank" came out offensive, and "Spearmen hold the line in front of the archers" was tagged with archers too, although they're only mentioned for position. That's development-only code, so I didn't count it as a bug.
- My first arena fight compiled with empty orders: no tactics save was sent before the compile. It didn't happen again when I repeated the same steps. I can't tie it to this change, so it isn't listed as a bug.
- I seeded the old-format entry and the extra unit entries for the mobile test directly in the browser's storage.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders: { text, units, stance }[]", "verdict": "works", "evidence": "The compile went through and the client got orders shaped {text, units, stance}; the code diff adds compiledOrderSchema to planSchema." },
    { "claim": "Compiler prompt updated (rule 16, plan format, example) so the LLM tags orders in the player's wording, omits skipped instructions, excludes enemy targets and position-only allies, works across languages", "verdict": "not checked", "evidence": "The prompt diff contains rule 16 and the example, but the game runs on fixtures, so I couldn't see how a real model behaves." },
    { "claim": "orders normalized and exposed as optional on CompiledPlan; COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The diff shows normalizeOrders, orders?: CompiledOrder[] and COMPILER_VERSION = \"14\". Compiling a run returned tagged orders to the client." },
    { "claim": "Fixture adapter produces unit and stance tags for local development", "verdict": "works", "evidence": "Tags such as {cavalry, offensive}, {[] , offensive} and {spearmen+archers, defensive} were stored, and the weather line was skipped. The heuristic is rough: 'Archers hold back and guard the flank' became offensive, and archers mentioned only for position were tagged." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "I only read the diff (one console.log line added). I didn't run the CLI." },
    { "claim": "rememberOrders runs right after plan.prepare() in FightAction / RunStage / PlanScreen and persists compiled.orders", "verdict": "works", "evidence": "After Fight in the arena, and after Lock in in a friend room, the browser's storage held the compiled orders with units and stance." },
    { "claim": "Legacy { text } entries read as units: [], stance: null (shown under All and General) and upgraded when recompiled", "verdict": "works", "evidence": "A seeded {text} entry showed with the army-wide icon under OTHER, matched the General filter, and became {archers, defensive} after it was added and the plan recompiled." },
    { "claim": "Added sword and shield SVG icons", "verdict": "works", "evidence": "Both icons render on the stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit type present (with sprite token), General", "verdict": "works", "evidence": "Chips All/Spearmen/Cavalry/Archers/General appeared with tokens, and selecting one filters the list. Each has a missing-key React error, and they're clipped on mobile (see bugs)." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "broken", "evidence": "The chips render with the right icons, but choosing a stance drops the active unit filter: Cavalry + Defensive showed a Spearmen/Archers order." },
    { "claim": "When viewing all stances, orders grouped into Offensive, Defensive and Other", "verdict": "broken", "evidence": "The grouping works, but the DEFENSIVE heading shows a sword icon instead of a shield." },
    { "claim": "Order row icons: unit tokens (or soldiers icon for army-wide) plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed unit tokens, the soldiers icon for 'Everyone attack…', a red sword for offensive and a shield for defensive." },
    { "claim": "pnpm check / compile:try / live pnpm dev not run (stated as skipped)", "verdict": "not checked", "evidence": "Dependencies aren't installed in the repo, so I didn't run pnpm check or the tests either." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the selected unit filter", "steps": "Have past orders for several units and stances. Open Past orders, click the 'Cavalry' unit chip, then click 'Defensive'.", "expected": "Only cavalry orders that are defensive, or 'No past orders match this filter.'", "actual": "Every defensive order is shown, e.g. 'Spearmen hold the line in front of the archers'; the unit filter is ignored (plan.tsx returns stanceMatch alone when a stance is active)." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Have at least one offensive and one defensive past order. Open Past orders with 'All stances' selected.", "expected": "The DEFENSIVE heading shows the shield icon.", "actual": "The DEFENSIVE heading shows a sword icon (groupByStance sets icon: 'sword' for the defensive group)." },
    { "title": "Unit filter chips clipped and unreachable on narrow screens", "steps": "Set the viewport to 390x844 (mobile) with past orders covering 5–6 unit types. Open Past orders.", "expected": "All unit chips can be reached, by wrapping or scrolling.", "actual": "The chip row doesn't wrap and hides overflow: it is 741px wide in a 316px box, cut off at 'Sho…', so Cavalry, Archers, Catapults and General can't be tapped." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with tagged orders and check the console.", "expected": "No React warnings.", "actual": "'Each child in a list should have a unique \"key\" prop … passed a child from TacticsField' is logged each time the panel renders; the presentUnits.map chips have no key." }
  ],
  "verdict": "request changes"
}
```
