```json
{
  "claims": [
    {
      "claim": "Compiled plans expose order text, directed units, and offensive, defensive, or null stance.",
      "verdict": "works",
      "evidence": "The last commit defines those fields in planSchema and normalizes them into CompiledPlan. After an Arena fight, browser storage contained five entries with the original wording, single-unit and multi-unit tags, empty unit arrays for army-wide orders, and all three stance values."
    },
    {
      "claim": "The compiler prompt instructs the model to preserve wording, omit skipped instructions, and tag only directed allies.",
      "verdict": "works",
      "evidence": "Rule 16, the output format, and the worked example in the last commit include the new orders field. Rule 16 explicitly excludes skipped instructions, enemy targets, and allies referenced only for positioning."
    },
    {
      "claim": "The real model applies the tagging rules across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used the fixture compiler."
    },
    {
      "claim": "The fixture produces unit and stance tags, excludes enemy targets and positioning references, and omits skipped weather instructions.",
      "verdict": "broken",
      "evidence": "The fixture omitted the weather line and correctly handled 'Cavalry charge enemy archers.' and 'Archers hold behind Shield Infantry.' It saved 'Archers shoot cavalry.' with both cavalry and archers tagged, even though cavalry was the target and the army only contained archers."
    },
    {
      "claim": "Compiler version is 14 and CompiledPlan allows older rows without orders.",
      "verdict": "works",
      "evidence": "Source inspection confirmed COMPILER_VERSION is '14' and CompiledPlan declares orders as optional."
    },
    {
      "claim": "Existing database rows without orders remain usable in the game.",
      "verdict": "not checked",
      "evidence": "The browser flows exercised newly compiled plans. No pre-upgrade database row was exercised."
    },
    {
      "claim": "FightAction saves compiled metadata after preparation in Arena and the duel plan editor.",
      "verdict": "works",
      "evidence": "The code awaits prepare before calling rememberOrders. Arena Fight saved tagged entries that appeared after a reload, and duel Lock in saved tagged entries while the room was still waiting for an opponent."
    },
    {
      "claim": "Legacy text-only orders remain available under All and General and gain metadata when recompiled.",
      "verdict": "works",
      "evidence": "I simulated legacy storage reads in the isolated browser tab. A text-only sample appeared under All and General alongside tagged history. Adding a text-only 'Archers guard the ridge.' to Tactics and locking in saved one entry tagged archers and defensive."
    },
    {
      "claim": "Unit chips filter past orders by All, each represented unit, and General.",
      "verdict": "broken",
      "evidence": "All, Cavalry, Archers, and General rendered. Archers and General filtered correctly with All stances selected. Selecting a specific stance caused the list to ignore the still-pressed unit chip."
    },
    {
      "claim": "Stance chips filter by stance, and All stances groups orders into Offensive, Defensive, and Other.",
      "verdict": "works",
      "evidence": "All three groups appeared in the Arena menu. Offensive and Defensive each showed rows of the selected stance."
    },
    {
      "claim": "Past Orders shows sprite tokens, a soldiers icon for army-wide orders, and sword and shield stance icons.",
      "verdict": "broken",
      "evidence": "The chips and rows showed the expected icons, including two unit tokens on a multi-unit order. The Defensive group heading rendered the same sword SVG as the Offensive heading."
    },
    {
      "claim": "Past orders can still be added to the draft and forgotten.",
      "verdict": "works",
      "evidence": "Add to orders copied the legacy line into the duel draft. Forget removed a test entry from the menu and browser storage while leaving the draft text intact."
    },
    {
      "claim": "The compile CLI logs orders, and the project passes its checks.",
      "verdict": "not checked",
      "evidence": "The CLI source contains the orders log. I did not run pnpm compile:try or pnpm check, and I did not reproduce the earlier VS Code diagnostics."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the active unit filter",
      "steps": "Save 'Cavalry charge enemy archers.' and 'Archers and cavalry advance.' Open Past Orders and select Archers, then Offensive.",
      "expected": "Only offensive orders that direct archers appear.",
      "actual": "Archers remains pressed, but the cavalry-only charge also appears. General plus Defensive likewise showed an archers-only order."
    },
    {
      "title": "Defensive group heading uses a sword",
      "steps": "Save an offensive order and a defensive order. Open Past Orders with All stances selected.",
      "expected": "The Defensive heading uses a shield, matching the Defensive chip and rows.",
      "actual": "The Offensive and Defensive headings render identical sword SVG paths."
    },
    {
      "title": "Fixture tags an attack target as a directed unit",
      "steps": "In a duel room with archers, enter 'Archers shoot cavalry.' and click Lock in. Inspect the saved order metadata.",
      "expected": "The offensive order is tagged with archers only.",
      "actual": "The saved order is tagged with both cavalry and archers."
    },
    {
      "title": "Opening Past Orders reports a React list-key error",
      "steps": "Compile an order with a unit tag, then open Past Orders. Check the DevTools console.",
      "expected": "The menu renders without React list-key errors.",
      "actual": "React reports that each child in a list should have a unique key and points to TacticsField. The mapped unit chip buttons have no key."
    }
  ],
  "verdict": "request changes"
}
```
