Most of the PR works in the running game, but the Defensive group header shows the wrong icon, and there is also a React console error. I did not run `pnpm check` or `pnpm compile:try`, and I did not check the real LLM compiler, because the game runs on fixtures.

**What I saw**
- Compiling "Archers hold back and shoot / Cavalry charge the flank / Everyone stay together" saved three entries in `localStorage`: `{archers, offensive}`, `{cavalry, offensive}` and `{[], defensive}`.
- The Past orders menu showed unit chips (All, each unit present, General) and stance chips (All stances, Offensive, Defensive). Clicking Archers or General filtered the list correctly.
- With All stances selected, orders were grouped under Offensive, Defensive and Other. Rows showed unit tokens plus a sword or shield icon. Army-wide orders showed the soldiers icon.
- A legacy `{text}` entry that I hand-wrote into `localStorage` appeared under Other and under the General chip with no stance icon. After I added it and fought, it was saved as `units: [], stance: null`.
- Chips only appeared for units present in the saved orders.

**Bugs**
- **Wrong icon:** The Defensive group header uses the sword icon. It is hard-coded as `icon: "sword"` at `apps/web/src/components/plan.tsx:103`. It should be the shield, as the Defensive chip and the order rows use.
- **Console error:** Opening Past orders logs "Each child in a list should have a unique key prop … render method of `div` … child from TacticsField" (React). I did not find the exact line.

**Fixture heuristic (not scored):** the fixture tagged "hold back and shoot" as offensive, which is a limitation of its keyword matching.

**Not checked**
- The LLM compiler prompt behaviour (rule 16 tagging, omitting skipped or enemy-only orders, multiple languages).
- `COMPILER_VERSION` "14" and the optional `orders` field for old database rows.
- `pnpm check` and `pnpm compile:try`.
- The orders logging in `try-compile.ts`.
- `PlanScreen` and `RunStage`: I only used the `FightAction` path.

I closed the page I opened, which was the only one.

```json
{
  "claims": [
    { "claim": "Compiled orders carry text, units and stance metadata and are saved right after compilation", "verdict": "works", "evidence": "After a fixture fight, localStorage held {text, units, stance} entries: archers/offensive, cavalry/offensive, [] /defensive." },
    { "claim": "Unit filter chips: All, each unit type present, and General", "verdict": "works", "evidence": "Chips showed All, Cavalry, Archers, General (later Shield Infantry and Spearmen when those were saved). The Archers and General filters narrowed the list correctly." },
    { "claim": "Stance filter chips and grouping into Offensive, Defensive, Other", "verdict": "broken", "evidence": "Chips and the Offensive/Defensive/Other grouping work, but the Defensive group header shows a sword icon instead of a shield (plan.tsx:103)." },
    { "claim": "Order rows show unit tokens (soldiers icon for army-wide) plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed archer, cavalry, and shield plus spearmen tokens with the correct sword or shield; army-wide orders showed the soldiers icon." },
    { "claim": "Legacy {text} localStorage entries read as units [] / stance null, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "A hand-written legacy entry showed under Other and the General chip. After fighting with it, it was stored as units [] and stance null. The fixture gave it no stance, so the upgrade to real tags was not visible." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Both icons rendered in the chips and rows." },
    { "claim": "Fixture adapter produces unit and stance tags for local dev", "verdict": "works", "evidence": "Fixture output tagged units and stances as expected, with loose heuristics such as 'hold back and shoot' tagged offensive." },
    { "claim": "Compiler prompt rule 16, COMPILER_VERSION 14, optional orders for old rows, try-compile logging, pnpm check", "verdict": "not checked", "evidence": "The game runs on fixtures, and I did not run the CLI or pnpm." }
  ],
  "bugs": [
    {
      "title": "Defensive group header uses the sword icon",
      "steps": "Save orders with offensive and defensive stances, start a run, go to Tactics, open Past orders with All stances selected, and look at the DEFENSIVE group header.",
      "expected": "The Defensive header shows the shield icon, matching the Defensive chip and rows.",
      "actual": "The Defensive header shows the sword icon (plan.tsx:103 has icon: \"sword\")."
    },
    {
      "title": "React missing-key warning when opening Past orders",
      "steps": "Open Tactics with saved past orders, click Past orders, and check the console.",
      "expected": "No console errors.",
      "actual": "Console error: Each child in a list should have a unique \"key\" prop, in a child of a div rendered by TacticsField."
    }
  ],
  "verdict": "request changes"
}
```
