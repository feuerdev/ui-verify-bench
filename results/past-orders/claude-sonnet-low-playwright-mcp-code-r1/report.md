**Request changes.** I found four bugs. The worst is that choosing Offensive or Defensive makes the unit filter do nothing. Tagging, saving and reading old saved orders all worked with the fixture compiler.

**Bugs**
1. **Unit and stance filters don't combine.** "Archers" + "Offensive" shows the cavalry order and the army-wide order too. The cause is `apps/web/src/components/plan.tsx`, which returns only `stanceMatch` once a stance is selected.
2. **The Defensive group heading has a sword.** It should be a shield (`groupByStance`, same file). The row icons and the filter chip are correct.
3. **Unit chips are cut off on phones.** At 375px wide, Archers and General are off-screen and Cavalry is partly hidden. The row uses `nowrap` with `overflow: hidden` (`controls.css`), so you can't swipe to them.
4. **React logs a missing `key` error** when Past orders opens, because the unit chips have no `key`.

**Not covered**
- **Real compiler:** the game runs on fixtures, so I couldn't test how an actual model tags or splits orders, or handles other languages.
- **Possible risks from reading the code, not observed:**
  - An order over 300 characters returned by the model would fail schema validation.
  - If the model splits or rewords a line, the "Added" state (an exact line match) may not recognise it.
- **Fixture tags:** "Shield guard the archers." was tagged as both shield and archers, though archers are only the ally being guarded. This comes from the fixture's simple heuristic and says nothing about the real prompt.
- **Not run:** `pnpm check`, `pnpm compile:try` and the compile-failure path.

I edited no repository files. The browser is closed; my two screenshots (`past.png`, `mobile.png`) are in the `agent` working folder. The testing did create an arena run and a friend room in the local game.

```json
{
  "claims": [
    { "claim": "Compiled plans carry orders with text, units and stance", "verdict": "works", "evidence": "With the fixture compiler, saved entries had text, units and stance after Fight and Lock in." },
    { "claim": "LLM prompt tags orders in the player's wording, splits them, excludes enemy targets and position-only allies, and works across languages", "verdict": "not checked", "evidence": "The game runs on fixtures; no real model was called." },
    { "claim": "Skipped instructions are omitted from orders", "verdict": "works", "evidence": "The weather line was not saved (fixture compiler only)." },
    { "claim": "compile.ts normalizes orders; orders is optional for existing DB rows; COMPILER_VERSION is 14", "verdict": "not checked", "evidence": "Seen in the diff; old database rows and duplicate or unordered model output were not exercised." },
    { "claim": "Fixture compiler produces unit and stance tags", "verdict": "works", "evidence": "For example, 'Archers kite and keep away.' was tagged archers/defensive and 'Cavalry charge the enemy archers.' cavalry/offensive." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "Orders are saved right after prepare() with compiled.orders", "verdict": "works", "evidence": "localStorage held the tagged orders after Fight in the arena and after Lock in in a friend room, while the opponent was still building." },
    { "claim": "Legacy {text} entries read as untagged and shown under All and General", "verdict": "works", "evidence": "Seeded legacy entries appeared with the 'All units' icon. With only legacy entries no chips are shown; they are all listed." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "Legacy 'Spearmen hold the line.' became spearmen/defensive after Fight." },
    { "claim": "Sword and shield SVG icons", "verdict": "works", "evidence": "Both render on the stance chips and order rows." },
    { "claim": "Unit filter chips: All, each present unit with sprite token, and General", "verdict": "broken", "evidence": "Correct on desktop with All stances, but ignored when a stance is selected, and clipped at 375px." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "broken", "evidence": "Choosing a stance filters by stance alone and discards the selected unit." },
    { "claim": "All stances groups orders into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading shows a sword icon." },
    { "claim": "Order rows show unit tokens or soldiers icon plus stance icon", "verdict": "works", "evidence": "Screenshot showed correct tokens, the soldiers icon for the army-wide order, and sword or shield." },
    { "claim": "pnpm check passes (PR says not run; editor reported 0 TypeScript errors)", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance is selected", "steps": "Have offensive orders for several units. Open Past orders, choose Archers, then Offensive.", "expected": "Only offensive archer orders.", "actual": "All offensive orders, including the cavalry and army-wide ones, while Archers is the selected unit." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with All stances selected and at least one defensive order.", "expected": "Shield icon on the Defensive heading.", "actual": "Sword icon." },
    { "title": "Unit filter chips unreachable on narrow screens", "steps": "Set the viewport to 375px wide and open Past orders with four unit types and a General order.", "expected": "All chips visible by wrapping or scrolling.", "actual": "Row is 519px of content in 301px with overflow hidden; Archers and General are off-screen and Cavalry is clipped." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders in the dev build and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
