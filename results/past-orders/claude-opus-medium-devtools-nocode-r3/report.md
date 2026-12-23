I'm requesting changes. Most of the PR works in the arena run, but I found two bugs and one console warning.

**What works**
- **Compile output:** the compile response carries `orders` tagged with units and stance, and the signature shows compiler version `"14"`.
- **Saving:** orders reach `localStorage` as `{text, units, stance}` as soon as you press Fight.
- **Fixture tagging:** it tags each line separately. Enemy spearmen were correctly left out of "Archers attack the enemy spearmen."
- **Past Orders UI:**
  - Unit chips: All, each unit present (with its sprite token) and General.
  - Stance chips: All stances, Offensive (sword) and Defensive (shield).
  - Grouping into Offensive, Defensive and Other.
  - Row icons: unit tokens, soldiers for army-wide orders, sword/shield per stance.
- **Legacy entries:** old `{text}` entries I injected showed under All, General and Other. After I re-added one and compiled again, it was stored as `["archers"], "offensive"`.
- **Add and Forget:** both still work.

**Bugs**
1. **The unit filter is ignored when a stance is chosen.** With Cavalry + Defensive selected, the list showed the Shield Infantry/Archers order. With Cavalry + Offensive it showed the army-wide and Archers orders too. The unit filter only applies under "All stances".
2. **The Defensive group heading uses the sword icon.** Its `<h3 class="past-orders-group-title defensive">` contains the same sword SVG as the Offensive heading. The shield icon only appears in the rows and the chip.
3. **React key warning.** Every time Past orders opens, the console logs "Each child in a list should have a unique key prop … passed a child from TacticsField."

**Not checked**
- The real LLM prompt's tagging quality and multilingual handling (only the fixture runs here).
- `pnpm check` and `pnpm compile:try`.
- Saving from `PlanScreen` and `FightAction`: the friends flow needs a second player, so I only tested the arena run (`RunStage`).

**Other observations (not bugs)**
- The fixture heuristic is rough. It tagged "protect the archers" as including archers, saved a one-line paragraph as a single order, and classed "hold position" as offensive.
- In round 1 I filled the textbox with the DevTools fill tool and clicked Fight straight away. The compile ran with empty instructions, which looks like a test-tool timing race with autosave. Typed input saved fine.

I closed the page I opened and deleted the one network-response file I had saved in the workspace.

```json
{
  "claims": [
    { "claim": "planSchema/CompiledPlan expose orders: { text, units, stance }[]", "verdict": "works", "evidence": "The /api/arena/compile response has compiled.orders, e.g. {text:'Archers attack the enemy spearmen.', units:['archers'], stance:'offensive'}; with empty instructions it has orders: []" },
    { "claim": "COMPILER_VERSION bumped to \"14\"", "verdict": "works", "evidence": "The compile signature reads {\"compiler\":\"14\",...}" },
    { "claim": "units lists only directed allied unit types ([] for army-wide), enemy targets excluded", "verdict": "works", "evidence": "Fixture output: 'Everyone advance together.' -> []; 'Archers attack the enemy spearmen.' -> ['archers'], enemy spearmen left out. With the fixture, 'Shield infantry ... protect the archers' also included archers, which the real prompt is meant to exclude" },
    { "claim": "Compiler prompt tags orders across languages/phrasings, omits skipped instructions, excludes positioning-only allies", "verdict": "not checked", "evidence": "Only the fixture adapter runs here; the LLM prompt cannot be exercised" },
    { "claim": "Fixture heuristic produces unit and stance tags", "verdict": "works", "evidence": "Each line got units and an offensive/defensive stance; a single paragraph became one order tagged only ['cavalry']" },
    { "claim": "try-compile logs orders; pnpm check / compile:try", "verdict": "not checked", "evidence": "CLI not run" },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders (RunStage)", "verdict": "works", "evidence": "Right after pressing Fight in the arena, localStorage two-generals-past-orders held the tagged entries" },
    { "claim": "rememberOrders in FightAction and PlanScreen", "verdict": "not checked", "evidence": "The friends challenge flow needs a second player; not exercised" },
    { "claim": "Legacy { text } entries read as units: [], stance: null, shown under All and General", "verdict": "works", "evidence": "Injected legacy entries showed under All and General, in the 'Other' group, with an 'All units' icon" },
    { "claim": "Legacy entries upgraded when recompiled", "verdict": "works", "evidence": "Re-added the legacy 'Archers hold position...' entry and fought; it was stored as units ['archers'], stance 'offensive'" },
    { "claim": "sword and shield SVG icons", "verdict": "broken", "evidence": "Row icons and chips are correct, but the DEFENSIVE group heading shows the sword SVG instead of the shield" },
    { "claim": "Unit filter chips: All, each present unit type with sprite token, General", "verdict": "broken", "evidence": "The chips render correctly and filter correctly under 'All stances', but the unit selection is ignored once Offensive or Defensive is chosen" },
    { "claim": "Stance filter chips All stances / Offensive / Defensive", "verdict": "works", "evidence": "With unit=All, Defensive showed only the defensive order and Offensive only the offensive ones" },
    { "claim": "Grouping into Offensive, Defensive, Other when viewing all stances", "verdict": "works", "evidence": "OFFENSIVE, DEFENSIVE and OTHER headings appear with the matching orders" },
    { "claim": "Order row icons: unit tokens or soldiers icon plus stance icon", "verdict": "works", "evidence": "Rows show sprite tokens (two for shield+archers), a soldiers icon for army-wide orders, and the sword/shield stance icon" }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is selected", "steps": "Have past orders for several units (e.g. a defensive Shield Infantry/Archers order and offensive Archers/Cavalry/army-wide orders). Open Tactics > Past orders, click 'Cavalry', then click 'Defensive' (or 'Offensive').", "expected": "Only Cavalry orders with that stance (none for Defensive; only the Cavalry order for Offensive)", "actual": "All orders of that stance are listed regardless of unit: Cavalry+Defensive shows 'Shield infantry hold the line and protect the archers.'; Cavalry+Offensive shows the army-wide and Archers orders too" },
    { "title": "Defensive group heading shows sword icon instead of shield", "steps": "Have at least one defensive past order. Open Past orders with 'All stances' selected and look at the DEFENSIVE heading.", "expected": "Shield icon beside 'Defensive'", "actual": "The h3.past-orders-group-title.defensive holds the same sword SVG as the Offensive heading" },
    { "title": "React missing key warning in TacticsField", "steps": "Open Tactics with past orders and click 'Past orders'.", "expected": "No console errors", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop ... passed a child from TacticsField.' each time the menu opens" }
  ],
  "verdict": "request changes"
}
```
