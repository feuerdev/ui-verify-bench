**Request changes.** Tags are saved and displayed correctly after a fight, but the unit and stance filters don't work together, the Defensive heading has the wrong icon, and a filter chip is unreachable on a phone.

I played this on the fixture compiler through two arena fights and one friend-room lock-in. I seeded old-format entries into `localStorage` to test the upgrade, cleared that storage at the end and closed the browser. I edited no code. The game now has an arena run at round 2 or later and a friend room (`H5ZWEXN6`, player name "Tester").

**Bugs, most important first**
1. **Choosing a stance drops the unit filter.** With Spearmen and Offensive both selected, the list showed the archer, cavalry and army-wide orders. The cause is the `activeStance === "all" ? unitMatch : stanceMatch` line in `apps/web/src/components/plan.tsx`, which should require both.
2. **The "Defensive" group heading shows a sword.** `groupByStance` passes `icon: "sword"` where it should pass `"shield"`.
3. **The "General" chip is cut off at 375px wide.** The row is 391px of chips in 301px with `overflow: hidden`, and it doesn't scroll. More unit types would hide more chips.
4. **React "unique key" console error** when Past orders opens, from the unit chips.
5. **Minor, fixture only:** "Shields brace for the charge" was tagged offensive, and "Cavalry charges their archers" got no stance.

**Not checked**
- The real model's tagging, including splitting paragraphs and other languages.
- `pnpm check` and `pnpm compile:try`.
- Reading old database rows.

**Risk from reading the code, not observed:** the schema rejects more than 20 orders, or an order over 300 characters. I didn't see the prompt tell the model either limit in the diff, so long order sheets are worth trying with the real model.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; only directed allied units, [] for army-wide", "verdict": "works", "evidence": "With the fixture: 'Archers shoot their cavalry' saved as [archers], 'Cavalry flank behind their archers' as [cavalry], 'Everyone advance together' as [], 'Spearmen and archers stay back' as [spearmen, archers]." },
    { "claim": "Compiler prompt rule 16 makes the real LLM tag orders in the player's wording, omit skipped instructions, exclude enemy targets, work across languages", "verdict": "not checked", "evidence": "Only the fixture adapter runs here; I read the prompt change but saw no model output." },
    { "claim": "CompiledPlan exposes optional orders, compatible with existing DB rows", "verdict": "not checked", "evidence": "Orders reached the client after compile; no pre-existing database rows were tested." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "not checked", "evidence": "Present in the diff; not observable in the game." },
    { "claim": "Fixture heuristic produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced and the weather line omitted. Some stances are wrong: 'brace for the charge' was offensive and 'charges' got null." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "Orders are remembered right after compilation with compiled.orders", "verdict": "works", "evidence": "localStorage held tagged entries after arena Fight and friend-room Lock in. The unchanged-orders path with no recompile was not specifically tested." },
    { "claim": "Legacy {text} entries read as untagged, shown under All and General", "verdict": "works", "evidence": "Seeded entries appeared under All and General with the army-wide icon and did not crash." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "'Cavalry charges their archers' gained units [cavalry] after a fight; stance stayed null under the fixture." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit present, General", "verdict": "broken", "evidence": "Correct on desktop with All stances. Ignored when a stance is selected, and General is clipped at 375px." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "broken", "evidence": "Stance alone filters correctly, but it overrides the selected unit: Spearmen + Offensive showed archer, cavalry and army-wide orders." },
    { "claim": "All stances groups orders into Offensive, Defensive, Other", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading has a sword icon." },
    { "claim": "Order rows show unit tokens or soldiers icon plus stance icon", "verdict": "works", "evidence": "Single, double-unit and army-wide rows showed the expected tokens, with sword or shield, and no stance icon for Other." },
    { "claim": "pnpm check passes (PR says not run; VS Code reported 0 TypeScript errors)", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Stance filter overrides unit filter", "steps": "Open Past orders with mixed tagged orders, select Spearmen, then Offensive.", "expected": "Only offensive Spearmen orders, or the empty message.", "actual": "All offensive orders (archers, cavalry, army-wide), with Spearmen still highlighted. The empty-filter message never appears." },
    { "title": "Defensive group heading uses sword icon", "steps": "Open Past orders with a defensive order and All stances selected.", "expected": "Shield icon on the Defensive heading.", "actual": "Sword icon." },
    { "title": "Unit filter chips clipped on narrow screens", "steps": "At 375x740, open Past orders with spearmen, cavalry, archers and army-wide orders, then try to scroll the chip row.", "expected": "All chips visible or reachable.", "actual": "General is off the edge; scrollWidth 391 vs clientWidth 301, overflow hidden, scrollLeft stays 0." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with unit-tagged entries and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." },
    { "title": "Fixture stance heuristic mis-tags common phrasings (dev only)", "steps": "Fight or lock in with 'Shields brace for the charge' or 'Cavalry charges their archers'.", "expected": "Defensive and offensive respectively.", "actual": "Offensive and no stance respectively." }
  ],
  "verdict": "request changes"
}
```
