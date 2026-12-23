Verification is done and the browser is closed. I found two bugs in the Past Orders UI, plus a React key warning. The compiler side was only exercised through the fixture adapter, so the LLM-prompt claims are not checked.

**What I did:** Started a run in the local game, bought units, entered four orders (`Cavalry, charge the enemy archers!`, `Archers, hold the hill and defend the ridge.`, `Shield infantry, defend the bridge.`, `Everyone attack!`) and pressed Fight. The battle ran. I then reopened the Tactics step and exercised the Past Orders menu. I also set a legacy `{ text }` entry in localStorage to test migration. Screenshots and snapshots are in `/private/tmp/claude-501/s/105055315883/scratchpad/`.

**Bug 1, unit filter is ignored when a stance filter is active:** In `apps/web/src/components/plan.tsx`, the `visible` filter returns only `stanceMatch` when a stance is selected, so the unit selection is dropped. Choosing Shield Infantry and then Offensive showed the Cavalry order and `Everyone attack!`, not an empty list.

**Bug 2, Defensive group heading has the sword icon:** `groupByStance` in `plan.tsx` gives the Defensive group `icon: "sword"`. The heading's SVG path is the sword path, while the Defensive row icons use the shield.

**Bug 3, React key warning:** The unit filter chips are mapped without a `key` prop. The console logged `Each child in a list should have a unique "key" prop` from `TacticsField`.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders: { text, units, stance }[] and compiled plans expose orders", "verdict": "works", "evidence": "After Fight, localStorage 'two-generals-past-orders' held entries like {\"text\":\"Cavalry, charge the enemy archers!\",\"units\":[\"cavalry\"],\"stance\":\"offensive\"}. I did not read the schema at runtime." },
    { "claim": "Compiler prompt tags each order in the player's wording, omits skipped instructions, excludes enemy targets and allies used only for positioning, works across languages", "verdict": "not checked", "evidence": "Only LLM_ADAPTER=fixture was reachable. The fixture did tag 'enemy archers' as cavalry-only, but the real prompt behaviour was not exercised." },
    { "claim": "Fixture adapter produces unit and stance tags for local testing", "verdict": "works", "evidence": "Saved tags for my four orders: cavalry/offensive, archers/defensive, shield/defensive, army-wide/offensive." },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "Orders were saved to localStorage after Fight on the Tactics step. The PlanScreen and RunStage paths were not exercised." },
    { "claim": "Legacy { text } entries read as units: [], stance: null and shown under All and General", "verdict": "works", "evidence": "A legacy entry 'Legacy: hold the line' appeared under All with the 'All units' icon, and the General chip appeared. Upgrade on recompile was not checked." },
    { "claim": "Unit filter chips: All, each unit present with its token, and General", "verdict": "works", "evidence": "Chips rendered: All, Shield Infantry, Cavalry, Archers, General. Selecting Archers alone showed only the archers order. Combining with a stance filter is broken (see bug 1)." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "All stances, Offensive and Defensive chips rendered and filtered correctly on their own." },
    { "claim": "Grouping into Offensive, Defensive and Other when viewing all stances", "verdict": "broken", "evidence": "Offensive and Defensive groups rendered. The Defensive group heading uses the sword SVG path, not the shield. The Other group was not observed (the only untagged entry case I reached showed no groups), so Other is not checked." },
    { "claim": "Order row shows affected unit token(s) or soldiers icon, plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed unit labels with tokens (Cavalry, Archers, Shield Infantry), the soldiers icon for 'All units', and Offensive/Defensive stance icons." },
    { "claim": "pnpm check passes and the UI renders without errors", "verdict": "broken", "evidence": "Console logged a React key-warning error from TacticsField on the Tactics step. pnpm check was not run." }
  ],
  "bugs": [
    { "title": "Unit filter is ignored when a stance filter is selected", "steps": "Start a run, buy Shield Infantry and Cavalry, enter 'Cavalry, charge the enemy archers!' and 'Shield infantry, defend the bridge.', press Fight. Reopen the Tactics step, click Past orders, click the Shield Infantry chip, then the Offensive stance chip.", "expected": "Only offensive orders that involve Shield Infantry are listed; here none, so 'No past orders match this filter.'", "actual": "The list shows 'Cavalry, charge the enemy archers!' and 'Everyone attack!'. The unit filter has no effect." },
    { "title": "Defensive group heading uses the sword icon", "steps": "With past orders containing a defensive order, open Past orders with stance filter All stances.", "expected": "The Defensive heading shows the shield icon, matching the stance icon on its rows.", "actual": "The Defensive heading renders the sword SVG path (same as Offensive)." },
    { "title": "React key warning on unit filter chips", "steps": "Open Run > Tactics with past orders for two or more unit types and open Past orders.", "expected": "No console errors.", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop', from TacticsField (the presentUnits chip map has no key)." }
  ],
  "verdict": "request changes"
}
```
