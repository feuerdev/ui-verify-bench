**Request changes.** Tags are compiled and saved correctly in both the arena and a friend room, but filtering and the phone layout are broken.

**Fix before merging**
1. **The stance filter ignores the unit filter** (`plan.tsx`, `return activeStance === "all" ? unitMatch : stanceMatch;`). Cavalry + Offensive listed three orders, none of them for cavalry, with both chips still highlighted. It should be `unitMatch && stanceMatch`.
2. **Unit chips can't be reached on phones.** At 375px, Shock Infantry is cut off and Cavalry, Archers and General are hidden. The row doesn't wrap or scroll (`controls.css`, `overflow: hidden`).
3. **The Defensive group heading shows a sword**, not a shield (`groupByStance`).

**Smaller issues**
- React logs a missing `key` warning when Past Orders opens; the unit chips have no `key`.
- The fixture compiler, used only in development, mis-tags some orders. "Cavalry charges their archers." gets no stance, and "Spearmen guard the archers." is also tagged Archers.

**A note on testing:** in the first two arena rounds, my automated text fill didn't register in the app, so those fights ran with the old empty orders. Typing with keystrokes worked. I put this down to the automation tool and haven't listed it as a bug.

I closed the page I opened. The test run, the friend room (named "Tester") and the test past orders in that browser are still there.

```json
{
  "claims": [
    { "claim": "Compiled plans carry orders {text, units, stance} in the player's wording; skipped instructions are omitted", "verdict": "works", "evidence": "With the fixture compiler, saved entries kept my wording with unit and stance tags. The skipped 'Weather turns to rain.' was not saved." },
    { "claim": "The LLM prompt excludes enemy targets and position-only allies and works across languages and phrasings", "verdict": "not checked", "evidence": "The game runs on fixtures, so no real model was exercised." },
    { "claim": "CompiledPlan.orders is optional for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "No pre-existing compiled rows were available to load." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The compile response signature contained compiler \"14\"." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced, with errors: 'charges' got a null stance, and 'Spearmen guard the archers' was tagged spearmen and archers." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "The CLI was not run." },
    { "claim": "Orders and their tags are saved right after compilation", "verdict": "works", "evidence": "localStorage held tagged entries after an arena Fight and after a room Lock in. Behaviour when the fight or lock request fails was not tested." },
    { "claim": "Legacy {text} entries read as untagged, shown under All and General, and upgrade when recompiled", "verdict": "works", "evidence": "Seeded legacy entries showed with the 'All units' icon under All and General. 'Archers guard the hill.' became archers/defensive after Lock in." },
    { "claim": "Sword and shield SVG icons", "verdict": "works", "evidence": "Both rendered on the stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit type present, and General", "verdict": "broken", "evidence": "The right chips appear and filter correctly with All stances. The unit filter is ignored once a stance is selected, and some chips are unreachable at 375px." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "broken", "evidence": "Selecting a stance shows every order of that stance regardless of the selected unit." },
    { "claim": "Viewing all stances groups orders into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading has a sword icon." },
    { "claim": "Order rows show unit tokens or the soldiers icon, plus the stance icon", "verdict": "works", "evidence": "Rows showed the matching tokens or the soldiers icon, with a sword or shield where a stance was set." },
    { "claim": "pnpm check and TypeScript diagnostics", "verdict": "not checked", "evidence": "The PR says pnpm check was not run. I did not run it or the diagnostics." }
  ],
  "bugs": [
    { "title": "Stance filter overrides the unit filter", "steps": "Save orders for several units and stances, open Past orders, pick Cavalry, then Offensive.", "expected": "Only offensive cavalry orders, or the 'No past orders match' message.", "actual": "All offensive orders (archers, everyone, shields and spearmen), with Cavalry still selected." },
    { "title": "Unit chips hidden on narrow screens", "steps": "At 375px width, open Past orders with five unit types and general orders saved.", "expected": "Every chip can be reached by wrapping or scrolling.", "actual": "The row is 646px of content in 301px with overflow hidden. Shock Infantry is cut off; Cavalry, Archers and General are not visible." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders on All stances with a defensive order saved.", "expected": "Shield icon on the Defensive heading.", "actual": "Sword icon." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with the console open.", "expected": "No console errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." },
    { "title": "Fixture heuristic mis-tags orders (development only)", "steps": "With the fixture compiler, fight with 'Cavalry charges their archers.' and 'Spearmen guard the archers.'", "expected": "Cavalry/offensive, and spearmen/defensive.", "actual": "Cavalry with no stance, and spearmen plus archers/defensive." }
  ],
  "verdict": "request changes"
}
```
