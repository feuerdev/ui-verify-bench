**Verdict: request changes.** Saving and tagging orders works with the fixture compiler, but the Past Orders menu has four bugs. All four are in `TacticsField` or its CSS.

1. **The stance filter drops the unit filter.** This is the worst one. With Shield Infantry and Defensive both selected, the list also shows the Archers and Spearmen orders. The cause is `return activeStance === "all" ? unitMatch : stanceMatch;` in `apps/web/src/components/plan.tsx`; it should require both matches.
2. **The Defensive group heading has a sword.** `groupByStance` sets `icon: "sword"` for that group. The row icons and the filter chip correctly use a shield.
3. **Filter chips are cut off on phones.** At 375px the Cavalry chip is clipped, and Archers and General are off screen. The row is 519px wide in a 301px box with `overflow: hidden`.
4. **React reports a missing `key` prop.** The unit filter chips are rendered without one.

**Not checked:**
- **Real compiler:** I couldn't test how a real LLM tags orders under prompt rule 16, including other languages and splitting paragraphs.
- **Command-line checks:** I didn't run `pnpm check` or `pnpm compile:try`.
- **Unchanged Arena orders:** my repeat fight recompiled, so saving without a recompile wasn't exercised.

The fixture compiler tagged "Archers stay behind the shields and shoot" as offensive. That comes from its keyword heuristic and says nothing about the real compiler.

I changed no files in the repository. The browser is closed; testing left an Arena run and a Friends room in the local game.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; CompiledPlan exposes them", "verdict": "works", "evidence": "Orders saved after Fight and Lock in carried text, units and stance from the fixture compiler." },
    { "claim": "Real LLM tags orders per prompt rule 16 (own wording, splitting, omitting skipped, excluding enemy and positional units, any language)", "verdict": "not checked", "evidence": "The game runs on fixtures; the prompt was only read." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "Seen in the diff of context.ts; its effect on existing compiled plans was not tested." },
    { "claim": "orders is optional for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "No pre-existing database row was exercised." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "'Shield infantry hold the line.' was tagged shield/defensive and 'Everyone attack!' []/offensive. The weather line was omitted." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "CLI not run; the added line was seen in the diff." },
    { "claim": "Orders are saved right after compilation with compiled tags (Arena and Friends)", "verdict": "works", "evidence": "localStorage held tagged entries after an Arena Fight, and after a Friends Lock in while the guest was still building. An Arena fight without recompiling was not exercised." },
    { "claim": "Legacy {text} entries read as untagged (All and General) and upgrade when recompiled", "verdict": "works", "evidence": "'Old legacy order' showed under All and General. A legacy 'Cavalry charge the enemy archers.' became cavalry/offensive after compiling." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on the filter chips and order rows." },
    { "claim": "Unit filter chips: All, each present unit with sprite, General", "verdict": "works", "evidence": "With All stances selected, each chip showed only its matching orders. Narrow screens and combined filtering are reported separately." },
    { "claim": "Stance filter chips filter the past orders", "verdict": "broken", "evidence": "Choosing a stance ignores the selected unit: Shield Infantry + Defensive also listed Archers and Spearmen orders." },
    { "claim": "Orders grouped into Offensive, Defensive, Other with stance icons", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading shows a sword instead of a shield." },
    { "claim": "Order rows show unit tokens or soldiers icon plus stance icon", "verdict": "works", "evidence": "Rows showed the unit sprite or soldiers icon, with a sword, shield or no stance icon as tagged." },
    { "claim": "pnpm check passes / VS Code reports 0 TypeScript errors", "verdict": "not checked", "evidence": "Neither was run." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the unit filter", "steps": "Open Past orders with tagged orders for several units. Select Shield Infantry, then Defensive.", "expected": "Only defensive Shield Infantry orders.", "actual": "All defensive orders, including Archers and Spearmen, while the Shield Infantry chip stays pressed." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with All stances selected and at least one defensive order.", "expected": "Shield icon on the Defensive heading.", "actual": "Sword icon." },
    { "title": "Unit filter chips unreachable on narrow screens", "steps": "Open Past orders at 375x800 with orders for four units and a general order.", "expected": "All chips visible by wrapping, or reachable by scrolling.", "actual": "Cavalry is clipped and Archers and General are off screen; the row has overflow hidden (519px of content in 301px)." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with a unit-tagged order and check the console in the dev build.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
