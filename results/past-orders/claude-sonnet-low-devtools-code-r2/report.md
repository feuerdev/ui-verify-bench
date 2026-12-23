**Request changes.** Saving and tagging orders works in the arena and in a friend room, but filtering and the phone layout are broken. I tested in the running game with the fixture compiler, and closed the pages I opened.

**What to fix:**
1. **The two filters don't combine.** With Cavalry selected, choosing Offensive shows the Archers and army-wide orders and no cavalry order. In `apps/web/src/components/plan.tsx`, `return activeStance === "all" ? unitMatch : stanceMatch;` should require both.
2. **Unit chips are cut off on phones.** At 360px wide, the Archers chip is clipped and General is completely off screen. The row has `overflow: hidden` and no wrapping, so it can't be scrolled (`apps/web/src/styles/controls.css`).
3. **The Defensive group heading shows a sword.** `groupByStance` passes `icon: "sword"` where it should pass `"shield"`.
4. **React logs a missing `key` error** when Past Orders opens. The unit chip buttons have no `key`.
5. **The fixture tags some orders wrongly.** This only affects local development and testing.

I also seeded one old-style `{ text }` entry into `localStorage` to test the migration. The compiler prompt itself was not tested, because the fixture stands in for the model.

```json
{
  "claims": [
    { "claim": "planSchema carries orders {text, units, stance}, and CompiledPlan exposes them", "verdict": "works", "evidence": "Saved past orders held text, units and stance after real compiles in the arena and a friend room." },
    { "claim": "Compiler prompt rule 16: LLM tags orders in the player's wording, omits skipped ones, excludes enemy targets and positioning allies, works across languages", "verdict": "not checked", "evidence": "The game runs on fixtures, so no model was called." },
    { "claim": "orders is optional for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "No pre-existing compiled rows were exercised." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The arena response showed the signature with compiler \"14\"." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced and the weather line was omitted, though some tags were wrong (see bugs)." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "The CLI was not run." },
    { "claim": "Orders are saved right after compilation (FightAction, PlanScreen, RunStage)", "verdict": "works", "evidence": "Entries appeared after arena Fight and after friend-room Lock in, while the opponent had not locked in. The tutorial writing step was not exercised." },
    { "claim": "Legacy {text} entries read as untagged and show under All and General", "verdict": "works", "evidence": "A seeded {text:'Shields wait here.'} showed with the army-wide icon under All and Other. The General filter's filtering was checked on other untagged or army-wide entries." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "After a fight with that line, it had units ['shield'] and stance 'defensive'." },
    { "claim": "sword and shield icons added", "verdict": "works", "evidence": "Both appeared on the stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit present, General", "verdict": "broken", "evidence": "They filter correctly with All stances, but are ignored once a stance is selected, and are clipped on phones." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "broken", "evidence": "Stance alone filters correctly, but selecting one discards the unit filter." },
    { "claim": "Orders grouped into Offensive, Defensive, Other with the matching icons", "verdict": "broken", "evidence": "Grouping is right, but the Defensive heading shows a sword." },
    { "claim": "Order rows show unit tokens or the soldiers icon plus the stance icon", "verdict": "works", "evidence": "Seen on desktop and at 360px." },
    { "claim": "pnpm check / VS Code diagnostics report no errors", "verdict": "not checked", "evidence": "Not run in this verification." }
  ],
  "bugs": [
    { "title": "Stance filter overrides unit filter", "steps": "Open Past orders with tagged entries, pick Cavalry, then Offensive.", "expected": "Only offensive cavalry orders, or the empty message.", "actual": "Offensive Archers and army-wide orders are shown while Cavalry stays pressed." },
    { "title": "Unit chips clipped and unreachable on phones", "steps": "Set a 360px viewport and open Past orders with Spearmen, Cavalry, Archers and General entries.", "expected": "All chips are visible or scrollable.", "actual": "The row is 391px of content in 286px with overflow hidden. Archers is clipped and General (x 345-428) is off screen." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order and All stances selected.", "expected": "Shield icon.", "actual": "Sword icon, in blue." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders and watch the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." },
    { "title": "Fixture heuristic mis-tags some orders (dev only)", "steps": "Fight with 'Cavalry charges the enemy archers.', 'Archers hold back and shoot from behind the spearmen.' and 'Spearmen guard the archers.'", "expected": "Cavalry offensive; Archers defensive; the guard order directs Spearmen only.", "actual": "Cavalry stance null ('charges' is not matched); Archers 'offensive'; the guard order is tagged Spearmen and Archers." }
  ],
  "verdict": "request changes"
}
```
