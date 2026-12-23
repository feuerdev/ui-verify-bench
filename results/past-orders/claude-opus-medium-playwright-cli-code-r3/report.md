I'm requesting changes. The PR saves tagged orders correctly, but in the game I found three bugs in the new Past Orders panel, plus a React key warning.

**What works**
- **Saving after compile:** after Fight in the arena, saved orders carried the right unit and stance tags. Locking in on the Friends plan screen did the same. The weather line was left out, and the enemy target in "Archers shoot at the enemy shields." was not tagged.
- **Unit chips:** All, each unit type with its sprite token, and General. Picking a unit filters correctly when the stance chip is on "All stances".
- **Grouping:** with "All stances", orders are grouped into Offensive, Defensive and Other.
- **Row icons:** each row shows its unit tokens (or the soldiers icon for army-wide orders) and a sword or shield icon. Add to orders and × (forget) both still work.
- **Old saved orders:** entries saved in the old `{text}` format show with no stance and the soldiers icon, under Other. One of them was re-tagged as defensive after I fought with it again.

**Bugs**
1. **The unit filter is ignored when a stance filter is on.** In `plan.tsx`, the filter returns the stance match alone whenever a stance is picked. With Archers + Defensive selected, the list showed "Shield infantry hold the line." With Shield Infantry + Offensive, it showed four offensive orders for other units.
2. **The Defensive group heading has a sword icon.** `groupByStance` gives the Defensive group `icon: "sword"` instead of `"shield"`. I confirmed this in the page markup and a screenshot.
3. **Chips are cut off on narrow screens.** At 390px wide, the unit chip row has `nowrap` with `overflow: hidden`. Cavalry, Archers and General were clipped and could not be reached.
4. **React warning:** the console shows "Each child in a list should have a unique key prop" from TacticsField, because the unit chips are mapped without a `key`.

**Not checked**
- The real compiler prompt and how the model tags orders across languages. The game runs on fixtures, so I only read the prompt change.
- `pnpm check`, the tests, `COMPILER_VERSION`, and the `try-compile` logging. I only read these.

The fixture tags "Spearmen guard the archers…" with archers as well as spearmen, which goes against the PR's own rule about allies mentioned only for position. That's a limit of the test fixture, so I didn't count it as a bug.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders: { text, units, stance }[]", "verdict": "works", "evidence": "Compiled plans returned orders with text/units/stance, which the client saved to localStorage, e.g. {\"text\":\"Shield infantry hold the line.\",\"units\":[\"shield\"],\"stance\":\"defensive\"}." },
    { "claim": "Compiler prompt (rule 16 + format + example) tags orders in the player's own wording, across languages, excluding enemies and positional allies", "verdict": "not checked", "evidence": "Compiler runs on fixtures; only read the prompt diff. Fixture output kept the player's wording and skipped the weather line, but it tagged 'Spearmen guard the archers…' with archers too (fixture heuristic)." },
    { "claim": "CompiledPlan exposes optional orders and COMPILER_VERSION bumped to 14", "verdict": "not checked", "evidence": "Seen only in the diff. Orders reached the client from both the arena and Friends compile paths." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Fixture tagged archers/cavalry/shield/spearmen, [] for 'Everyone attack.', offensive/defensive stances, skipped the weather line, and left out the enemy target in 'Archers shoot at the enemy shields.'" },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "rememberOrders runs right after plan.prepare() and saves compiled.orders (FightAction, PlanScreen, RunStage)", "verdict": "works", "evidence": "Fight in the arena and Lock in on the Friends plan screen both saved tagged orders to localStorage." },
    { "claim": "Legacy { text } entries read as units: [], stance: null (shown under All and General) and upgraded when recompiled", "verdict": "works", "evidence": "Injected entries showed the soldiers icon under the Other group and matched the General filter. After fighting with 'Legacy hold position.' it was saved as units [], stance defensive." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Sword shown on offensive rows and chips, shield on defensive rows and the Defensive chip." },
    { "claim": "Unit filter chips: All, each present unit type with sprite token, and General", "verdict": "broken", "evidence": "Chips render and filter correctly with 'All stances', but the unit choice is ignored once a stance chip is picked, and at 390px wide some chips are cut off and unreachable." },
    { "claim": "Stance filter chips & grouping into Offensive, Defensive, Other", "verdict": "broken", "evidence": "Grouping works, but the Defensive group heading shows the sword icon instead of the shield, and the stance filter overrides the unit filter instead of combining with it." },
    { "claim": "Order row icons: unit tokens or soldiers icon plus stance icon", "verdict": "works", "evidence": "Rows showed e.g. [Spearmen, Archers, Offensive] and [All units, Offensive] with matching tokens/icons." },
    { "claim": "pnpm check / VS Code diagnostics 0 errors", "verdict": "not checked", "evidence": "Did not run the type check or tests. The browser console showed a React missing-key warning from TacticsField." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is active", "steps": "Arena tactics with tagged past orders > Past orders > click 'Archers' unit chip > click 'Defensive' stance chip (or Shield Infantry + Offensive)", "expected": "Only orders matching both the unit and the stance (or 'No past orders match this filter.')", "actual": "Every order with that stance is shown no matter the unit: Archers+Defensive showed 'Shield infantry hold the line.', and Shield Infantry+Offensive showed four orders for other units" },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with offensive and defensive orders, stance chip on 'All stances'", "expected": "DEFENSIVE heading shows the shield icon", "actual": "DEFENSIVE heading shows the sword icon (groupByStance sets icon: 'sword' for defensive)" },
    { "title": "Unit filter chips cut off and unreachable on narrow screens", "steps": "Resize to 390x844, open Past orders with 4+ unit types in history", "expected": "All chips can be reached (wrap or scroll)", "actual": "Chip row has nowrap + overflow:hidden (scrollWidth 519 vs clientWidth 316). Cavalry, Archers and General are clipped and can't be clicked" },
    { "title": "React missing key warning for unit chips", "steps": "Open Past orders with unit-tagged orders and check the console", "expected": "No React warnings", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop… passed a child from TacticsField' (presentUnits.map has no key)" }
  ],
  "verdict": "request changes"
}
```
