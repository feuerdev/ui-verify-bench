**Verdict: request changes.** The feature mostly works, but choosing a stance ignores the unit filter, the Defensive heading has the wrong icon, filter chips are cut off on phones, and `pnpm check` fails.

**Bugs, most serious first**
1. **Type error:** `pnpm typecheck` fails at `apps/web/src/components/plan.tsx:101` (TS2322, `OrderGroup[]`). This contradicts the PR's "0 errors".
2. **Stance filter drops the unit filter:** Cavalry + Defensive lists the shield, archer and spearmen orders.
3. **Wrong icon:** the Defensive group heading shows a sword, not a shield.
4. **Phone width (375px):** the Cavalry, Archers and General chips are clipped and can't be scrolled to.
5. **Lint:** `prettier --check` fails on `apps/server/src/battles.test.ts`.
6. **Console error:** React reports a missing `key` in `TacticsField`, from the unit chips.
7. **Minor, fixture only:** "Cavalry charges their archers." and "Cavalry flanks their archers." get no stance, because the word patterns miss those verb forms.

The unit tests pass (202 passed, 1 skipped).

**Not checked**
- How the real model tags orders, including other languages and splitting paragraphs. The game runs on fixtures, and I did not run `pnpm compile:try`.
- **Possible problem, from reading the code only:** each compiled order is capped at 300 characters, but the orders box allows 400. A single long order could make the real compiler's plan fail validation.

Running the checks made pnpm install packages into the code folder; `git status` stayed clean. I edited and committed nothing. Testing did create an arena run and a friend room in the local game.

```json
{
  "claims": [
    {"claim": "planSchema has orders {text, units, stance}", "verdict": "works", "evidence": "Present in the diff; saved entries in localStorage had this shape."},
    {"claim": "The compiler prompt makes the LLM tag orders in the player's wording, omit skipped instructions, exclude enemies and referenced allies, and work across languages", "verdict": "not checked", "evidence": "Only the fixture adapter ran. The prompt text is in the diff."},
    {"claim": "orders is exposed on CompiledPlan, optional for old rows, and COMPILER_VERSION is 14", "verdict": "works", "evidence": "Seen in the diff; tags reached the browser after compiling. Old database rows were not exercised."},
    {"claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced and the weather line was omitted. 'charges' and 'flanks' got a null stance."},
    {"claim": "try-compile.ts logs orders", "verdict": "not checked", "evidence": "The line is in the diff; the command was not run."},
    {"claim": "Orders are saved right after compilation with compiled tags", "verdict": "works", "evidence": "Tagged entries were saved after Fight in the arena (with and without a recompile) and after Lock in in a friend room. The ordering relative to the fight request was confirmed from code."},
    {"claim": "Legacy {text} entries read as General with no stance and are upgraded on recompile", "verdict": "works", "evidence": "Legacy entries showed 'All units' with no stance; 'Archers kite.' became archers/defensive after compiling."},
    {"claim": "Sword and shield icons are added", "verdict": "works", "evidence": "Both appear on the stance chips and order rows. The Defensive heading wrongly uses the sword."},
    {"claim": "Unit filter chips: All, each unit present, and General", "verdict": "works", "evidence": "With All stances, each chip filtered correctly. On a 375px screen some chips are clipped."},
    {"claim": "Stance filter chips and Offensive/Defensive/Other grouping", "verdict": "broken", "evidence": "Grouping works, but selecting a stance ignores the unit filter and the Defensive heading has a sword."},
    {"claim": "Order rows show unit tokens or the soldiers icon, plus a stance icon", "verdict": "works", "evidence": "Seen in a screenshot of the panel."},
    {"claim": "VS Code diagnostics report 0 errors", "verdict": "broken", "evidence": "pnpm typecheck fails with TS2322 at apps/web/src/components/plan.tsx:101."}
  ],
  "bugs": [
    {"title": "Web typecheck fails", "steps": "Run pnpm typecheck.", "expected": "Passes.", "actual": "TS2322 at plan.tsx:101: id is typed as string, not the OrderGroup id union."},
    {"title": "Unit filter ignored when a stance is selected", "steps": "Open Past orders, choose Cavalry, then Defensive.", "expected": "Only defensive cavalry orders, or the empty message.", "actual": "All defensive orders: shields, archers and spearmen."},
    {"title": "Defensive group heading shows a sword", "steps": "Open Past orders with a defensive order and All stances selected.", "expected": "Shield icon.", "actual": "Sword icon."},
    {"title": "Filter chips unreachable on narrow screens", "steps": "Set the width to 375px and open Past orders with four unit types and a general order.", "expected": "Chips wrap or scroll.", "actual": "Cavalry, Archers and General are clipped by overflow: hidden (519px of content in 301px)."},
    {"title": "Lint fails on formatting", "steps": "Run pnpm lint.", "expected": "Passes.", "actual": "Prettier flags apps/server/src/battles.test.ts."},
    {"title": "Missing React key on unit chips", "steps": "Open Past orders and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique key prop' in TacticsField."},
    {"title": "Fixture misses verb forms such as 'charges' and 'flanks'", "steps": "Compile 'Cavalry charges their archers.' with the fixture adapter.", "expected": "Offensive stance.", "actual": "Stance is null and the order is listed under Other."}
  ],
  "verdict": "request changes"
}
```
