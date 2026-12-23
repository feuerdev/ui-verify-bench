**Verdict: request changes.** Orders are saved and tagged after compiling, but the filtering has two clear faults and there are a few smaller ones.

I played an Arena run with two fights and locked in an army in a Friends room. I edited no files.

**Fix before merging**
1. **The unit filter is ignored once a stance is selected.** Cavalry + Offensive shows the Archers and Everyone orders and no Cavalry order. The cause is `apps/web/src/components/plan.tsx:418`, which returns only `stanceMatch` when a stance is active.
2. **The Defensive group heading shows a sword instead of a shield** (`plan.tsx:362`).
3. **On a 375px screen, unit chips are cut off.** Cavalry is half hidden, and Archers and General are off screen. The new CSS in `controls.css` sets `nowrap` with `overflow: hidden`, so there is nothing to scroll.

**Smaller**
- Opening Past Orders logs a React missing-`key` error, from the unit chips in `plan.tsx:516`.
- The fixture compiler tags some orders wrongly. This only affects local development and testing, not the real model.

**Not checked**
- **Real model:** the game runs on fixtures, so I couldn't test how the new prompt tags orders.
- **Project checks:** I didn't run `pnpm check` or `pnpm compile:try`.
- **Long orders (from reading the code):** a saved order is capped at 300 characters, but the tactics box allows 400. A real model copying one long order word for word could fail validation.
- **Reworded orders (from reading the code):** if the model rewords or splits an order, "Added" may not match the text in the box, so the order could be added twice.

```json
{
  "claims": [
    { "claim": "Compiled orders carry text, units and stance, and are exposed to the client", "verdict": "works", "evidence": "After fights in Arena and a lock-in in a room, localStorage held {text, units, stance} entries. Tags came from the fixture compiler." },
    { "claim": "Skipped instructions are omitted from orders", "verdict": "works", "evidence": "The weather lines ('Pray for good weather.', 'Discuss the weather.') were not saved (fixture compiler)." },
    { "claim": "Real LLM tags orders in the player's wording, excludes enemy targets and positional allies, and works across languages", "verdict": "not checked", "evidence": "The game runs on fixtures." },
    { "claim": "COMPILER_VERSION bumped to 14; orders optional for old DB rows", "verdict": "not checked", "evidence": "Seen in the diff; no old database row was exercised." },
    { "claim": "Fixture compiler produces unit and stance tags", "verdict": "broken", "evidence": "Tags are produced, but 'Cavalry charges the enemy archers.' got stance null, 'Archers keep back and shoot.' got offensive, and 'Spearmen guard the archers.' tagged both units." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "Orders are saved right after compilation, with compiled.orders", "verdict": "works", "evidence": "In a room with no opponent yet, tagged orders were already stored after Lock in. Arena fights also stored them." },
    { "claim": "Legacy {text} entries read as army-wide with no stance, shown under All and General", "verdict": "works", "evidence": "Two hand-inserted legacy entries appeared under All and General." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "'Catapults bombard the shields.' went from units [] and stance null to [shield, catapult] and offensive after a fight." },
    { "claim": "Sword and shield icons added", "verdict": "works", "evidence": "Both render on the stance chips and order rows. The wrong heading icon is listed under grouping." },
    { "claim": "Unit filter chips: All, each unit present with its token, and General", "verdict": "works", "evidence": "With All stances selected, each chip filtered correctly at desktop width. Combined and narrow-screen failures are listed as bugs." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "broken", "evidence": "Offensive or Defensive alone filters correctly, but either one discards the selected unit filter." },
    { "claim": "All-stances view groups into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading shows a sword." },
    { "claim": "Order rows show unit tokens or soldiers icon, plus stance icon", "verdict": "works", "evidence": "Rows showed the matching tokens, the soldiers icon for army-wide orders, and sword or shield." },
    { "claim": "Add to orders and Forget still work", "verdict": "works", "evidence": "Add appended the line and showed 'Added'; Forget removed the entry from the list and storage." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance is selected", "steps": "Open Past orders, select Cavalry, then Offensive.", "expected": "Only offensive Cavalry orders, or 'No past orders match this filter.'", "actual": "All offensive orders (Archers, Everyone) are shown while Cavalry stays pressed." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with All stances and at least one defensive order.", "expected": "Shield icon beside 'Defensive'.", "actual": "Sword icon." },
    { "title": "Unit chips unreachable on narrow screens", "steps": "Set the viewport to 375px and open Past orders with several unit types.", "expected": "All chips visible, by wrapping or scrolling.", "actual": "The row is 519px wide in a 301px box with overflow hidden. Cavalry is clipped; Archers and General are off screen." },
    { "title": "React missing-key error in Past orders", "steps": "Open Past orders and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." },
    { "title": "Fixture compiler mis-tags stance and units (dev and test only)", "steps": "Fight with 'Cavalry charges the enemy archers.', 'Archers keep back and shoot.' and 'Spearmen guard the archers.'", "expected": "Offensive; defensive; spearmen only.", "actual": "No stance; offensive; spearmen and archers." }
  ],
  "verdict": "request changes"
}
```
