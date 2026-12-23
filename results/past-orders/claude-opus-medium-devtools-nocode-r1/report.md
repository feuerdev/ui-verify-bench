I'm requesting changes. Saving tagged orders after compilation works, and so does the legacy migration, but I found two bugs in the Past Orders panel and a React console error.

**Bugs**
1. **The unit filter stops working when you pick a stance.** With Cavalry + Defensive selected, the list showed "Shield infantry hold position…" and "Everyone stay together.", and neither is a cavalry order. With Cavalry + Offensive it showed the Archers order. Archers + Defensive also showed the army-wide order. With "All stances" the unit chips filter correctly.
2. **The "Defensive" group heading shows the sword icon.** The heading's SVG is the same sword path as the "Offensive" heading. The Defensive chip and the row icons do correctly show the shield.
3. **React warning every time the panel opens:** `Each child in a list should have a unique "key" prop … passed a child from TacticsField`.

**What worked**
- **Saving after compile:** orders were stored with units and stance after a Fight in a run and after Lock in for a friend duel.
- **Legacy entries:** an injected `{text}` entry showed under All, General and "Other". After I reused it and fought, it was re-saved as archers, defensive.
- **Chips:** All, each unit type with its sprite token, and General appear. All stances, Offensive and Defensive appear, but only once orders with that stance exist. With one offensive order, only "Offensive" was shown.
- **Grouping:** Offensive, Defensive and Other appear in that order.
- **Row icons:** unit tokens (soldiers icon for army-wide), plus sword or shield.
- **Add to orders / Forget:** both work.

**Fixture tagging is rough, and these don't count toward the verdict:**
- "Defend the archers" tagged archers, and "guard the catapults" tagged catapult. These allies are only being protected, so they arguably shouldn't be tagged.
- A one-line paragraph giving orders to four groups was stored as a single entry tagged only cavalry.

Enemy targets were correctly left out of the tags.

**Not checked:** `pnpm check`, the real LLM prompt and other languages, `COMPILER_VERSION`, the CLI logging, and old database rows. These would need source access or a real LLM.

```json
{
  "claims": [
    { "claim": "Orders are saved to localStorage as { text, units, stance } right after compilation (FightAction/RunStage/PlanScreen)", "verdict": "works", "evidence": "After Fight in a run and after Lock in for a friend duel, two-generals-past-orders held entries like {text:'Catapults bombard the enemy archers.', units:['catapult'], stance:'offensive'}" },
    { "claim": "Legacy { text } entries are read as units: [], stance: null and shown under All and General", "verdict": "works", "evidence": "An injected {text:'Legacy: archers fall back behind the hill.'} showed with the soldiers icon under All and General, in the 'Other' group" },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "After adding the legacy order and fighting, it was stored as units:['archers'], stance:'defensive'" },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced. They are rough: protected allies were tagged ('defend the archers' tagged archers, 'guard the catapults' tagged catapult), and a one-line multi-unit paragraph got only ['cavalry']. Enemy targets were excluded." },
    { "claim": "Unit filter chips: All, each unit type present (with sprite token), General", "verdict": "works", "evidence": "Chips All / Shield Infantry / Spearmen / Cavalry / Archers / Catapults / General appeared with sprite tokens. With All stances, each unit chip filtered correctly, and General showed only army-wide orders" },
    { "claim": "Stance filter chips All stances / Offensive (sword) / Defensive (shield)", "verdict": "broken", "evidence": "The chips appear with the right icons (Defensive only once a defensive order exists), but choosing a stance makes the panel ignore the selected unit: Cavalry + Defensive listed shield infantry and army-wide orders" },
    { "claim": "Orders grouped into Offensive, Defensive, Other when viewing all stances", "verdict": "broken", "evidence": "The grouping itself is right, but the DEFENSIVE heading shows the sword SVG (same path as the OFFENSIVE heading) instead of the shield" },
    { "claim": "Order row icons: unit token(s) or soldiers icon plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed unit tokens (two for multi-unit orders), the soldiers icon for army-wide orders, a red sword for offensive and a shield for defensive" },
    { "claim": "Compiler prompt tags orders in player wording, skips omitted instructions, excludes enemies/positioning allies, works across languages", "verdict": "not checked", "evidence": "The game runs on fixtures; the real LLM prompt cannot be exercised" },
    { "claim": "planSchema/CompiledPlan orders field, COMPILER_VERSION bumped to 14, backward compatibility with DB rows, try-compile logging", "verdict": "not checked", "evidence": "Needs source or CLI access, which is out of scope" },
    { "claim": "pnpm check / TypeScript passes", "verdict": "not checked", "evidence": "Not run; out of scope for browser verification" }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is selected", "steps": "Have past orders for several units. Open Tactics > Past orders, click 'Cavalry', then click 'Defensive' (or 'Offensive')", "expected": "Only cavalry orders with that stance", "actual": "Every order with that stance is listed, whatever the unit (e.g. 'Shield infantry hold position…' and 'Everyone stay together.' under Cavalry + Defensive); the Cavalry chip stays pressed" },
    { "title": "Defensive group heading shows sword icon", "steps": "Have at least one defensive past order, open Past orders with 'All stances'", "expected": "DEFENSIVE heading shows the shield icon", "actual": "DEFENSIVE heading shows the same sword SVG as the OFFENSIVE heading" },
    { "title": "React duplicate/missing key warning in TacticsField", "steps": "Open the Past orders panel", "expected": "No console errors", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop … passed a child from TacticsField' each time the panel opens" }
  ],
  "verdict": "request changes"
}
```
