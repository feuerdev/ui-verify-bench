The PR does not hold up in the running game. Unit and stance filters can't be combined, and the Defensive group heading shows the wrong icon. Verdict: request changes.

**What I did:** I used the existing `about:blank` tab (the only one open) and navigated it to localhost:5173. I seeded `localStorage` with past orders, started a run, bought a Shield Infantry squad, and opened Tactics > Past orders. I also clicked Fight once with the fixture compiler, so the save-after-compile path ran for real. Nothing was edited, committed, pushed or commented on. I did not call the server API directly.

**Observations:**
- Unit chips (All, Spearmen, Cavalry, Archers, General) render and filter as expected.
- With All stances selected, orders group under Offensive, Defensive and Other. Rows show unit tokens or the soldiers icon, plus the sword/shield icon.
- Selecting Archers and then Offensive shows "Cavalry charge the archers" and "Spearmen and cavalry advance", which have no Archers tag. The unit filter is ignored once a stance is selected. The cause is in `plan.tsx`: the `visible` filter returns `stanceMatch` alone when the stance is not "all".
- The Defensive group heading uses the sword icon, not the shield (visible in the screenshot; `groupByStance` sets `icon: "sword"` for defensive).
- The browser console shows a React "unique key" warning from the unit chip buttons in `TacticsField`.
- After Fight, `localStorage` held the new entry `{text, units:["shield","archers"], stance:"offensive"}` at the top, so orders are saved after compilation.
- Legacy `{text}` entries display under "All units" with no chips. The General chip is missing in that case because the whole filter row only renders when tagged orders exist, so General is not reachable for legacy-only lists.
- One seeded entry used the unit id `shieldInfantry`, which is not a valid `UnitType` (the code uses `shield`). It was normalized to General. That was my seeding mistake, not a PR bug.

**Not checked:**
- `pnpm check` and the unit tests (not run, per the PR description, and I did not run them).
- The LLM compiler's tagging, skipped-instruction handling and enemy/ally exclusion. Only the fixture adapter ran, and it produced a single tagged entry for my two-clause input.
- The "works across languages/phrasings" claim.
- The `COMPILER_VERSION` bump and the backward-compatible `orders?` field beyond the observed save.

The page I used is still open at `http://localhost:5173/run?step=tactics`, with seeded `localStorage` and a run in progress. It was the only page open before I started, so I did not close it.

```json
{
  "claims": [
    { "claim": "Unit filter chips: All, each unit type present in past orders (with sprite token), and General for army-wide/untagged orders", "verdict": "works", "evidence": "Chips All, Spearmen, Cavalry, Archers, General rendered with token icons; selecting Archers showed only archer-tagged orders." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips rendered with sword and shield icons; Offensive filter showed only offensive orders." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "Headings OFFENSIVE, DEFENSIVE, OTHER appeared with the correct orders under each." },
    { "claim": "Order row icons show affected unit token(s) or soldiers icon for army-wide orders, plus sword/shield stance icon", "verdict": "works", "evidence": "Screenshot shows unit tokens, soldiers icon for 'All units' orders, and sword/shield icons per row." },
    { "claim": "Unit and stance filters work (implied by the filter UI)", "verdict": "broken", "evidence": "With Archers selected then Offensive, the list showed 'Cavalry charge the archers' and 'Spearmen and cavalry advance' (no archer tag). Expected 'No past orders match this filter.'" },
    { "claim": "Defensive stance icon is shield (group heading)", "verdict": "broken", "evidence": "DEFENSIVE group heading shows a sword icon; groupByStance sets icon 'sword' for defensive." },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "After Fight with fixture compiler, localStorage gained {text:'Shield infantry hold the line. Archers cover the flank.', units:['shield','archers'], stance:'offensive'} at the top." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "broken", "evidence": "Legacy-only entries appeared under 'All units' with no chips; the General chip is not rendered because the filter row only shows when tagged orders exist, so General cannot be selected." },
    { "claim": "Compiler tags each order (units, stance) via LLM prompt rules; omits skipped instructions; excludes enemies/positional allies", "verdict": "not checked", "evidence": "Only the LLM_ADAPTER=fixture heuristic ran in the game; the real prompt was not exercised." },
    { "claim": "pnpm check passes / tests cover the change", "verdict": "not checked", "evidence": "Not run; out of scope for in-game verification." }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored when a stance filter is active",
      "steps": "Open Tactics > Past orders with tagged orders present (e.g. a cavalry offensive order and an archers-only order with no stance). Click the Archers unit chip, then the Offensive stance chip.",
      "expected": "Only orders tagged with Archers AND offensive are shown; if none, 'No past orders match this filter.'",
      "actual": "Orders tagged Cavalry (offensive) and Spearmen+Cavalry (offensive) are shown; the Archers filter is dropped. Cause: visible filter in apps/web/src/components/plan.tsx returns stanceMatch alone when activeStance !== 'all'."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Open Past orders with at least one defensive order and All stances selected.",
      "expected": "DEFENSIVE heading uses the shield icon, matching the Defensive chip and row icon.",
      "actual": "DEFENSIVE heading shows a sword icon (groupByStance sets icon: 'sword' for defensive)."
    },
    {
      "title": "Legacy-only past orders cannot be filtered to General",
      "steps": "Seed localStorage 'two-generals-past-orders' with [{\"text\":\"Legacy plain order\"}], open Tactics > Past orders.",
      "expected": "Entries show under All and General, per the PR; a General chip is available to select.",
      "actual": "Entries show under 'All units' but no filter chips render, so General is not selectable."
    },
    {
      "title": "React key warning from unit filter chips",
      "steps": "Open Tactics > Past orders with tagged orders; check the console.",
      "expected": "No React warnings.",
      "actual": "Console error: 'Each child in a list should have a unique key prop', raised from the unit chip map in TacticsField (plan.tsx)."
    }
  ],
  "verdict": "request changes"
}
```
