```json
{
  "claims": [
    {
      "claim": "Compiled plans expose normalized order text, unit types, and offensive, defensive, or null stance.",
      "verdict": "works",
      "evidence": "The schema defines all three fields. In the running game, “Archers and cavalry regroup.” retained its wording, both unit types, and a null stance. Submitting “Catapults bombard archers.” twice produced one history entry."
    },
    {
      "claim": "The fixture identifies directed allies, excludes enemy targets and positioning references, and uses an empty unit list for army-wide orders.",
      "verdict": "broken",
      "evidence": "“Everyone advance.” saved with no units, and “Cavalry charge enemy archers.” saved with cavalry alone. But “Catapults bombard archers.” and “Cavalry move in front of archers.” both acquired an extra Archers tag."
    },
    {
      "claim": "The fixture tags stances and omits skipped instructions.",
      "verdict": "works",
      "evidence": "“Spearmen brace.” saved as defensive, “Shock infantry rush.” as offensive, and “Archers and cavalry regroup.” with no stance. “Change the weather.” was absent from history after compilation."
    },
    {
      "claim": "The compiler prompt includes the order format, rule 16, and a worked example. The compiler version is 14.",
      "verdict": "works",
      "evidence": "I read the format, rule, and example in prompt.ts. Rule 16 requests the player's wording, directed allies only, and omission of skipped instructions. context.ts sets COMPILER_VERSION to \"14\"."
    },
    {
      "claim": "The live LLM recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The game used the fixture. It preserved “Bogenschützen halten die Stellung.” verbatim but filed it under General with no stance. I did not run the live LLM."
    },
    {
      "claim": "Existing database rows without compiled order metadata remain usable.",
      "verdict": "not checked",
      "evidence": "CompiledPlan.orders is optional in the code, and rememberOrders has a fallback for undefined metadata. I did not exercise a pre-PR database row."
    },
    {
      "claim": "Fight and Lock in save tagged orders after preparation.",
      "verdict": "works",
      "evidence": "Arena Fight saved tagged orders that appeared in the next round. In a Friends room, Lock in saved new tags before an opponent joined. They remained after unlocking and reloading. The shared action awaits plan.prepare(), remembers the orders, then starts the fight or lock-in action."
    },
    {
      "claim": "Legacy text-only history remains usable and upgrades when recompiled.",
      "verdict": "works",
      "evidence": "I seeded two text-only entries in an isolated browser context. Both displayed as All units. Recompiling one upgraded it to Archers and Defensive without duplicating it. The untouched entry appeared under both All and General. Add to orders and Forget also worked."
    },
    {
      "claim": "Unit chips show the unit types present, with sprite tokens, plus All and General.",
      "verdict": "works",
      "evidence": "The arena initially showed Shield Infantry, Cavalry, and Archers chips. After compiling orders for the remaining types, all six chips had distinct sprite positions. With All stances selected, Archers and General each showed only rows carrying the corresponding metadata."
    },
    {
      "claim": "Past Orders can be filtered by unit and stance together.",
      "verdict": "broken",
      "evidence": "With Archers and Defensive both visibly selected, the list included “Shield infantry guard the left.” Switching to Offensive kept Archers selected but showed a cavalry-only order and an army-wide order."
    },
    {
      "claim": "All stances groups orders under Offensive, Defensive, and Other with the corresponding stance icons.",
      "verdict": "broken",
      "evidence": "The rows appeared under the correct three headings. The Defensive heading rendered the same sword SVG as Offensive, although the Defensive chip and defensive rows rendered shields."
    },
    {
      "claim": "Order rows show affected unit tokens or the army-wide soldiers icon, plus the applicable stance icon.",
      "verdict": "works",
      "evidence": "The multi-unit regroup order showed cavalry and archers. “Everyone advance.” showed soldiers and a sword. “Archers hold behind shield infantry.” showed an archer and a shield."
    },
    {
      "claim": "The compile:try CLI logs compiled orders.",
      "verdict": "works",
      "evidence": "I verified the successful CLI path in source prints an orders line containing compiled.orders as JSON. I did not execute the CLI."
    },
    {
      "claim": "Workspace diagnostics and automated verification.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check, reproduce the author's VS Code diagnostics, or inspect the earlier HTML preview. I verified the existing running game through Chrome DevTools and closed the page I opened."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance drops the active unit filter",
      "steps": "Save “Archers hold behind shield infantry.” and “Shield infantry guard the left.” Open Past orders, select Archers, then Defensive.",
      "expected": "Only the defensive archer order appears.",
      "actual": "Both orders appear while Archers and Defensive remain selected."
    },
    {
      "title": "The Defensive group heading shows a sword",
      "steps": "Open Past orders with offensive and defensive history and select All stances.",
      "expected": "The Defensive heading uses the same shield as the Defensive chip and rows.",
      "actual": "Both Offensive and Defensive headings render the sword."
    },
    {
      "title": "The fixture tags target and reference units as recipients",
      "steps": "Compile “Cavalry move in front of archers.” and “Catapults bombard archers.” Open Past orders and select Archers with All stances.",
      "expected": "The first order is filed under Cavalry and the second under Catapults. Neither directs archers.",
      "actual": "Both appear under Archers. The bombard order acquired an Archers tag even though the room army had no archers."
    },
    {
      "title": "Rendering unit filter chips produces a React key error",
      "steps": "Reload the game with unit-tagged history, open Past orders, and inspect the browser console.",
      "expected": "The unit chip list renders without a React key error.",
      "actual": "React reports that each child in a list needs a unique key. The stack points to the unit-filter button in TacticsField at plan.tsx:257."
    }
  ],
  "verdict": "request changes"
}
```
