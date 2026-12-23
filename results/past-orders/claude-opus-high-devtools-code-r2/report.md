I'm requesting changes. Tagging and saving work, and so do the icons and grouping, but I found three bugs in the Past Orders panel and one console warning.

**What works:**
- **Tagging:** after a Run fight, each order was stored with the right units and stance. The skipped "weather" line was left out, and a seeded old-format entry was kept.
- **Saving:** that old entry was upgraded once it was compiled again, and the room's "Lock in" saved tags the same way.
- **Panel:** chips, grouping, row icons, Add and Forget all behave as described.

**Bugs:**
1. **Unit and stance filters don't combine.** Once a stance is picked, the unit filter is ignored. Cavalry + Defensive shows the three archer and shield orders instead of none. The cause is in `plan.tsx`: `return activeStance === "all" ? unitMatch : stanceMatch;`.
2. **The Defensive group heading shows a sword.** `groupByStance` gives the Defensive group `icon: "sword"`. The Defensive chip and the order rows correctly show the shield.
3. **Unit chips are cut off on phones.** Below 600px wide, the unit chip row doesn't wrap and hides anything that overflows. At 390px, "Archers" was half hidden and "General" couldn't be reached.
4. **React warning on every open:** "Each child in a list should have a unique key", from `TacticsField`. The unit chips are rendered without a `key`.

I didn't run `pnpm check`, the unit tests or `pnpm compile:try`, and I didn't check the LLM prompt with a real model. The game runs on fixtures, so I only exercised the fixture's simple keyword matching. The prompt, compiler-version and CLI changes I only read in the diff.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders: { text, units, stance }[]; units lists directed allied UnitTypes ([] for army-wide), stance offensive|defensive|null", "verdict": "works", "evidence": "After a Run fight, localStorage held e.g. {\"text\":\"Cavalry and archers focus their catapult.\",\"units\":[\"cavalry\",\"archers\"],\"stance\":\"offensive\"} and {\"text\":\"Everyone attack the nearest enemy.\",\"units\":[],\"stance\":\"offensive\"}. The compile succeeded with the new schema field."},
    { "claim": "Compiler prompt updated (rule 16, plan format, example) so the LLM tags orders in the player's wording, omits skipped instructions, excludes enemy targets / positional allies, works across languages", "verdict": "not checked", "evidence": "Read the prompt diff only. The game runs on fixtures, so how a real model behaves was not exercised."},
    { "claim": "orders?: CompiledOrder[] normalized and exposed on CompiledPlan (optional for old DB rows); COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "Compiled orders reached the client and were saved, deduplicated and in the player's wording. The version bump and old-row compatibility were seen in the code only."},
    { "claim": "Fixture adapter produces unit and stance tags for LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Every line was tagged as expected (archers/defensive, cavalry/offensive, shield/defensive, army-wide/offensive, catapult/offensive). 'Archers wait behind the shield infantry.' got units [archers] only. The weather line was dropped."},
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "One-line diff read; the CLI was not run."},
    { "claim": "FightAction / RunStage save orders with compiled tags right after plan.prepare()", "verdict": "works", "evidence": "Clicking Fight in a Run saved the tagged orders to two-generals-past-orders before the battle page opened."},
    { "claim": "PlanScreen saves compiled orders after prepare", "verdict": "works", "evidence": "In a Friends room, 'Catapults bombard their spearmen.' plus Lock in saved {units:[\"catapult\"], stance:\"offensive\"}."},
    { "claim": "Legacy { text } entries read as units: [], stance: null (shown under All and General) and upgraded when recompiled", "verdict": "works", "evidence": "A seeded {text:'Legacy: everyone stay together.'} showed with the 'All units' icon, under Other, and under the General filter. After it was added and fought again, it was stored as {units:[], stance:'defensive'}."},
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "The sword shows on the Offensive chip, heading and rows; the shield shows on the Defensive chip and rows. Exception: the Defensive group heading shows the sword (bug)."},
    { "claim": "Unit filter chips: All, each unit present (with sprite token), General for army-wide/untagged", "verdict": "works", "evidence": "Chips All / Shield Infantry / Cavalry / Archers / General appeared with tokens. Cavalry alone listed the 2 cavalry orders; General listed the army-wide and legacy orders. On narrow screens some chips are cut off (bug)."},
    { "claim": "Stance filter chips All stances / Offensive / Defensive; grouping into Offensive, Defensive, Other when viewing all stances", "verdict": "broken", "evidence": "Grouping and the stance-only filter work. Combined with a unit filter, the unit is ignored: Cavalry+Defensive listed 3 archer/shield orders, Archers+Offensive listed all 3 offensive orders. The Defensive group heading uses the sword icon."},
    { "claim": "Order row icons: unit token(s) or soldiers icon plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed the unit tokens (two for the cavalry+archers order), the soldiers icon for army-wide orders, and a red sword or blue shield."},
    { "claim": "VS Code reported 0 TypeScript errors; pnpm check / compile:try not run", "verdict": "not checked", "evidence": "I did not run the type check or tests either. At runtime there is a React missing-key warning from TacticsField."}
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is selected", "steps": "Save past orders for several units with mixed stances (e.g. via a Run fight). Open Tactics > Past orders, click Cavalry, then Defensive.", "expected": "Only cavalry orders with a defensive stance (here: none, so 'No past orders match this filter.').", "actual": "All defensive orders are listed (Archers kite and stay back., Shield infantry hold the line., Archers wait behind the shield infantry.) while the Cavalry chip stays pressed. Same for Archers+Offensive. Cause: `return activeStance === \"all\" ? unitMatch : stanceMatch;` in plan.tsx."},
    { "title": "Defensive group heading shows a sword icon", "steps": "With both offensive and defensive past orders, open Past orders with All stances selected.", "expected": "The DEFENSIVE heading shows the shield icon, matching the Defensive chip and rows.", "actual": "The DEFENSIVE heading shows the sword icon (its SVG path is the sword path). groupByStance sets icon: \"sword\" for the defensive group."},
    { "title": "Unit filter chips cut off and unreachable on narrow screens", "steps": "Set the viewport to 390x844 (mobile). In Run > Tactics, open Past orders with orders for shield, cavalry and archers plus an army-wide order.", "expected": "All unit chips can be seen and tapped (wrapping or scrolling).", "actual": "The row is 316px wide with 419px of content and overflow hidden, no wrap. 'Archers' is half cut off and 'General' is fully hidden, so it can't be tapped."},
    { "title": "React missing key warning in TacticsField", "steps": "Open Past orders when any unit-tagged order exists and watch the console.", "expected": "No console errors.", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop… It was passed a child from TacticsField.' The presentUnits.map unit chips have no key."}
  ],
  "verdict": "request changes"
}
```
