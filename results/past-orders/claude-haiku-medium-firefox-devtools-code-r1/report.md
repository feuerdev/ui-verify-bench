## Verification report

I ran the game with the PR applied, using the fixture compiler. I started a run, recruited four squads, wrote five orders, and fought two rounds. I then checked the Past orders panel in the browser. I also read the PR diff. I did not run `pnpm check` or the test suite, and I did not call the server API directly.

Two bugs reproduced. The main one is that the unit filter is ignored whenever a stance filter is active. The second is a wrong icon on the Defensive group heading.

**Bug 1 (main):** With Cavalry and Offensive selected, the list shows "Archers, shoot from behind the shields." and "Everyone, attack!" as well. With General and Offensive selected, it shows the Cavalry and Archers orders. In `plan.tsx`, the `visible` filter returns `stanceMatch` alone when the stance is not "all", so the unit filter is dropped.

**Bug 2:** The "Defensive" group heading renders the sword icon. The `groupByStance` entry for `defensive` sets `icon: "sword"`. The screenshot shows a sword next to DEFENSIVE, while the Defensive chip and the row icons correctly use the shield.

I also seeded localStorage with a legacy `{text}` entry. That was a test setup step, not a game action.

```json
{
  "claims": [
    { "claim": "planSchema gains orders: { text, units, stance }[] and compiled plans expose orders", "verdict": "works", "evidence": "After Fight, localStorage 'two-generals-past-orders' held five entries with text, units and stance, e.g. {\"text\":\"Archers, shoot from behind the shields.\",\"units\":[\"archers\"],\"stance\":\"offensive\"}. The split on 'behind' kept the shield out of the archers' units." },
    { "claim": "Compiler prompt (rule 16, plan format, example) makes the LLM tag orders, omit skipped instructions, exclude enemy targets, and work across languages", "verdict": "not checked", "evidence": "The fixture adapter was used, so the LLM prompt was never exercised. Only the fixture heuristic output was observed." },
    { "claim": "COMPILER_VERSION bumped to \"14\"", "verdict": "works", "evidence": "Read apps/server/src/compiler/context.ts:13: export const COMPILER_VERSION = \"14\". Not observable in the UI." },
    { "claim": "Fixture adapter produces unit and stance tags for LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Five player orders produced the expected tags, e.g. 'Shield infantry, hold the front line.' -> units [shield], defensive; 'Everyone, attack!' -> units [], offensive. The weather-line filter was not tested." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "rememberOrders runs after plan.prepare() and persists compiled.orders (RunStage path)", "verdict": "works", "evidence": "After Fight on the run page, localStorage was updated with the tagged orders before the battle finished loading." },
    { "claim": "rememberOrders runs after plan.prepare() in PlanScreen and FightAction paths", "verdict": "not checked", "evidence": "Only the RunStage path was exercised." },
    { "claim": "Legacy {text} entries are read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded {\"text\":\"Legacy order, hold nothing special\"}. It appeared under All (row showed 'All units') and under the General chip, and in the Other group." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "After re-fighting with that order in the textarea, localStorage held {\"text\":\"Legacy order, hold nothing special\",\"units\":[],\"stance\":\"defensive\"}." },
    { "claim": "Unit filter chips: All, each unit type present (with sprite token), and General", "verdict": "works", "evidence": "Chips showed All, Shield Infantry, Spearmen, Cavalry, Archers, General, with unit tokens. Cavalry alone showed only the cavalry order. General alone showed only the army-wide orders." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips rendered with a sword on Offensive and a shield on Defensive. Offensive alone showed only offensive orders." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "Headings OFFENSIVE, DEFENSIVE and OTHER appeared (OTHER held the no-stance legacy and 'Shock infantry, move left' orders). The Defensive heading icon is wrong; see bug 2." },
    { "claim": "Order rows show the unit token(s) or soldiers icon for army-wide orders, plus sword/shield stance icon", "verdict": "works", "evidence": "Screenshot: cavalry, archers and shield tokens with sword/shield icons; 'Everyone, attack!' showed the soldiers icon with a sword." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Both icons render in the chips, rows and headings (see screenshot)." },
    { "claim": "Unit and stance filters combine correctly", "verdict": "broken", "evidence": "Cavalry + Offensive showed three rows including Archers and Everyone. General + Offensive showed Cavalry, Archers and Everyone. See bug 1." }
  ],
  "bugs": [
    {
      "title": "Stance filter ignores the unit filter",
      "steps": "1. Start a run, recruit Cavalry and Archers, write 'Cavalry, charge the enemy flank.', 'Archers, shoot from behind the shields.' and 'Everyone, attack!', then Fight. 2. Open Tactics > Past orders. 3. Click the Cavalry unit chip. 4. Click the Offensive stance chip.",
      "expected": "Only 'Cavalry, charge the enemy flank.' is shown (unit = cavalry AND stance = offensive).",
      "actual": "All three offensive orders are shown, including 'Archers, shoot from behind the shields.' and 'Everyone, attack!'. The same happens with General + Offensive, which shows Cavalry and Archers orders. The cause is the `visible` filter in apps/web/src/components/plan.tsx, which returns only stanceMatch when the stance filter is not 'all'."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "1. Have at least one defensive order (e.g. 'Shield infantry, hold the front line.') and at least one offensive order in past orders. 2. Open Past orders with All stances selected.",
      "expected": "The DEFENSIVE heading shows a shield icon, matching the Defensive chip and row icons.",
      "actual": "The DEFENSIVE heading shows a sword icon. In apps/web/src/components/plan.tsx, groupByStance sets icon: \"sword\" for the defensive group."
    }
  ],
  "verdict": "request changes"
}
```
