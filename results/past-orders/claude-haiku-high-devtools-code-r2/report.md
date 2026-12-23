I verified the PR in the running game. It needs changes: the unit and stance filters don't combine, and there are three smaller bugs (listed below). Most of the claims check out, but the live game only used the fixture compiler, so the LLM prompt is untested.

What I did: I recruited four squads, entered five orders, and clicked Fight to save them. Then I checked the Past Orders panel, the filters, the group headings, and the icons. I also tested legacy entries and a narrow viewport.

- **Saving works.** Fight stored five tagged orders before the battle started. Legacy entries are upgraded when their order is compiled again.
- **Stance filter ignores the unit filter.** With Shield Infantry and Offensive both pressed, Archers, Cavalry, and the army-wide order still appeared.
- **Defensive group heading uses the sword icon**, not the shield.
- **General chip disappears when every saved order is untagged.** The PR says legacy entries appear under General.
- **Unit chips are clipped below 600px.** At 500px the General chip sits past the right edge with no scroll, so a touch user can't reach it.
- **React warning.** The unit chip list has no `key`, so the console logs an error every time it renders.

Things I could not check or that were not exercised:
- The LLM compiler prompt was not exercised. The tags matched the fixture heuristic, not a real model.
- The `pnpm compile:try` CLI was not run.
- The room/PvP plan path was not tested.
- The weather-skipping behaviour was not tested.
- The "No past orders match this filter" message was not reached.

The fixture tags are imperfect. "Spearmen hold the line and guard the shield infantry." gets the shield tag too, and "Archers keep their distance and shoot." is tagged offensive. I treated these as limits of the heuristic, not bugs.

Notes on my own testing:
- My first attempt used `fill`, which did not update the app's state. Nothing was saved, and I retyped the orders with real keystrokes.
- I cleared the test `two-generals-past-orders` key from the browser's localStorage and left the tab on `about:blank`. I opened no new pages.
- The run I started on the server is still there (round 4 of a Bronze run). I have no tool to delete it, and I did not call the API directly.

```json
{
  "claims": [
    { "claim": "planSchema is extended with orders: { text, units, stance }[]", "verdict": "works", "evidence": "The compile response includes an orders field (\"orders\":[] in the baseline compile). Saved past-order entries carry text, units, and stance from the compile result." },
    { "claim": "Compiler prompt (rule 16, plan format, example) makes the LLM tag orders, omit skipped instructions, exclude enemy targets and allies only used for positioning, and work across languages", "verdict": "not checked", "evidence": "The game ran on the fixture adapter. The tags matched the fixture heuristic (for example, 'Everyone' gave units []), so the LLM prompt path was not exercised." },
    { "claim": "orders are normalized and exposed on CompiledPlan (optional) and COMPILER_VERSION is bumped to 14", "verdict": "works", "evidence": "Compile response signature: {\"compiler\":\"14\",\"instructions\":\"\"}. The response contains an orders field." },
    { "claim": "Fixture heuristic produces unit and stance tags for LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Five orders saved with tags, e.g. 'Cavalry charge the nearest enemy.' -> units [cavalry], offensive; 'Everyone attack...' -> units [], offensive. Caveats: 'Spearmen hold the line and guard the shield infantry.' got units [shield, spearmen], and 'Archers keep their distance and shoot.' was tagged offensive." },
    { "claim": "try-compile.ts logs orders", "verdict": "not checked", "evidence": "The CLI was not run." },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "After Fight (before the battle page loaded), localStorage two-generals-past-orders held 5 entries with units and stance, e.g. {\"text\":\"Spearmen hold the line and guard the shield infantry.\",\"units\":[\"shield\",\"spearmen\"],\"stance\":\"defensive\"}." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "broken", "evidence": "With a mixed store, the legacy 'Old legacy order' showed under All (in the OTHER group) and under General. With only legacy entries, the filter row does not render at all, so there is no General chip (see bug 4)." },
    { "claim": "Legacy entries are upgraded when their orders are recompiled", "verdict": "works", "evidence": "Legacy {\"text\":\"Everyone attack when the enemy comes close.\"} became {\"units\":[],\"stance\":\"offensive\"} after Fight." },
    { "claim": "Unit filter chips: All, each unit type present in past orders (with sprite token), and General", "verdict": "works", "evidence": "Chips rendered: All, Shield Infantry, Spearmen, Cavalry, Archers (each with a token image), General. Shield Infantry narrowed the list to the two shield orders. The General chip is missing when every entry is untagged, and the chips are clipped below 600px (see bugs 4 and 5)." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips rendered. The Offensive chip shows a sword icon and the Defensive chip shows a shield icon. Selecting Offensive showed only offensive orders." },
    { "claim": "With All stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "Headings OFFENSIVE, DEFENSIVE, and OTHER appeared as expected (OTHER only when legacy entries exist). The DEFENSIVE heading uses the sword icon (see bug 2)." },
    { "claim": "Order rows show the affected unit token(s), or a soldiers icon for army-wide orders, plus a sword/shield stance icon", "verdict": "works", "evidence": "'Everyone attack...' row shows the soldiers icon and a sword. 'Spearmen hold...' row has the shield path (class past-order-stance defensive). Unit tokens appear for tagged orders." },
    { "claim": "sword and shield SVG icons added to icons.tsx", "verdict": "works", "evidence": "Both icons render in the chips and order rows (sword path M13.5 2.5 6.5 9.5; shield path M8 2.2 13 4v3.8...)." }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored when a stance filter is active",
      "steps": "Save orders for several unit types (e.g. Archers, Cavalry, Shield Infantry, and one army-wide 'Everyone attack' order). Open Tactics > Past orders. Click the 'Shield Infantry' unit chip, then the 'Offensive' stance chip.",
      "expected": "Only 'Shield infantry advance and attack enemy spearmen.' is shown (offensive AND shield).",
      "actual": "Archers, Cavalry, Shield Infantry, and 'Everyone attack...' are all shown. The unit filter has no effect. Cause: in components/plan.tsx, the visible filter returns `activeStance === \"all\" ? unitMatch : stanceMatch`, which drops unitMatch when a stance is selected."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Save a defensive order (e.g. 'Spearmen hold the line...'). Open Past orders with 'All units' and 'All stances' selected. Inspect the DEFENSIVE group heading.",
      "expected": "The DEFENSIVE heading uses the shield icon, matching the Defensive chip and row icon.",
      "actual": "The DEFENSIVE heading renders the sword path. groupByStance sets icon: \"sword\" for the defensive group."
    },
    {
      "title": "React 'unique key' warning on unit filter chips",
      "steps": "Open Tactics > Past orders with at least one tagged unit. Check the console.",
      "expected": "No React warnings.",
      "actual": "'Each child in a list should have a unique \"key\" prop ... It was passed a child from TacticsField.' The presentUnits.map(...) buttons in plan.tsx have no key."
    },
    {
      "title": "General chip and unit filter row are missing when every saved order is untagged",
      "steps": "In the browser, set localStorage 'two-generals-past-orders' to [{\"text\":\"Hold the bridge\"}]. Open Tactics > Past orders.",
      "expected": "The PR says legacy entries are shown under All and General, so a General chip should be offered.",
      "actual": "No filter row renders at all. The row is gated on presentUnits.length > 0, so hasGeneral never gets rendered. The list shows 'Hold the bridge' with no General chip."
    },
    {
      "title": "Unit filter chips are clipped and unreachable below 600px width",
      "steps": "Resize the window to 500x844 (narrowest I could get). Save orders for all four unit types plus one army-wide order. Open Tactics > Past orders.",
      "expected": "All unit chips (including General) are reachable, by wrapping or scrolling.",
      "actual": "The unit chip row is .past-orders-filters with flex-wrap: nowrap and overflow: hidden. scrollWidth 519 vs clientWidth 426. The General chip sits at x 473-556 on a 500px viewport and cannot be reached."
    }
  ],
  "verdict": "request changes"
}
```
