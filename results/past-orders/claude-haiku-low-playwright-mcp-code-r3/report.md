The PR's core features mostly work, but the unit and stance filters don't combine: with Cavalry and Offensive both selected, the unit filter is dropped. I'm requesting changes for that bug.

**What I did:** Started an arena run, recruited four squads, wrote orders, pressed Fight, then tested the Past Orders menu on the Tactics step. I also seeded two extra entries into the browser's localStorage to test legacy and stance-less handling. That is game state in my own browser session only; I didn't touch any files. All pages are closed.

**Bug found:** In `TacticsField` (`apps/web/src/components/plan.tsx`), the `visible` filter returns `stanceMatch` alone whenever a stance is active, so the unit filter is skipped. Cavalry plus Offensive showed "Cavalry flank the enemy", "Spearmen attack the enemy" and "Everyone attack!".

**Minor issue:** The console logs a React "unique key" error from the unit filter chips (the `presentUnits.map` in `plan.tsx` has no `key`).

```json
{
  "claims": [
    { "claim": "Compiled orders are saved to localStorage with units and stance after compilation", "verdict": "works", "evidence": "After Fight, localStorage 'two-generals-past-orders' held {text, units, stance} for each order, e.g. 'Shield infantry hold the line' -> units [\"shield\"], stance \"defensive\"; 'Cavalry flank the enemy' -> [\"cavalry\"], \"offensive\"; 'Everyone attack!' -> [], \"offensive\". Compilation used the fixture adapter, so this is the fixture heuristic, not the LLM." },
    { "claim": "Unit filter chips: All, each unit present in past orders with its token, and General for army-wide/untagged orders", "verdict": "works", "evidence": "Chips shown: All, Shield Infantry, Spearmen, Cavalry, Archers, General (Catapults absent, as no catapult order existed). Clicking General showed only 'Everyone attack!' under All units. Token images were not checked visually." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips 'All stances', 'Offensive', 'Defensive' rendered with the Icon component. Defensive showed only the shield and archers orders. The sword and shield SVGs were checked in the DOM only, not visually." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "With All stances selected the list shows headings 'OFFENSIVE' (Cavalry flank, Spearmen attack, Everyone attack!) and 'DEFENSIVE' (Shield infantry hold, Archers kite). A legacy entry with no stance appeared under 'OTHER'." },
    { "claim": "Unit and stance filters apply together", "verdict": "broken", "evidence": "Unit=Cavalry + stance=Offensive showed 'Cavalry flank the enemy', 'Spearmen attack the enemy' and 'Everyone attack!'. Spearmen and All units are not Cavalry, so the unit filter was ignored." },
    { "claim": "Order rows show the affected unit token(s), or soldiers icon for army-wide orders, plus the sword/shield stance icon", "verdict": "works", "evidence": "Rows show a unit label with title (e.g. 'Cavalry' + 'Offensive'); army-wide rows show 'All units' with the soldiers icon; stance icon labels present. Visual rendering was not checked." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded {text:'Legacy order from old build'}. Under All it appeared in the 'Other' group; under General it appeared alongside the army-wide orders." },
    { "claim": "Weather and enemy-only targets are excluded from the tags; the compiler prompt tags orders in the player's wording", "verdict": "not checked", "evidence": "Only the fixture adapter ran, which filters lines containing 'weather'. The prompt and LLM tagging were not run. 'Archers kite behind the shields' tagged archers only, consistent with the enemy-exclusion idea but not a test of the prompt." },
    { "claim": "COMPILER_VERSION bumped to \"14\"", "verdict": "works", "evidence": "Read apps/server/src/compiler/context.ts line 13: COMPILER_VERSION = \"14\"." },
    { "claim": "Forget and Add to orders buttons on past orders", "verdict": "not checked", "evidence": "Rendered and 'Added' shown as disabled for orders already in the text; I did not click Forget or Add to orders." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run; pnpm and node are not available in this environment per the PR." }
  ],
  "bugs": [
    {
      "title": "Unit filter ignored when a stance filter is active",
      "steps": "1) Start an arena run, recruit Cavalry and Spearmen, write 'Cavalry flank the enemy', 'Spearmen attack the enemy', 'Everyone attack!', then press Fight. 2) Open Tactics > Past orders. 3) Click unit chip 'Cavalry'. 4) Click stance chip 'Offensive'.",
      "expected": "Only 'Cavalry flank the enemy' is shown (unit Cavalry AND stance Offensive).",
      "actual": "'Cavalry flank the enemy', 'Spearmen attack the enemy' and 'Everyone attack!' are shown; the unit filter has no effect. Cause: in plan.tsx, visible returns stanceMatch alone when activeStance !== 'all', dropping unitMatch."
    },
    {
      "title": "React missing-key warning on unit filter chips",
      "steps": "Open the Past orders menu on the Tactics step with at least one unit present in past orders; check the browser console at error level.",
      "expected": "No console errors.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop', from the presentUnits.map of unit chip buttons in plan.tsx. Severity low; no visible effect."
    }
  ],
  "verdict": "request changes"
}
```
