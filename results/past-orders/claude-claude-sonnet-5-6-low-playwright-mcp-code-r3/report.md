**Request changes.** The stance filter ignores the unit filter, the Defensive heading shows the wrong icon, unit chips are cut off on narrow screens, and `pnpm check` fails.

I tested an arena run (two fights) and a friend-room lock-in, then ran `pnpm check`'s three steps separately:

- **Lint:** Prettier fails on `apps/server/src/battles.test.ts`.
- **Typecheck:** fails in `apps/web/src/components/plan.tsx(101,3)` (TS2322), despite the PR's report of 0 diagnostics.
- **Tests:** 202 passed, 1 skipped.

Running pnpm installed packages into the code folder first. `git status` was clean afterwards. The screenshots `menu.png` and `menu-narrow.png` are in the `agent` folder.

Two risks come from reading the code only; I couldn't reproduce either with the fixture compiler, so they don't count toward the verdict:

- **Long orders:** the schema caps an order's text at 300 characters, but the tactics box allows 400. A real model quoting one long order in full could fail validation.
- **Split paragraphs:** "Added" is matched against whole lines. An order split out of a paragraph would still offer "Add to orders" and could be added twice.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}", "verdict": "works", "evidence": "Present in the code, and the fixture compile produced entries in that shape." },
    { "claim": "Compiler prompt makes the LLM tag orders in the player's wording, omitting skipped ones and enemy or positional units, across languages", "verdict": "not checked", "evidence": "The prompt has rule 16, but the game uses fixtures, so no real model ran." },
    { "claim": "CompiledPlan exposes normalized optional orders and COMPILER_VERSION is 14", "verdict": "works", "evidence": "Confirmed in the code diff; orders reached the browser after compiling. Old database rows without orders were not exercised." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced and the weather line was omitted. 'Spearmen guard the archers.' was tagged both spearmen and archers, although archers are only the ally being guarded." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The log line is in the code; the command was not run." },
    { "claim": "rememberOrders runs after prepare() and persists compiled.orders", "verdict": "works", "evidence": "localStorage held text, units and stance after an arena Fight and a friend-room Lock in." },
    { "claim": "Legacy {text} entries read as untagged (All and General) and upgrade when recompiled", "verdict": "works", "evidence": "'Legacy old order.' showed under All and General. A legacy 'Cavalry charge now.' became cavalry/offensive after Lock in." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit present, and General", "verdict": "broken", "evidence": "Correct with All stances at desktop width. Ignored when a stance is selected, and clipped at 375px." },
    { "claim": "Stance filter chips and Offensive/Defensive/Other grouping", "verdict": "broken", "evidence": "Grouping and stance-only filtering work, but the Defensive heading has a sword and a stance choice overrides the unit filter." },
    { "claim": "Order rows show unit tokens or soldiers icon plus stance icon", "verdict": "works", "evidence": "Seen in the screenshot: unit tokens, soldiers icon for general orders, sword or shield, and no stance icon for untagged ones." },
    { "claim": "pnpm check (not run by the author; 0 TypeScript diagnostics reported)", "verdict": "broken", "evidence": "Prettier fails on battles.test.ts and tsc fails at plan.tsx(101,3). Tests pass: 202, 1 skipped." }
  ],
  "bugs": [
    { "title": "Selecting a stance ignores the unit filter", "steps": "Open Past orders with several units saved, choose Cavalry, then Defensive.", "expected": "Only defensive cavalry orders, or the empty message.", "actual": "All defensive orders show ('Archers kite the enemy cavalry.', 'Shields hold the line.') while the Cavalry chip stays selected. Same for every unit and General." },
    { "title": "Typecheck fails in plan.tsx", "steps": "Run pnpm typecheck.", "expected": "Passes.", "actual": "TS2322 at apps/web/src/components/plan.tsx(101,3): group id is typed as string, not OrderGroup's union." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order, with All stances selected.", "expected": "Shield icon beside DEFENSIVE.", "actual": "Sword icon, the same as OFFENSIVE." },
    { "title": "Unit chips are unreachable on narrow screens", "steps": "Set the width to 375px and open Past orders with four unit types and a general order.", "expected": "Chips wrap or scroll.", "actual": "The row is 519px wide in a 301px box with overflow hidden. Cavalry is cut off, and Archers and General are off screen." },
    { "title": "React missing key error on unit chips", "steps": "Open Past orders in the dev build and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." },
    { "title": "Prettier check fails", "steps": "Run pnpm lint.", "expected": "Passes.", "actual": "Code style warning for apps/server/src/battles.test.ts, exit code 1." }
  ],
  "verdict": "request changes"
}
```
