**Verdict: request changes.** Tags are saved correctly, but choosing a stance makes the unit filter do nothing. I found four bugs in total.

1. **The unit filter is ignored under Offensive or Defensive.** Shield Infantry + Offensive lists the cavalry and archer orders, while the Shield Infantry chip stays highlighted. The cause is in `apps/web/src/components/plan.tsx`: `return activeStance === "all" ? unitMatch : stanceMatch;` should require both.
2. **The "Defensive" group heading shows a sword.** The row icons and the filter chip correctly show a shield. In `groupByStance`, the defensive group has `icon: "sword"`.
3. **Unit chips are cut off on a phone-width screen.** At 390px, Cavalry is partly hidden, and Archers and General are entirely off-screen. The row uses `overflow: hidden` with no wrapping (`controls.css`), so there is no way to scroll to them by touch.
4. **React logs a missing `key` error when Past orders opens.** The unit chips are rendered without `key={type}`.

I tested in the arena and in a friend room against the fixture compiler, so the tags say nothing about how the real model would tag orders. I didn't run `pnpm check`, because the repo has no `node_modules` and installing them would have changed it. I edited no files.

My testing left an arena run at round 3 and a friend room (`PG6YTBE3`, name "Tester", unlocked). It also left test entries in that browser's past orders. I closed the browser.

```json
{
  "claims": [
    { "claim": "Compiled plans carry orders {text, units, stance}; army-wide orders have units [] and stance may be null", "verdict": "works", "evidence": "With the fixture compiler, saved entries had unit and stance tags; 'Everyone wait for my signal.' had units [], 'Sing loudly.' had stance null, and a two-unit order had [cavalry, archers]." },
    { "claim": "Skipped instructions are omitted and enemy targets are excluded from units", "verdict": "works", "evidence": "Fixture only: 'Pray for good weather.' was not saved; 'Cavalry charge the enemy archers.' was tagged cavalry only." },
    { "claim": "The real LLM prompt tags orders in the player's wording, splits them, excludes positional allies and works across languages", "verdict": "not checked", "evidence": "The game runs on fixtures; no real model was called." },
    { "claim": "orders is optional on CompiledPlan for existing DB rows, and COMPILER_VERSION is bumped to 14", "verdict": "not checked", "evidence": "Seen in the diff only; no old database rows were exercised." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags appeared in localStorage and in the UI after fighting and locking in." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The CLI was not run." },
    { "claim": "Orders are saved right after compilation with their compiled tags", "verdict": "works", "evidence": "Tagged entries were in localStorage while the arena battle was still running, and after Lock in in a friend room with no opponent." },
    { "claim": "Legacy {text} entries read as untagged, show under All and General, and upgrade when recompiled", "verdict": "works", "evidence": "A seeded legacy entry showed under Other and General. Seeded legacy entries gained tags after being compiled (cavalry+archers, offensive)." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on rows and stance chips. The wrong icon on the Defensive heading is listed as a bug." },
    { "claim": "Unit filter chips: All, each unit present with its token, and General", "verdict": "works", "evidence": "With All stances, each chip listed the matching orders; the Catapults chip appeared and disappeared with its only order, and the filter fell back to All. Failures with a stance selected and on narrow screens are listed as bugs." },
    { "claim": "Stance filter chips (All stances, Offensive, Defensive)", "verdict": "broken", "evidence": "Stance filtering works with unit set to All, but selecting a stance discards the selected unit filter." },
    { "claim": "With all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Grouping and membership are correct, but the Defensive heading shows the offensive sword icon." },
    { "claim": "Order rows show unit tokens or a soldiers icon, plus a sword or shield", "verdict": "works", "evidence": "Single-unit, two-unit and army-wide rows showed the expected icons; untagged rows had no stance icon." },
    { "claim": "pnpm check passes (the PR says it was not run)", "verdict": "not checked", "evidence": "The repo has no node_modules; nothing was installed." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance is selected", "steps": "Save tagged orders for several units, open Past orders, click Shield Infantry, then Offensive.", "expected": "Only offensive Shield Infantry orders, or the empty-filter message.", "actual": "All offensive orders (cavalry, archers) are listed while Shield Infantry stays pressed. The same happens with every unit chip and General." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with at least one defensive order and All stances selected.", "expected": "Shield icon next to DEFENSIVE.", "actual": "Sword icon next to DEFENSIVE." },
    { "title": "Unit filter chips clipped and unreachable on narrow screens", "steps": "Set the viewport to 390x844 and open Past orders with several unit types saved.", "expected": "All chips visible or scrollable.", "actual": "The row is 519px of content in 301px with overflow hidden; Cavalry is cut off and Archers and General are off-screen." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with the console open.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
