## Verification of the past-orders PR in the running game

I played through a real run in the browser (Start a run → recruit → write orders → Fight → Next round) with the fixture compiler. I used the UI for everything except one step: for the legacy-format test I wrote the `two-generals-past-orders` localStorage key directly. I also fetched the root page with curl once to check the server responded (HTTP 200); I did not call any API. I closed the browser at the end. I did not run `pnpm check` or the test suite.

**What works:** compiled orders are saved with unit and stance tags after Fight. Unit chips, stance chips, the Offensive/Defensive/Other grouping, and the row icons all render and behave as described. Legacy entries are upgraded when the same order is compiled again.

**What's broken:** the unit filter is ignored whenever a stance filter is active. The General chip also disappears when every saved order is untagged. Opening Past orders logs a React key warning.

Screenshot of the menu with All selected: `/private/tmp/claude-501/s/935121527856/scratchpad/past-orders-all.png`

### Bugs

1. **Unit filter is dropped when a stance filter is active.** Reproduced twice. The cause is in `apps/web/src/components/plan.tsx`: `return activeStance === "all" ? unitMatch : stanceMatch;` discards `unitMatch` whenever a stance is selected.
2. **General chip is missing when no unit-tagged orders exist.** The unit filter block only renders when `presentUnits.length > 0`, so the General chip is never shown for untagged-only history.
3. **React key warning (minor).** The unit chip `presentUnits.map(...)` has no `key`. The console logs `Each child in a list should have a unique "key" prop` when Past orders is opened.

### Claims

```json
{
  "claims": [
    { "claim": "Compiled orders are tagged with units and stance and saved to localStorage right after compilation (fixture path)", "verdict": "works", "evidence": "After Fight, localStorage held e.g. {text:'Shield infantry hold the center.', units:['shield'], stance:'defensive'}, {text:'Everyone attack!', units:[], stance:'offensive'}, and {text:'Shock infantry keep the line.', units:['shock'], stance:null}." },
    { "claim": "Units list only the directed allied unit types; enemy targets are excluded (fixture heuristic)", "verdict": "works", "evidence": "'Cavalry charge the enemy archers.' was stored with units ['cavalry'] only; archers were not included." },
    { "claim": "Unit filter chips: All, each unit type present in past orders with its token, and General for untagged orders", "verdict": "works", "evidence": "With mixed history the chips were All, Shield Infantry, Spearmen, Cavalry, Archers, General (Shock Infantry appeared once a shock order was saved). Selecting Cavalry showed only the cavalry order. The unit-only filters work; the combined case is broken (see bug 1)." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips rendered with the sword and shield icons in the screenshot; Offensive and Defensive filter correctly on their own." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "With 'Shock infantry keep the line.' (stance null) saved, the list showed Offensive, Defensive and Other headings with the expected entries under each." },
    { "claim": "Order rows show the affected unit token(s), or the soldiers icon for army-wide orders, plus the sword/shield stance icon", "verdict": "works", "evidence": "Screenshot shows unit tokens on the tagged rows, the soldiers icon on 'Everyone attack!', and sword/shield icons on the stance-tagged rows." },
    { "claim": "Legacy {text} entries are read as units [] and stance null, shown under All and General", "verdict": "broken", "evidence": "Seeding [{\"text\":\"Legacy hold the bridge.\"}] showed the entry under All (flat list with the 'All units' icon), but no filter controls rendered at all, so General could not be selected (bug 2)." },
    { "claim": "Legacy entries are upgraded when the order is recompiled", "verdict": "works", "evidence": "Seeded {text:'Everyone attack!'} with no tags; after Fight it became {units:[], stance:'offensive'}." },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "The entries appeared in localStorage immediately after Fight, before the battle result was reached." },
    { "claim": "Unit and stance filters are usable together", "verdict": "broken", "evidence": "Cavalry + Defensive showed 'Shield infantry hold the center.' (a Shield Infantry order). Cavalry + Offensive showed Archers, Spearmen and 'Everyone attack!' as well as Cavalry (bug 1)." },
    { "claim": "Compiler prompt tags orders in the player's wording, omits skipped instructions, excludes allies used only for positioning, and works across languages", "verdict": "not checked", "evidence": "The live LLM compiler was not run; only the fixture adapter was exercised." },
    { "claim": "Fixture heuristic produces unit and stance tags for local dev", "verdict": "works", "evidence": "Tags were produced for every order I entered (see the first claim)." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "pnpm compile:try was not run." },
    { "claim": "COMPILER_VERSION bumped to \"14\"", "verdict": "works", "evidence": "Read in apps/server/src/compiler/context.ts:13 (export const COMPILER_VERSION = \"14\")." },
    { "claim": "pnpm check passes / verification status in PR description", "verdict": "not checked", "evidence": "I did not run pnpm check or any tests." }
  ],
  "bugs": [
    { "title": "Unit filter is ignored when a stance filter is active", "steps": "Start a run, recruit squads, enter orders for at least Cavalry (defensive stance) and Shield Infantry (defensive) and Cavalry (offensive) and Archers, fight a round, go to the next round's Tactics step, open Past orders, click the Cavalry chip, then click the Defensive chip.", "expected": "Only defensive orders that involve Cavalry are shown; with none present, 'No past orders match this filter.'", "actual": "'Shield infantry hold the center.' (a Shield Infantry order) is shown. With Cavalry + Offensive, Archers, Spearmen and 'Everyone attack!' are also shown. Cause: plan.tsx `return activeStance === \"all\" ? unitMatch : stanceMatch;` drops unitMatch." },
    { "title": "General filter chip missing when no unit-tagged orders exist", "steps": "In the browser, set localStorage key two-generals-past-orders to [{\"text\":\"Legacy hold the bridge.\"}], reload, go to Tactics, open Past orders.", "expected": "The unit/stance filter controls render, including a General chip, since the PR says legacy entries are shown under General.", "actual": "No filter controls render at all; only the flat list is shown. The unit control block is gated on presentUnits.length > 0 (plan.tsx), so General is unreachable." },
    { "title": "React key warning in unit filter chips (minor)", "steps": "Build past orders with at least one unit tag, open Past orders, check the console.", "expected": "No React warnings.", "actual": "Console logs 'Each child in a list should have a unique \"key\" prop' — the presentUnits.map in TacticsField has no key." }
  ],
  "verdict": "request changes"
}
```
