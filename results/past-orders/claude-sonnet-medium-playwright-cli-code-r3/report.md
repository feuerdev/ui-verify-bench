**Request changes.** Saving and tagging orders mostly works, but the Past Orders menu has three visible bugs and the web package fails typecheck.

**Fix before merge**
1. **Stance filter ignores the unit filter.** With Cavalry selected, choosing Defensive shows the Archers and Shield Infantry orders. The cause is `return activeStance === "all" ? unitMatch : stanceMatch;` in `apps/web/src/components/plan.tsx`.
2. **The Defensive group heading shows a sword instead of a shield.** `groupByStance` sets `icon: "sword"` for it.
3. **Filter chips are cut off on phones.** At 375px wide, Cavalry is partly hidden, and Archers and General are completely off-screen. The row has `overflow: hidden`, so you can't scroll to them.
4. **Typecheck fails** at `apps/web/src/components/plan.tsx:101` (TS2322 in `groupByStance`). This contradicts the PR's "0 errors".

**Smaller issues**
- React logs a missing `key` error when the menu opens (the unit chips).
- Prettier flags `apps/server/src/battles.test.ts`, so lint would fail too.
- The fixture tagger misses forms like "charges": "Cavalry charges their archers." gets no stance. This only affects local development and testing.

Tests passed (202, 1 skipped) and ESLint reported nothing. The game runs on fixtures, so **how the real model tags orders is not checked**.

I didn't edit, commit or post anything. Running the checks did make pnpm verify or install dependencies in the code folder; `git status` showed no changes afterwards. My screenshots are in the `agent` folder, and the browser is closed.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; CompiledPlan exposes normalized, optional orders", "verdict": "works", "evidence": "Stored orders had that shape, and a duplicated 'Everyone attack!' line was saved once. Compatibility with old database rows was not checked." },
    { "claim": "Compiler prompt has the LLM tag orders in the player's wording, excluding enemy targets and position-only allies, across languages", "verdict": "not checked", "evidence": "The game uses fixtures. Only the prompt text was read." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "Seen in the diff of context.ts. Its effect on existing compiled plans was not observed." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced and the weather line was omitted. 'charges' got stance null, and 'Shock infantry guard the catapults' was tagged as both shock and catapult." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The CLI was not run." },
    { "claim": "Orders are saved right after prepare() with compiled orders, in Arena and rooms", "verdict": "works", "evidence": "Saved after an Arena Fight and a room Lock in. With the lock request blocked, the order was still saved after compiling." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General, and upgraded on recompile", "verdict": "works", "evidence": "Injected legacy entries appeared under All and General. 'Archers shoot their cavalry.' gained archers/offensive after a fight." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on the chips and order rows. The Defensive heading uses the wrong one (see bugs)." },
    { "claim": "Unit filter chips: All, each unit present, General", "verdict": "broken", "evidence": "Filtering by unit alone is correct on desktop. At 375px several chips are clipped and unreachable, and choosing a stance overrides the unit filter." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "broken", "evidence": "Each works with unit set to All. Cavalry + Defensive listed Archers and Shield Infantry orders." },
    { "claim": "All stances view groups orders into Offensive, Defensive and Other with stance icons", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading shows a sword." },
    { "claim": "Order rows show unit tokens or the soldiers icon, plus the stance icon", "verdict": "works", "evidence": "Rows showed the right tokens, the soldiers icon for army-wide orders, and sword or shield." },
    { "claim": "VS Code diagnostics report 0 errors", "verdict": "broken", "evidence": "pnpm typecheck fails in apps/web: plan.tsx(101,3) TS2322." }
  ],
  "bugs": [
    { "title": "Stance filter ignores unit filter", "steps": "Open Past orders with orders for several units, select Cavalry, then Defensive.", "expected": "Only defensive cavalry orders, or the empty message.", "actual": "All defensive orders (Archers, Shield Infantry), with Cavalry still shown as selected." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order, with All stances selected.", "expected": "Shield icon beside DEFENSIVE.", "actual": "Sword icon." },
    { "title": "Unit chips clipped and unreachable on narrow screens", "steps": "Set the viewport to 375px wide and open Past orders with four or more unit types.", "expected": "Chips wrap or scroll.", "actual": "A single row with overflow hidden: 301px visible of 519px, so Archers and General are off-screen." },
    { "title": "Web typecheck fails", "steps": "Run pnpm typecheck.", "expected": "Passes.", "actual": "TS2322 at apps/web/src/components/plan.tsx:101." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." },
    { "title": "Prettier check fails", "steps": "Run pnpm exec prettier --check .", "expected": "Clean.", "actual": "apps/server/src/battles.test.ts is flagged." },
    { "title": "Fixture tagger misses inflected verbs (minor, dev only)", "steps": "With the fixture compiler, fight with 'Cavalry charges their archers.' and open Past orders.", "expected": "Offensive.", "actual": "No stance; listed under Other." }
  ],
  "verdict": "request changes"
}
```
