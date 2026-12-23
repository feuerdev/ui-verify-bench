Request changes: the unit and stance filters do not combine. Picking a stance chip makes the app ignore the unit chip. Most of the rest works in the running game.

I used the game's fixture compiler, so the tags come from the fixture heuristic and not from the real LLM prompt. I did not run `pnpm check` or `pnpm compile:try`, and I did not test the Past Orders menu under Simple settings.

- **Menu and icons:** Past Orders showed unit chips (All, one chip per unit type present, General) and stance chips (All stances, Offensive, Defensive). Offensive and Defensive chips only appear once such orders exist. Rows showed unit tokens, a soldiers icon for army-wide orders, and sword or shield icons.
- **Grouping:** With All stances, rows were grouped under Offensive, Defensive and Other.
- **Saving after compile:** After Fight, localStorage held `{text, units, stance}` for every order. For example, "Shield infantry guard the archers" was saved as units `shield` and `archers`, stance `defensive`.
- **Legacy entries:** A seeded `{text}` entry showed under All and General in Other. After I added it to my orders and fought, it was saved as `{units: [], stance: "defensive"}`.
- **Fixture tagging:** It produced unit and stance tags. It does not drop "Make it rain tomorrow", because it only skips lines containing "weather". Whether the real prompt leaves out skipped or enemy-only orders, as the PR describes, I did not check.

The bug is in `apps/web/src/components/plan.tsx`, in the `visible` filter, which ends with `return activeStance === "all" ? unitMatch : stanceMatch;`. Choosing Spearmen with Defensive listed the Shield+Archers order as well, and Archers with Defensive listed the Spearmen order. Shield Infantry with Offensive listed only the archers and army-wide orders, none of them Shield Infantry.

```json
{
  "claims": [
    { "claim": "Unit filter chips: All, each unit type present in past orders (with sprite token), and General", "verdict": "works", "evidence": "Chips All, Shield Infantry, Spearmen, Archers and General appeared with tokens. Unit-only filtering returned correct rows, e.g. Archers showed only archer orders." },
    { "claim": "Stance filter chips and grouping: All stances, Offensive, Defensive; grouped into Offensive/Defensive/Other when viewing all stances", "verdict": "works", "evidence": "The three stance chips appeared (Defensive only once a defensive order existed). The All view showed OFFENSIVE, DEFENSIVE and OTHER headings. A stance chip on its own filtered correctly." },
    { "claim": "Order row icons: unit token(s) or soldiers icon for army-wide, plus sword/shield stance icon", "verdict": "works", "evidence": "Screenshot showed tokens, a soldiers icon for army-wide rows, and sword or shield icons on tagged rows." },
    { "claim": "Unit and stance filters work together", "verdict": "broken", "evidence": "With a stance chip active the unit chip is ignored. Spearmen+Defensive listed the Shield+Archers order, and Shield Infantry+Offensive listed only archer and army-wide orders." },
    { "claim": "Orders are saved with {text, units, stance} right after compilation", "verdict": "works", "evidence": "After Fight, localStorage held units and stance for each order, e.g. 'Spearmen hold the line behind the shields' as units spearmen, stance defensive." },
    { "claim": "Legacy {text} entries read as units [], stance null (shown under All and General) and are upgraded when recompiled", "verdict": "works", "evidence": "The seeded legacy entry showed under All and General in Other. After recompiling it was stored with stance defensive." },
    { "claim": "Fixture adapter (LLM_ADAPTER=fixture) produces unit and stance tags", "verdict": "works", "evidence": "Tags appeared in saved orders. The fixture does not drop non-game lines like 'Make it rain tomorrow'." },
    { "claim": "Compiler prompt tags orders in the player's wording, omits skipped instructions, excludes enemy targets and positioning-only allies, works across languages", "verdict": "not checked", "evidence": "The running game uses the fixture compiler, so the real LLM prompt was never exercised." },
    { "claim": "planSchema orders field, CompiledPlan.orders, COMPILER_VERSION 14", "verdict": "not checked", "evidence": "Not observable in the UI. Only the commit diff was read." },
    { "claim": "pnpm check / compile:try pass", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    {
      "title": "Unit filter ignored when a stance filter is selected",
      "steps": "Have past orders with several units and stances. Run, go to Tactics, then Past orders. Click the Spearmen unit chip, then the Defensive chip (or Archers + Defensive, or Shield Infantry + Offensive).",
      "expected": "Only orders that match both the unit and the stance are listed.",
      "actual": "Only the stance is applied. Spearmen+Defensive also showed the Shield+Archers order, and Shield Infantry+Offensive showed only archer and army-wide orders. Cause: `return activeStance === \"all\" ? unitMatch : stanceMatch;` in the `visible` filter in apps/web/src/components/plan.tsx."
    }
  ],
  "verdict": "request changes"
}
```
