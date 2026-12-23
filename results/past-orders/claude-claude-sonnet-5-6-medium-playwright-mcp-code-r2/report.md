**Verdict: request changes.** Saving tagged orders works, but choosing a stance filter throws away the unit filter, and on phones some filter chips can't be reached.

**Bugs, most serious first**
1. **The stance filter ignores the unit filter.** Shield Infantry + Offensive lists the Archers and Cavalry orders, with Shield Infantry still highlighted. The cause is `apps/web/src/components/plan.tsx`, in the `visible` filter: `activeStance === "all" ? unitMatch : stanceMatch`.
2. **Narrow screens are broken.** At 390px, the Cavalry, Archers, Catapults and General chips are hidden with no way to scroll to them. The panel also spills past the screen edge. The cause is the `nowrap` / `overflow: hidden` rule in `controls.css`.
3. **The Defensive group heading shows a sword** instead of a shield.
4. **Orders for several units are cut off, even on desktop.** The icons squeeze the text to 77px at 1280px wide, so it ends in "…".
5. **React logs a missing `key` error** when the panel opens, from the unit chips.

**Not checked**
- The real LLM prompt, since the game runs on fixtures.
- `pnpm compile:try`.
- `pnpm check`: the checkout has no `node_modules`, and I didn't install them because you asked for read only.

The fixture also tags "Spearmen guard the archers." as both spearmen and archers. The prompt says an ally mentioned only for position should be left out. This is the development stand-in, so I haven't counted it as a bug.

I edited no code. Testing left screenshots in the `agent` folder, plus an arena run and a friend room (as "QaTester") in the local game.

```json
{
  "claims": [
    { "claim": "planSchema and CompiledPlan carry orders {text, units, stance}, and compiled orders reach the client", "verdict": "works", "evidence": "With the fixture compiler, localStorage held text, units and stance after Fight (arena) and Lock in (friend room)." },
    { "claim": "Compiler prompt (rule 16) makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemy and positional units, and work across languages", "verdict": "not checked", "evidence": "The game runs on fixtures. I only read the prompt text." },
    { "claim": "COMPILER_VERSION bumped to 14; orders optional for old DB rows", "verdict": "not checked", "evidence": "Seen in the diff. Old database rows were not exercised." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags appeared and the weather line was omitted. 'Spearmen guard the archers.' was tagged with both spearmen and archers." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "pnpm compile:try was not run." },
    { "claim": "rememberOrders runs right after prepare() and persists compiled.orders", "verdict": "works", "evidence": "Orders were saved with tags in both the arena and friend room flows. A failing fight was not tested." },
    { "claim": "Legacy {text} entries read as units [] / stance null, shown under All and General, and upgraded on recompile", "verdict": "works", "evidence": "Legacy-only entries showed as 'All units' with no filter controls. Mixed with tagged entries, the legacy one appeared under All and General. A legacy Archers line became units ['archers'], offensive after Fight." },
    { "claim": "sword and shield icons added", "verdict": "works", "evidence": "Both render on chips and order rows." },
    { "claim": "Unit filter chips: All, each unit present with its sprite, and General", "verdict": "works", "evidence": "With All stances selected, each chip filtered correctly and only present units were listed. Narrow-screen clipping is reported as a bug." },
    { "claim": "Stance filter chips filter past orders (All stances, Offensive, Defensive)", "verdict": "broken", "evidence": "Stance alone filters correctly, but choosing Offensive or Defensive ignores the selected unit chip." },
    { "claim": "With all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading shows the sword icon." },
    { "claim": "Each order row shows unit tokens (or soldiers icon) plus the stance icon", "verdict": "works", "evidence": "Correct icons on rows. Rows with many units squeeze the text, reported as a bug." },
    { "claim": "pnpm check passes (PR says not run)", "verdict": "not checked", "evidence": "The checkout has no node_modules and I did not install them." }
  ],
  "bugs": [
    { "title": "Stance filter discards the unit filter", "steps": "Have past orders for several units. Open Past orders, click Shield Infantry, then Offensive.", "expected": "Only offensive Shield Infantry orders, or the empty message.", "actual": "The Archers and Cavalry offensive orders are listed while Shield Infantry stays pressed. The same happens with other unit chips and with Defensive." },
    { "title": "Filter chips hidden and panel overflows on narrow screens", "steps": "At 390px or 320px wide, open Past orders with orders for all unit types (seeded in localStorage).", "expected": "All chips reachable, with no horizontal page scroll.", "actual": "At 390px, Shock Infantry is cut off and Cavalry, Archers, Catapults and General are hidden in an overflow:hidden row. Forget buttons end at x=394, past the panel (364) and the screen. The page scrolls sideways by 4px at 390 and 74px at 320, and by 0 with the panel closed." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with at least one defensive order and All stances selected.", "expected": "Shield icon on the Defensive heading.", "actual": "Sword icon, drawn in the defensive colour." },
    { "title": "Multi-unit orders are truncated by their icons", "steps": "Open Past orders at 1280px wide with a long order tagged with five units (seeded in localStorage).", "expected": "The order text stays readable.", "actual": "The text column is 77px wide (64px at 390px) and the order is cut off with an ellipsis after three lines." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders in the dev build and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
