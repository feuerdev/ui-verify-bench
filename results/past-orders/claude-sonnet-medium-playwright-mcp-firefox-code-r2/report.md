**Request changes.** Orders are tagged and saved correctly after compiling, but stance filtering and the Defensive heading are wrong, and chips are cut off on phones. I tested on the fixture compiler, so this says nothing about how a real model tags orders.

**Bugs, most serious first**
1. **The unit filter is ignored once a stance is picked.** Cavalry + Defensive lists the shield, "Everyone" and cavalry/archers orders. The cause is in `apps/web/src/components/plan.tsx`: `return activeStance === "all" ? unitMatch : stanceMatch` should require both.
2. **The "Defensive" group heading shows a sword.** `groupByStance` sets `icon: "sword"` where it should be `"shield"`. The filter chip and row icons are correct.
3. **On a 375px screen, unit chips are cut off and can't be scrolled to.** Cavalry, Archers, Catapults and General sit off-screen. The `width < 600px` rule in `controls.css` sets `nowrap` with `overflow: hidden`.
4. **React logs a missing `key` error when Past Orders opens.** The unit chips in `presentUnits.map` have no `key`.

**Not checked**
- **Real model tagging:** the prompt rules, including other languages and leaving out enemy units, need `pnpm compile:try` with a real model.
- **`pnpm check`:** I didn't run it, as the repository copy has no installed dependencies.
- **Possible risk, from reading the code:** `orders` is strictly validated (at most 20, text of 1–300 characters). A model that exceeds this could fail the whole compile, not just the tags.

Testing left a few arena battles, a friend room named "Tester" and test entries in the browser's past orders.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; compiled orders carry unit and stance tags", "verdict": "works", "evidence": "With the fixture compiler, saved entries held text, units and stance, e.g. 'Shield infantry hold the line' -> [shield], defensive." },
    { "claim": "The LLM prompt tags orders in the player's wording, omits skipped ones, excludes enemy and positional units, and works across languages", "verdict": "not checked", "evidence": "The game runs on fixtures. I read the prompt change but ran no real model." },
    { "claim": "compile.ts normalizes and exposes optional orders; old database rows without them stay compatible", "verdict": "not checked", "evidence": "New compiles returned orders. I had no old database rows to test." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "Seen in apps/server/src/compiler/context.ts (code reading only)." },
    { "claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Cavalry, shield, archers, catapult, army-wide and no-stance orders were tagged; the weather line was left out." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The log line is in the code; I did not run the command." },
    { "claim": "Orders are saved right after compilation with their tags", "verdict": "works", "evidence": "Tags were saved on arena Fight, on a second Fight with unchanged orders, and on Lock in in a friend room." },
    { "claim": "Legacy {text} entries read as untagged, show under All and General, and upgrade when recompiled", "verdict": "works", "evidence": "A legacy entry showed as 'All units' under Other, with a General chip once tagged entries existed. Recompiling one gave it [shield], defensive." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on the stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit type present, and General", "verdict": "works", "evidence": "With stance set to All stances, each chip filtered correctly and only present unit types were listed. Combining with a stance, and narrow screens, fail as listed in bugs." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "broken", "evidence": "Picking a stance discards the selected unit filter." },
    { "claim": "All-stances view groups orders into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading shows a sword icon." },
    { "claim": "Order rows show unit tokens or the soldiers icon, plus the stance icon", "verdict": "works", "evidence": "Single and multiple unit tokens, the soldiers icon, and sword or shield all appeared correctly." },
    { "claim": "pnpm check / VS Code diagnostics report no errors", "verdict": "not checked", "evidence": "Not run; the repository copy has no node_modules." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is active", "steps": "Save orders for several units, open Past orders, pick Cavalry, then Defensive.", "expected": "Only defensive cavalry orders.", "actual": "All defensive orders, including shield infantry and army-wide ones. Cavalry + Offensive also lists an archers-only order." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order and All stances selected.", "expected": "Shield icon beside 'Defensive'.", "actual": "Sword icon." },
    { "title": "Unit chips clipped and unreachable on narrow screens", "steps": "At 375x812, save orders for several unit types and open Past orders.", "expected": "Chips wrap or scroll.", "actual": "The row is 741px of content in 301px with overflow hidden; Cavalry, Archers, Catapults and General are off-screen." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with tagged orders and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
