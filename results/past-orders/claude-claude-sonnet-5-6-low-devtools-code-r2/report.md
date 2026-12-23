I'd request changes. Saving and tagging orders works, but I found three bugs in the Past Orders menu. I edited, committed and posted nothing.

**Bugs**
1. **Unit filter is ignored once a stance is picked.** With Cavalry and Offensive both selected, the list also shows Shields, Everyone and Archers orders. The cause is `return activeStance === "all" ? unitMatch : stanceMatch;` in `apps/web/src/components/plan.tsx`; it should require both.
2. **The "Defensive" group heading shows a sword instead of a shield.** `groupByStance` sets `icon: "sword"` for that group.
3. **React logs a missing `key` error when the menu opens.** The unit filter chips (`presentUnits.map`) have no `key`.

**Also worth knowing**
- **Fixture tagging:** "Spearmen guard the archers." is tagged Spearmen and Archers. The new prompt rule says allies mentioned only for position should be left out. This comes from the fixture's heuristic, so it says nothing about how the real model tags.
- **One unexplained first run:** my very first Fight sent no save request and compiled an empty order. It followed an automated text fill, and it didn't happen again when I typed the orders or repeated the fill in a fresh session. I haven't counted it as a bug.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance} and CompiledPlan exposes them", "verdict": "works", "evidence": "Compile response carried an orders field and compiler version 14. Saved entries had text, units and stance." },
    { "claim": "The LLM prompt tags orders in the player's wording, omits skipped ones, excludes enemy targets and positional allies, and works across languages", "verdict": "not checked", "evidence": "The game runs on fixtures, so no real model was called. I only read the prompt." },
    { "claim": "Old DB rows without orders remain compatible", "verdict": "not checked", "evidence": "No pre-change database rows were available to me." },
    { "claim": "The fixture adapter produces unit and stance tags and omits skipped instructions", "verdict": "works", "evidence": "Cavalry charge was tagged cavalry/offensive, Everyone attack as army-wide/offensive, and the weather line was omitted. 'Spearmen guard the archers' also got archers." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "I did not run the CLI." },
    { "claim": "Orders are saved with compiled tags right after compilation", "verdict": "works", "evidence": "localStorage held the tagged orders after Fight in the arena and after Lock in in a Friends room." },
    { "claim": "Legacy {text} entries read as untagged, show under All and General, and upgrade when recompiled", "verdict": "works", "evidence": "Seeded legacy entries appeared under Other and General. 'Cavalry charge the enemy archers.' became cavalry/offensive after the next fight." },
    { "claim": "Sword and shield icons are added", "verdict": "works", "evidence": "Both show on stance chips and order rows. The Defensive group heading uses the wrong one (see bugs)." },
    { "claim": "Unit filter chips: All, each unit present with its token, and General", "verdict": "broken", "evidence": "The chips are correct and filter properly under All stances, but the unit choice is ignored when Offensive or Defensive is selected." },
    { "claim": "Stance chips and grouping into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Grouping and stance filtering work, but the Defensive heading shows a sword." },
    { "claim": "Order rows show unit tokens or the soldiers icon, plus the stance icon", "verdict": "works", "evidence": "Seen on desktop and at 390px width. Untagged-stance rows show only the unit icon." },
    { "claim": "pnpm check and TypeScript diagnostics pass", "verdict": "not checked", "evidence": "I ran neither." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is active", "steps": "Open Past orders with mixed orders, click Cavalry, then Offensive.", "expected": "Only offensive cavalry orders.", "actual": "All offensive orders, including Shields, Everyone and Archers, while the Cavalry chip stays pressed." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order and All stances selected.", "expected": "Shield icon next to 'Defensive'.", "actual": "Sword icon." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with at least one unit-tagged order and watch the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
