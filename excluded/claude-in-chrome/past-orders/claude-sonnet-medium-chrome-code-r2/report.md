I found two bugs, so I'm requesting changes. I ran the real flow in the game: bought four squads, wrote five orders, fought, then opened Past orders on the Tactics step. I didn't run `pnpm check` or `compile:try`, and I didn't test the real LLM compiler. The game was on the fixture compiler.

Things I didn't check:
- **Rules 16 and the prompt:** whether the LLM tags orders in the player's wording, skips enemy targets, and works across languages.
- **Legacy upgrade:** that a recompiled legacy order gets upgraded. The existing legacy orders did show up under All and General.
- **Layout:** the chip rows are `nowrap` and overflow at this narrow width (519px of content in 411px). I didn't scroll them, so I can't say whether General is reachable.
- **Heuristic quirk:** the fixture tagged "Spearmen guard the archers" with both spearmen and archers, though archers are only a positioning reference. That's a heuristic issue, so I didn't count it as a bug.

**What I saw**
- **Saved orders:** after the fight, local storage held `{text, units, stance}` entries, for example "Archers shoot the enemy cavalry" as archers/offensive and "Shield hold the line" as shield/defensive.
- **Orders list:** Past orders opened with an Offensive / Defensive / Other grouping, and each row showed unit tokens plus a sword or shield icon. "Everyone stay together" showed the soldiers icon.
- **Unit chips:** All, Shield Infantry, Spearmen, Cavalry, Archers and General appeared, with the Cavalry chip filtering correctly on its own. The General filter listed the untagged and legacy orders, including "Legacy old order".
- **Defensive icon bug:** the Defensive group heading shows a sword, not a shield. In `plan.tsx`, `groupByStance` passes `icon: "sword"` for the defensive group.
- **Filter combination bug:** with Cavalry and Defensive both active, the list showed "Shield hold the line", "Spearmen guard the archers" and "Everyone stay together". None of those are cavalry orders, so the unit chip is ignored once a stance is chosen. In `plan.tsx`, `visible` returns `stanceMatch` alone whenever a stance is selected.

```json
{
  "claims": [
    { "claim": "Compiled orders are tagged with units and stance (fixture adapter), and saved to localStorage after compilation", "verdict": "works", "evidence": "After a fight, localStorage held {text, units, stance} entries, e.g. 'Archers shoot the enemy cavalry' -> archers/offensive, 'Shield hold the line' -> shield/defensive, 'Everyone stay together' -> [] / defensive." },
    { "claim": "LLM prompt tags orders in the player's wording, omits skipped instructions, excludes enemy targets and positioning-only allies, works across languages", "verdict": "not checked", "evidence": "Only the fixture compiler ran. The real LLM prompt was not exercised. The fixture itself tagged 'Spearmen guard the archers' with both spearmen and archers." },
    { "claim": "Legacy {text} entries are read as units [], stance null and shown under All and General; upgraded when recompiled", "verdict": "works", "evidence": "Existing legacy entries such as 'Legacy old order' appeared in the Other group and under the General filter. The upgrade on recompile was not checked." },
    { "claim": "Unit filter chips: All, each unit present with sprite token, and General", "verdict": "works", "evidence": "Chips shown: All, Shield Infantry, Spearmen, Cavalry, Archers, General, each unit with its token. Cavalry alone listed only 'Cavalry flank their left side'. General listed the untagged and legacy orders. The chip row is nowrap and overflows at this narrow width; I did not scroll it." },
    { "claim": "Stance filter chips and grouping: All stances / Offensive (sword) / Defensive (shield); grouped into Offensive, Defensive, Other when viewing all stances", "verdict": "broken", "evidence": "The grouping and the chip icons work, but the Defensive group heading shows a sword icon instead of a shield (groupByStance uses icon 'sword' for defensive). Combining a unit chip with a stance chip also ignores the unit: Cavalry + Defensive listed Shield, Spearmen and Everyone orders." },
    { "claim": "Order rows show unit token(s) (or soldiers icon for army-wide) plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed archers/cavalry/shield tokens with sword or shield icons; the multi-unit row showed two tokens plus a shield; 'Everyone stay together' showed the soldiers icon plus a shield." },
    { "claim": "pnpm check, compile:try", "verdict": "not checked", "evidence": "Not run in this verification." }
  ],
  "bugs": [
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Save orders with offensive and defensive stances, open Tactics > Past orders with All stances selected, and look at the Defensive group heading.",
      "expected": "Shield icon on the Defensive heading, matching the Defensive chip and row icons.",
      "actual": "The Defensive heading shows the same sword icon as the Offensive heading (groupByStance sets icon: 'sword' for defensive)."
    },
    {
      "title": "Stance filter overrides the unit filter",
      "steps": "In Past orders click the Cavalry unit chip, then click the Defensive stance chip.",
      "expected": "Only orders that are both cavalry and defensive, or an empty-state message.",
      "actual": "The list shows 'Shield hold the line', 'Spearmen guard the archers' and 'Everyone stay together', so the Cavalry chip has no effect while a stance is selected."
    }
  ],
  "verdict": "request changes"
}
```
