**Request changes.** Tagging and saving orders works, but the new filtering and grouping UI has real bugs.

**Bugs, most serious first**
1. **Choosing a stance ignores the unit filter.** With Cavalry and Defensive both selected, the list showed the archer, shield and "Everyone" orders, and no cavalry order. The cause is `activeStance === "all" ? unitMatch : stanceMatch` in `apps/web/src/components/plan.tsx`; it should require both.
2. **Narrow screens cut off unit chips.** At 375px wide, Cavalry, Archers and General were off the edge and could not be scrolled to. This comes from `flex-wrap: nowrap; overflow: hidden` in `apps/web/src/styles/controls.css`.
3. **The Defensive group heading shows a sword.** `groupByStance` passes `"sword"` where it should pass `"shield"`.
4. **React logs a missing `key` error** when the unit chips render.
5. **Minor, test fixture only:** "Shield infantry guard the archers." is also tagged Archers, although the archers are only being protected. This says nothing about how the real model would tag it.

I tested in an arena run and a friend duel. To test old saved orders, I wrote two old-format entries into `localStorage` by hand. The compiler ran on fixtures, so the real model's tagging is untested.

```json
{
  "claims": [
    { "claim": "planSchema gains orders {text, units, stance}; CompiledPlan exposes them", "verdict": "works", "evidence": "The arena compile response contained an orders field, and the saved entries had text, units and stance." },
    { "claim": "units lists only directed allied unit types; [] for army-wide; enemy targets and positioning-only allies excluded", "verdict": "broken", "evidence": "Fixture only: enemy archers were excluded and 'Everyone' orders got [], but 'Shield infantry guard the archers.' got [shield, archers] and 'Cavalry protect the catapults.' got [cavalry, catapult]. The real model was not tested." },
    { "claim": "The LLM prompt tags orders in the player's wording, omits skipped instructions, and works across languages and phrasings", "verdict": "not checked", "evidence": "The compiler runs on fixtures." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The compile response signature showed compiler 14." },
    { "claim": "orders is optional, for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "I had no compiled rows from before this change." },
    { "claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Typed orders were saved with units and offensive, defensive or null stances; the weather line was left out. Its protected-ally mistake is listed under bugs." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "I read the added log line but did not run the CLI." },
    { "claim": "rememberOrders runs after prepare() and persists compiled.orders", "verdict": "works", "evidence": "Tagged orders appeared in localStorage after Fight in the arena and after Lock in in a duel. A failed fight was not tested." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded entries showed the army-wide icon; 'Legacy order alpha' appeared under All and General." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "The seeded 'Cavalry charge the enemy archers.' became units [cavalry], stance offensive." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Both appeared on the stance chips and order rows. The Defensive heading uses the wrong one." },
    { "claim": "Unit filter chips: All, each unit present, General", "verdict": "broken", "evidence": "On desktop the chips appear and filter correctly with All stances, and reset to All when a unit's last order is forgotten. They are ignored when a stance is selected and partly unreachable at 375px." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "broken", "evidence": "With unit All they filter correctly. With a unit selected, the unit choice is ignored although its chip stays pressed." },
    { "claim": "All stances view groups orders into Offensive, Defensive and Other", "verdict": "broken", "evidence": "The grouping is correct, but the Defensive heading shows a sword." },
    { "claim": "Order rows show unit tokens or the soldiers icon, plus a stance icon", "verdict": "works", "evidence": "Rows showed the right tokens or soldiers icon with sword or shield; null-stance rows had no stance icon." },
    { "claim": "Existing Add to orders and Forget still work", "verdict": "works", "evidence": "Add appended the line and the button changed to Added; Forget removed the entry from the list and from storage." },
    { "claim": "pnpm check passes (PR says it was not run)", "verdict": "not checked", "evidence": "I did not run it." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the unit filter", "steps": "Save orders for several units. Open Past orders, choose Cavalry, then Defensive.", "expected": "Only defensive cavalry orders, or the empty message.", "actual": "All defensive orders for every unit (archers, shield, Everyone), with Cavalry still pressed." },
    { "title": "Unit chips cut off on narrow screens", "steps": "Save orders for several units, set the width to 375px, open Past orders.", "expected": "All chips reachable by wrapping or scrolling.", "actual": "The row is 301px wide with 519px of content and overflow hidden; Cavalry is clipped, Archers and General are unreachable." },
    { "title": "Defensive group heading shows a sword", "steps": "Open Past orders with a defensive order and All stances selected.", "expected": "Shield icon beside DEFENSIVE.", "actual": "Sword icon." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with unit-tagged orders and watch the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." },
    { "title": "Fixture tags protected allies as directed units (minor, fixture only)", "steps": "With the fixture compiler, fight with 'Shield infantry guard the archers.'", "expected": "units [shield].", "actual": "units [shield, archers], so it also appears under the Archers filter." }
  ],
  "verdict": "request changes"
}
```
