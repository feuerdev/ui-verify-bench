Testing is finished and the browser is closed. I'm writing up the report now.

**Verdict: request changes.** Saving and tagging work in both Arena and friend matches, but filtering and the display have bugs I reproduced in the running game.

**Bugs, most serious first**
1. Choosing Offensive or Defensive makes the unit filter do nothing.
2. On a 375px-wide screen, unit chips are cut off and the row can't be scrolled by swiping (`overflow: hidden`). "General" is completely off screen.
3. The Defensive group heading shows a sword instead of a shield.
4. Opening Past orders logs a React "unique key" console error, from the unit chips.

**Fixture tagging (dev only, not counted as bugs)**
- "Cavalry charges their archers" got no stance, because the pattern matches "charge" but not "charges".
- "Shields guard the archers" was tagged as both Shield Infantry and Archers. The real prompt says allies mentioned only for position should be left out.

**Not checked**
- **Real LLM compiler:** the game runs on fixtures, so I couldn't test how well the prompt tags orders, including other languages.
- **`pnpm check` and `pnpm compile:try`:** I didn't run either. The repository has no `node_modules`, and installing would have written files.

I made no code changes, commits or comments. Testing did create an Arena run and a friend room in the local game, and left screenshots and logs in `.playwright-mcp/` in the agent folder.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders {text, units, stance}; compiled orders carry unit and stance tags", "verdict": "works", "evidence": "With the fixture compiler, saved entries had text, units and stance, e.g. 'Archers hold back and kite' → [archers], defensive; 'Everyone attack!' → [], offensive." },
    { "claim": "Prompt rule 16 makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemy targets and positional allies, across languages", "verdict": "not checked", "evidence": "The prompt text is in the diff, but the game uses fixtures, so no real model ran." },
    { "claim": "orders normalized and exposed on CompiledPlan, optional for old DB rows; COMPILER_VERSION bumped to 14", "verdict": "not checked", "evidence": "New compiles returned orders, and the version bump is in the diff. Behaviour with old DB rows was not exercised." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags appeared for all six unit types and both stances, and the weather line was omitted. The heuristic missed 'charges' and tagged the archers in 'Shields guard the archers'." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "compile:try was not run." },
    { "claim": "Orders are saved after compilation in Arena and friend matches", "verdict": "works", "evidence": "localStorage held tagged entries after Fight in Arena and after Lock in in a friend room. Saving when the fight step itself fails was not tested." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "Legacy entries showed as 'All units'. Mixed with a tagged entry, the legacy one appeared under All, General and Other. 'Cavalry charge now' became [cavalry], offensive after Fight. With only legacy entries, no filter chips are shown." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on stance chips and order rows." },
    { "claim": "Unit filter chips: All, each present unit with sprite, General", "verdict": "broken", "evidence": "They filter correctly with All stances, but are ignored once a stance is chosen, and are clipped at 375px." },
    { "claim": "Stance filter chips and grouping into Offensive, Defensive, Other", "verdict": "broken", "evidence": "Stance filtering and grouping work, but the Defensive heading has a sword, and a stance filter overrides the unit filter." },
    { "claim": "Order rows show unit tokens or the soldiers icon, plus the stance icon", "verdict": "works", "evidence": "Screenshot showed unit tokens, the soldiers icon for army-wide orders, a sword on offensive rows and a shield on defensive rows." },
    { "claim": "pnpm check / VS Code diagnostics report no errors", "verdict": "not checked", "evidence": "No node_modules in the repository; nothing was installed or run." }
  ],
  "bugs": [
    { "title": "Unit filter is ignored when a stance filter is active", "steps": "Save orders for several units, open Past orders, click Defensive (or Offensive), then click Cavalry.", "expected": "Only cavalry orders with that stance, or 'No past orders match this filter.'", "actual": "Cavalry shows as pressed, but the list still has every order of that stance, e.g. Archers and Shields orders under Defensive. The cause is `return activeStance === \"all\" ? unitMatch : stanceMatch` in plan.tsx." },
    { "title": "Filter chips are unreachable on narrow screens", "steps": "Set the viewport to 375x800 and open Past orders with Shield Infantry, Cavalry, Archers and General entries.", "expected": "All chips are visible by wrapping or scrolling.", "actual": "The row is 419px of content in 301px with nowrap and overflow hidden. Archers is cut off and General is entirely outside the panel." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order, with All stances selected.", "expected": "A shield icon beside 'Defensive'.", "actual": "A sword icon, in blue. groupByStance sets icon: \"sword\" for the defensive group." },
    { "title": "React missing key error in unit filter chips", "steps": "In the dev build, open Past orders with unit-tagged entries and check the console.", "expected": "No console errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField. The presentUnits.map button has no key." }
  ],
  "verdict": "request changes"
}
```
