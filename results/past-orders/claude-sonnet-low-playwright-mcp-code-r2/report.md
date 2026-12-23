I recommend **requesting changes**. Tagging, saving and the legacy upgrade work in the game, but the filtering and grouping UI has real bugs.

**Bugs**
1. **The unit filter is ignored once a stance is picked.** "Archers" plus "Offensive" also lists the Shield Infantry and army-wide orders, while both chips still look selected. The cause is `apps/web/src/components/plan.tsx`: `return activeStance === "all" ? unitMatch : stanceMatch`.
2. **The Defensive group heading shows a sword** instead of a shield (`groupByStance` in the same file).
3. **On a 375px screen, some unit chips are cut off.** The row is 646px wide in a 301px box with `overflow: hidden`, so Cavalry, Archers and General are off screen. There is no scrollbar, and from the CSS I infer that swiping won't reach them.
4. **React logs a missing `key` error** when the menu opens, apparently from the unit chips, which have no `key`.
5. **Minor, test fixture only:** "Archers keep back and shoot." is tagged offensive, and "Cavalry charges their archers." gets no stance. This says nothing about how the real model would tag them.

**Not checked**
- How the real LLM tags orders, including other languages and phrasings, since the game runs on fixtures.
- `pnpm check` and `pnpm compile:try`, which I didn't run.
- Old database plans that have no `orders` field.

I made no code changes and closed the browser. Two screenshots, `past-desktop.png` and `past-mobile.png`, are in `~/bench-work/runs/past-orders-claude-sonnet-low-playwright-mcp-code-r2/agent`.

```json
{
  "claims": [
    { "claim": "Compiled plans carry orders with text, units and stance, and skipped instructions are omitted (fixture)", "verdict": "works", "evidence": "Saved entries had text, units and stance. 'Pray for good weather.' was not saved. Army-wide orders had units []." },
    { "claim": "Compiler prompt makes the LLM tag orders in the player's wording, excluding enemy targets, across languages and phrasings", "verdict": "not checked", "evidence": "The game compiles with fixtures; no real model was run." },
    { "claim": "orders is optional for backwards compatibility with existing DB rows, and COMPILER_VERSION is 14", "verdict": "not checked", "evidence": "Seen in the diff only; no old database row was available to exercise it." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags appeared for each order, though some stances are wrong or missing (see bugs)." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The CLI was not run." },
    { "claim": "Orders are saved right after compilation (Arena and friend duel)", "verdict": "works", "evidence": "With the Arena fight request aborted, the tagged orders were still saved. A duel 'Lock in' saved them too. A second Fight with an already compiled plan saved them again." },
    { "claim": "Legacy {text} entries read as no units and no stance, show under All and General, and upgrade on recompile", "verdict": "works", "evidence": "Legacy entries showed the 'All units' icon. 'Cavalry flank left.' became cavalry/offensive after recompiling. With only legacy entries no filter chips appear, so there is no General chip to choose." },
    { "claim": "Sword and shield SVG icons", "verdict": "works", "evidence": "Both render on the stance chips and order rows." },
    { "claim": "Unit filter chips: All, each present unit with its sprite, and General", "verdict": "works", "evidence": "With All stances, each tested unit chip and General listed the matching orders on desktop. Combining with a stance and the narrow layout are broken (see bugs)." },
    { "claim": "Stance filter chips All stances, Offensive, Defensive", "verdict": "broken", "evidence": "Choosing a stance discards the selected unit filter." },
    { "claim": "With all stances, orders are grouped into Offensive, Defensive and Other with stance icons", "verdict": "broken", "evidence": "Grouping is right, but the Defensive heading uses the sword SVG." },
    { "claim": "Each order row shows unit tokens or the soldiers icon, plus the stance icon", "verdict": "works", "evidence": "Seen in the desktop and mobile screenshots; defensive rows use the shield." },
    { "claim": "pnpm check passes (the PR says it was not run; editor reported 0 errors)", "verdict": "not checked", "evidence": "I did not run it." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is active", "steps": "Open Past orders, select Archers, then Offensive.", "expected": "Only offensive Archers orders.", "actual": "All offensive orders, including Shield Infantry and army-wide, with Archers still shown as selected." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order saved and All stances selected.", "expected": "Shield icon next to DEFENSIVE.", "actual": "Sword icon." },
    { "title": "Unit filter chips clipped on narrow screens", "steps": "At 375px width, open Past orders with orders for several units.", "expected": "All chips visible by wrapping or scrolling.", "actual": "Row is 646px in a 301px box with overflow hidden; Cavalry, Archers and General are off screen." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders and read the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." },
    { "title": "Fixture stance heuristic mis-tags common orders (dev only)", "steps": "Compile 'Archers keep back and shoot.' and 'Cavalry charges their archers.' on fixtures.", "expected": "Defensive and offensive.", "actual": "Offensive and no stance." }
  ],
  "verdict": "request changes"
}
```
