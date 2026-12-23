**Request changes.** Saving tagged orders works, but the stance filter, the Defensive heading and the narrow-screen filter chips are broken, and typecheck fails.

- **Stance filter:** choosing Offensive or Defensive ignores the unit filter. With Shield Infantry and Offensive both selected, I got Archers, Cavalry and army-wide orders, and no shield order.
- **Heading icon:** the Defensive group heading shows a sword instead of a shield.
- **Narrow screens:** at 375px wide, the Archers and General chips are cut off and can't be scrolled to.
- **`pnpm check`:** typecheck fails at `apps/web/src/components/plan.tsx:101`, and Prettier flags `apps/server/src/battles.test.ts`. The PR's "0 errors" diagnostics claim doesn't hold.
- **Console:** React warns about a missing `key` in `TacticsField`.

**Side effects of my testing**
- Running the checks made `pnpm` install dependencies into the code folder's `node_modules` first. `git status` stayed clean.
- In the game I created an Arena run and a duel room. I also edited the browser's saved past orders to add old-style entries and blocked one fight request.
- I closed both game pages I opened.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; units only directed allied types, [] for army-wide", "verdict": "works", "evidence": "Saved orders after real fights had this shape, e.g. 'Everyone attack the nearest enemy.' with units [] and stance offensive. This was with the fixture compiler." },
    { "claim": "LLM compiler prompt tags orders in the player's wording, omits skipped ones, excludes enemy targets and positional allies, works across languages", "verdict": "not checked", "evidence": "The game runs on fixtures. I only read rule 16 in the prompt." },
    { "claim": "CompiledPlan.orders is normalized and exposed; optional for old DB rows", "verdict": "not checked", "evidence": "The compile response included orders, with units listed in roster order. I did not exercise old DB rows, trimming or de-duplication by the server." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The compile response signature had compiler \"14\"." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Offensive, defensive and null stances and unit tags were produced, and the weather line was omitted. 'enemy spearmen' and 'behind the cavalry' were excluded. 'Spearmen guard the archers.' was tagged with both spearmen and archers, a limit of the heuristic." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "I did not run it, since it uses a .env and a real compiler. The log line is in the diff." },
    { "claim": "rememberOrders runs right after prepare() and persists compiled.orders", "verdict": "works", "evidence": "Arena: with the fight request blocked, the server error showed and the orders were still saved with tags. Duel: after Lock in, the new tagged orders were first in localStorage." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Injected legacy entries showed under All and General with the army-wide icon, in the Other group." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "Legacy 'Cavalry charge the flank.' became units [cavalry], stance offensive after being added and compiled." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both appear on the stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit type present, General", "verdict": "works", "evidence": "With stance on 'All stances', All, General, Cavalry, Spearmen and Archers filtered correctly, and Shield Infantry did too. Chips are clipped on narrow screens (see bugs)." },
    { "claim": "Stance filter chips filter past orders together with the unit filter", "verdict": "broken", "evidence": "With Shield Infantry and Offensive pressed, the list showed Archers, Cavalry and army-wide offensive orders. With Cavalry and Defensive, it showed shield and spearmen orders." },
    { "claim": "Under All stances, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "All three headings appeared with the right orders. The Defensive heading has the wrong icon (see bugs)." },
    { "claim": "Order rows show unit tokens or the soldiers icon, plus a sword or shield", "verdict": "works", "evidence": "Seen in screenshots. Orders with no stance show only the unit icon." },
    { "claim": "VS Code diagnostics report 0 errors across the workspace", "verdict": "broken", "evidence": "pnpm typecheck fails with TS2322 at apps/web/src/components/plan.tsx(101,3)." },
    { "claim": "pnpm check (the PR says it was not run)", "verdict": "broken", "evidence": "I ran its three parts separately. Prettier fails on apps/server/src/battles.test.ts and typecheck fails. Tests: 201 passed, 1 skipped, 1 timed out at 5s; that file passed 10/10 when rerun alone." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the unit filter", "steps": "Open Past orders, press Shield Infantry, then Offensive.", "expected": "Only offensive shield orders, or the empty message.", "actual": "All offensive orders for every unit, while Shield Infantry still looks selected. plan.tsx returns only stanceMatch when a stance is chosen." },
    { "title": "Defensive group heading shows a sword", "steps": "Have a defensive past order and open Past orders with All stances.", "expected": "A shield icon next to DEFENSIVE.", "actual": "A sword icon. groupByStance sets icon \"sword\" for the defensive group." },
    { "title": "Filter chips cut off on narrow screens", "steps": "At 375px wide, open Past orders with several unit types saved.", "expected": "All chips reachable, by wrapping or scrolling.", "actual": "The unit row is 519px of content in 301px with overflow hidden and no wrapping. Cavalry is cut off, and Archers and General are invisible." },
    { "title": "Web typecheck fails", "steps": "Run pnpm typecheck.", "expected": "Passes.", "actual": "TS2322 in plan.tsx at groupByStance: id is widened to string." },
    { "title": "Lint fails on formatting", "steps": "Run pnpm lint.", "expected": "Passes.", "actual": "Prettier warns on apps/server/src/battles.test.ts. The previous commit's version of that file produced no warning." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders and read the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField. The presentUnits.map buttons have no key." }
  ],
  "verdict": "request changes"
}
```
