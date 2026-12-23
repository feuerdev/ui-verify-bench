I recommend **requesting changes**. Saving and tagging orders works in both the Arena and Friends duels, but I found three bugs in the Past Orders menu.

**Bugs**
1. **Stance filter ignores the unit filter.** With Cavalry and Defensive selected, the list shows "Shield infantry, hold the line." Every unit chip behaves this way once Offensive or Defensive is picked.
2. **The Defensive group heading shows a sword instead of a shield.** The Defensive chip and the row icons correctly show the shield.
3. **React logs a missing `key` error** from `TacticsField` when the menu opens. It's minor, with no visible effect that I saw.

**Limits of this check**
- The compiler ran on fixtures, so I couldn't check the new prompt rules, such as skipping instructions or handling other languages.
- The fixture's tagging is rough. "Shield infantry, protect our flank." was tagged offensive, and "Spearmen, defend the archers." tagged both units. "Make me a sandwich." was saved as an order. I haven't counted these as bugs in the PR.
- To test old saved orders, I added two text-only entries to the browser's `localStorage`.
- The automated form fill didn't register with the game, so one battle ran with no orders and one with the previous text. Typing saved correctly, so I haven't reported it.

I closed both game pages and changed no files.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders {text, units, stance}", "verdict": "works", "evidence": "The compile response contained orders[] with text, units and stance (offensive, defensive or null). Army-wide orders had units []. The schema source was not read." },
    { "claim": "Compiler prompt (rule 16) tags orders in the player's wording, omits skipped instructions, excludes enemy targets and positioning-only allies, works across languages", "verdict": "not checked", "evidence": "The compiler runs on fixtures, so the LLM prompt was never exercised." },
    { "claim": "CompiledPlan exposes orders, optional for existing DB rows; COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The response had compiled.orders and a signature with compiler \"14\". Compatibility with old DB rows was not checked." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "'Cavalry, charge the enemy archers.' was tagged cavalry/offensive and 'Shield infantry, hold the line.' shield/defensive. The heuristic is rough: 'protect our flank' was tagged offensive." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "The CLI was not run." },
    { "claim": "Orders are saved with tags right after compilation (Arena and friend duel)", "verdict": "works", "evidence": "localStorage held tagged entries right after Fight in the Arena and after Lock in for the second duel player, before the duel battle started." },
    { "claim": "Legacy {text} entries read as untagged, shown under All and General", "verdict": "works", "evidence": "Two injected text-only entries appeared under All (in Other) and under General with the soldiers icon." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "After a fight, the spearmen entry became spearmen/offensive and 'Retreat!' became defensive." },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Sword and shield show correctly on the stance chips and order rows. The wrong heading icon is listed under grouping." },
    { "claim": "Unit filter chips: All, each unit type present, General", "verdict": "works", "evidence": "With All stances selected, each unit chip filtered correctly. Forgetting the only cavalry order removed the Cavalry chip and fell back to All." },
    { "claim": "Stance filter chips (All stances, Offensive, Defensive) combined with unit filtering", "verdict": "broken", "evidence": "Offensive or Defensive ignores the selected unit: Cavalry + Defensive listed only the Shield Infantry order." },
    { "claim": "Orders grouped into Offensive (sword), Defensive (shield), Other", "verdict": "broken", "evidence": "The groups are correct, but the Defensive heading renders the same sword SVG as Offensive." },
    { "claim": "Order rows show unit tokens or soldiers icon plus stance icon", "verdict": "works", "evidence": "Single-unit, two-unit and army-wide rows showed the expected icons on desktop and a 390px screen." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run; this check was limited to the running game." }
  ],
  "bugs": [
    { "title": "Stance filter discards the unit filter", "steps": "Compile orders for several units, open Past orders, select Cavalry, then Defensive (or Offensive).", "expected": "Only cavalry orders with that stance, or an empty list.", "actual": "All orders with that stance are listed, including other units (Cavalry + Defensive shows 'Shield infantry, hold the line.'), while the Cavalry chip stays selected." },
    { "title": "Defensive group heading shows a sword", "steps": "Have at least one defensive order and open Past orders with All stances selected.", "expected": "Shield icon next to the DEFENSIVE heading.", "actual": "Sword icon, identical to the one on OFFENSIVE." },
    { "title": "Missing React key error in TacticsField", "steps": "Open Past orders with the browser console open.", "expected": "No console errors.", "actual": "'Each child in a list should have a unique \"key\" prop. Check the render method of `div`. It was passed a child from TacticsField.'" }
  ],
  "verdict": "request changes"
}
```
