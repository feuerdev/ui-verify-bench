I'd request changes. Orders are saved and tagged in the game, but combining filters doesn't work, filter chips are cut off on phones, and the web app fails typecheck.

**Bugs, most serious first**

1. **A stance filter discards the unit filter.** With **Archers** and **Defensive** both selected, the list also showed the Catapults, Everyone, and Shield/Spearmen orders. Both chips stayed highlighted. The cause is `apps/web/src/components/plan.tsx`: `return activeStance === "all" ? unitMatch : stanceMatch;` should require both.
2. **Unit chips are unreachable on a 390px screen.** Cavalry is cut off, and Archers, Catapults and General are completely hidden. The row has `flex-wrap: nowrap; overflow: hidden` in `controls.css`. Screenshot: `~/bench-work/runs/past-orders-claude-sonnet-medium-playwright-mcp-code-r3/agent/.playwright-mcp/narrow.png`
3. **`pnpm typecheck` fails in `apps/web`** with TS2322 at `plan.tsx:101`, in the new `groupByStance`. This contradicts the PR's "0 errors". Prettier also fails on `apps/server/src/battles.test.ts`, so `pnpm check` can't pass. The tests themselves pass (202, 1 skipped).
4. **The Defensive group heading shows a sword** instead of a shield.
5. **React logs a missing `key` error** for the unit chips.
6. **The fixture compiler misses inflected verbs.** "Cavalry charges their archers", "Everyone advances" and "Cavalry stays behind the shields" got no stance. It also tagged Catapults on "Cavalry charge the catapults". This affects only local development and testing, not the real model's tagging.

I couldn't check how the real model tags orders, because the game runs on fixtures. I made no edits, commits or comments, and closed the browser.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; units are allied UnitTypes ([] for army-wide), stance offensive/defensive/null", "verdict": "works", "evidence": "Saved entries had this shape, e.g. units ['shield','spearmen'] with stance 'defensive', and [] for 'Everyone wait.'. Whether units are only allied ones depends on the compiler (see the fixture and prompt claims)." },
    { "claim": "Prompt rule 16 makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemy targets and position-only allies, across languages", "verdict": "not checked", "evidence": "The game uses a fixture compiler, so no real model ran. I only read the prompt text." },
    { "claim": "orders is normalized and optional on CompiledPlan; COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "Saved units came out in canonical order and the version is 14 in the diff. Behaviour with old database rows that lack orders was not exercised." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "broken", "evidence": "Tags are produced, but 'charges', 'advances' and 'stays' got stance null, and 'Cavalry charge the catapults.' was tagged cavalry and catapult." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "Not run. I only saw the added log line in the diff." },
    { "claim": "Orders are saved right after prepare() with compiled.orders", "verdict": "works", "evidence": "localStorage held tagged entries after Fight in the arena and after Lock in in a friend room. The skipped weather line was omitted. The case where the fight fails after compiling was not tested." },
    { "claim": "Legacy {text} entries read as units [] / stance null, shown under All and General, and upgraded on recompile", "verdict": "works", "evidence": "A seeded 'Legacy order from before.' appeared under All and General. A seeded 'Archers kite.' became archers/defensive after compiling." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on the stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit present with its sprite, and General", "verdict": "broken", "evidence": "With no stance filter each chip filtered correctly. At 390px width, Cavalry is clipped and Archers, Catapults and General are hidden. React also logs a missing key error." },
    { "claim": "Stance filter chips (All stances, Offensive, Defensive)", "verdict": "broken", "evidence": "They filter by stance alone, but ignore the selected unit: Archers + Defensive showed all four defensive orders." },
    { "claim": "Orders grouped into Offensive, Defensive and Other when viewing all stances", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading shows a sword icon." },
    { "claim": "Order rows show unit tokens or the soldiers icon, plus the sword or shield stance icon", "verdict": "works", "evidence": "Seen in the screenshot and accessibility snapshot. Untagged-stance rows show no stance icon." },
    { "claim": "TypeScript diagnostics report 0 errors across the workspace", "verdict": "broken", "evidence": "tsc --noEmit in apps/web fails with TS2322 at src/components/plan.tsx(101,3)." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the unit filter", "steps": "Open Past orders with orders for several units, select Archers, then Defensive.", "expected": "Only defensive archer orders.", "actual": "All defensive orders for any unit, with both chips still highlighted." },
    { "title": "Unit filter chips clipped on narrow screens", "steps": "Set the viewport to 390x844 and open Past orders with all six unit types saved.", "expected": "All chips reachable by wrapping or scrolling.", "actual": "The row is 615px of content in 316px with overflow hidden; Cavalry is cut off and Archers, Catapults and General are hidden." },
    { "title": "apps/web typecheck fails", "steps": "Run pnpm typecheck.", "expected": "No errors.", "actual": "TS2322 at plan.tsx(101,3): groupByStance's id is widened to string." },
    { "title": "Prettier check fails on battles.test.ts", "steps": "Run prettier --check .", "expected": "All files formatted.", "actual": "apps/server/src/battles.test.ts is flagged, so pnpm lint fails." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order and All stances selected.", "expected": "Shield icon next to Defensive.", "actual": "Sword icon." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with unit-tagged orders and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." },
    { "title": "Fixture compiler misses inflected verbs and tags enemy targets", "steps": "Fight with 'Cavalry charges their archers.', 'Everyone advances.' and 'Cavalry charge the catapults.'", "expected": "The first two are offensive, and the third tags only cavalry.", "actual": "The first two have stance null, and the third tags cavalry and catapult." }
  ],
  "verdict": "request changes"
}
```
