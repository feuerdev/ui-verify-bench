I found one bug: combining a unit chip with a stance chip ignores the unit chip. The other claims I could check work. I used the fixture compiler and tested with Shield Infantry, Cavalry and Spearmen squads, so I didn't check the real LLM prompt.

I didn't open the original tab's replacement, only navigated it back to `about:blank`. It was the only tab, so I didn't close it.

**What worked**
- **Saving tagged orders:** after Fight, `localStorage` held `{text, units, stance}` entries. Examples: "Cavalry flank the enemy archers" saved as `cavalry` / `offensive`, "Everyone attack together" as `[]` / `offensive`. The weather line was left out.
- **Chips and icons:** the unit chips were All, Shield Infantry, Spearmen, Cavalry and General, and the stance chips were All stances, Offensive and Defensive. Rows showed the unit token or soldiers icon plus a sword or shield.
- **Grouping:** with all stances shown, orders were grouped under Offensive and Defensive. The Other group appeared only for an order with no stance.
- **Single filters:** a unit chip alone (Cavalry, Shield Infantry, General) filtered correctly. A stance chip alone also filtered correctly.
- **Legacy entries:** I seeded a `{text}`-only entry. It showed under All, in the Other group, with the soldiers icon.

**Bug**
- With the Cavalry chip and the Defensive chip both active, the list showed "Shield infantry hold the line" and "Spearmen guard behind the shield".
- General + Offensive showed the Cavalry order.
- The cause is the `visible` filter in `apps/web/src/components/plan.tsx`. It ends with `return activeStance === "all" ? unitMatch : stanceMatch;`, so a stance filter drops the unit filter.

**Not checked**
- **Recompiling a legacy order:** I didn't recompile one to confirm the upgrade to tagged form.
- **Compiler prompt and schema:** I didn't test the prompt rules or `COMPILER_VERSION` 14.
- **`pnpm check` and `compile:try`:** I didn't run either.

```json
{
  "claims": [
    { "claim": "Orders are saved with units and stance after compilation (localStorage {text, units, stance})", "verdict": "works", "evidence": "After Fight, localStorage held cavalry/offensive, shield/defensive, spearmen/defensive and []/offensive for 'Everyone attack together'. The weather line was omitted." },
    { "claim": "Unit filter chips: All, each unit type present, and General", "verdict": "works", "evidence": "Chips shown were All, Shield Infantry, Spearmen, Cavalry, General. Each unit chip on its own filtered correctly." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive; grouped into Offensive/Defensive/Other when viewing all stances", "verdict": "works", "evidence": "All stances showed OFFENSIVE and DEFENSIVE groups. An untagged legacy order appeared under OTHER. Each stance chip on its own filtered correctly." },
    { "claim": "Order rows show unit token(s) or soldiers icon plus sword/shield stance icon", "verdict": "works", "evidence": "Screenshot showed unit tokens, a soldiers icon for 'Everyone attack together', and sword or shield icons on each row." },
    { "claim": "Legacy { text } entries are read as units: [], stance: null and shown under All and General", "verdict": "works", "evidence": "A seeded {text}-only entry appeared in the list with the soldiers icon under the Other group. I did not test the General chip with it." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "not checked", "evidence": "I did not recompile a legacy order." },
    { "claim": "Compiler prompt rule 16, planSchema orders, COMPILER_VERSION 14 and real-LLM tagging", "verdict": "not checked", "evidence": "I only ran the fixture adapter, so the real LLM prompt was not exercised." },
    { "claim": "pnpm check / compile:try pass", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    {
      "title": "Stance filter overrides the unit filter",
      "steps": "Save orders for several units and stances (e.g. 'Cavalry flank the enemy archers', 'Shield infantry hold the line', 'Spearmen guard behind the shield'). Open Tactics > Past orders, click the Cavalry chip, then click Defensive.",
      "expected": "Only orders matching both filters are shown (cavalry and defensive), which here is none.",
      "actual": "Cavalry and Defensive are both highlighted, but the list shows the Shield Infantry and Spearmen defensive orders. General + Offensive likewise showed the Cavalry order. The unit filter is ignored whenever a stance is selected (`return activeStance === \"all\" ? unitMatch : stanceMatch` in plan.tsx)."
    }
  ],
  "verdict": "request changes"
}
```
