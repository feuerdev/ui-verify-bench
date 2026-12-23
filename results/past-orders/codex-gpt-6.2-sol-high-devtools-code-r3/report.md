```json
{
  "claims": [
    {
      "claim": "The plan schema adds order text, unit types, and an offensive, defensive, or null stance.",
      "verdict": "works",
      "evidence": "The committed schema defines all three fields. An Arena compile saved examples of both stances, a null stance, multiple units, and an empty unit list."
    },
    {
      "claim": "The compiler normalizes and exposes orders, and the compiler version increases to 14.",
      "verdict": "works",
      "evidence": "The commit trims text, removes duplicate and blank entries, and puts unit types in canonical order. A live Arena compile response had an orders field and a signature with compiler version 14."
    },
    {
      "claim": "Older database rows remain compatible when compiled orders are absent.",
      "verdict": "not checked",
      "evidence": "The committed CompiledPlan type makes orders optional and the client has a fallback. I had no pre-PR database row to exercise in the game."
    },
    {
      "claim": "The real-model prompt preserves player wording, splits distinct orders, omits skipped instructions, and tags only directed allies across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The committed rule, output format, and example include the order-tagging instructions. The running game used the fixture compiler, so I could not verify real-model behavior."
    },
    {
      "claim": "The fixture compiler produces unit and stance tags.",
      "verdict": "broken",
      "evidence": "The Arena sample kept player wording, omitted the weather instruction, and correctly handled several unit, stance, and army-wide cases. In Friends, it tagged enemy Cavalry as a directed unit for 'Archers attack the opposing cavalry.' It also tagged the PR prompt's defensive example, 'Archers keep their distance and shoot.', as Offensive."
    },
    {
      "claim": "Arena and Friends save tagged orders after preparation.",
      "verdict": "works",
      "evidence": "Arena saved six tagged orders after Fight. A later fight with unchanged tactics restored a forgotten order with its tags and made no new compile request. Friends saved a tagged order when the first player locked in while the opponent was still editing."
    },
    {
      "claim": "Legacy text-only orders remain usable and acquire tags when recompiled.",
      "verdict": "works",
      "evidence": "With a simulated text-only entry in an isolated browser context, 'Cavalry charge the center.' appeared with the All units icon and could be added. Locking in replaced it with a single Cavalry and Offensive entry, which remained in localStorage after reload."
    },
    {
      "claim": "The unit chips show All, each present unit with its sprite, and General for army-wide or untagged orders.",
      "verdict": "broken",
      "evidence": "All six expected chips appeared for the mixed desktop history, and unit chips rendered sprite tokens. A legacy-only history showed the order with no All or General chip. At 390 px, Cavalry was cut off and Archers and General were entirely hidden."
    },
    {
      "claim": "Unit and stance chips filter the order history.",
      "verdict": "broken",
      "evidence": "Cavalry and General filtered correctly with All stances selected. With Cavalry and Defensive both visibly pressed, the menu showed Archers and Shield Infantry/Spearmen orders. With General and Offensive both pressed, it also showed unit-specific orders."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive, and Other, with sword and shield iconography.",
      "verdict": "broken",
      "evidence": "The mixed history grouped the rows under all three headings. The stance chips showed the correct sword and shield, while the Defensive group heading rendered the same sword SVG as Offensive."
    },
    {
      "claim": "Rows show the affected unit tokens or soldiers icon and the corresponding stance icon.",
      "verdict": "works",
      "evidence": "The two-unit order showed Shield Infantry and Spearmen tokens, an army-wide order showed soldiers, and defensive and offensive rows showed a shield and a sword respectively. The neutral row had no stance icon."
    },
    {
      "claim": "Past orders can still be added and forgotten.",
      "verdict": "works",
      "evidence": "In Friends, Add to orders inserted the Archers line and changed the button to Added. Forget removed another row from the menu and localStorage."
    },
    {
      "claim": "The compiler CLI prints order metadata.",
      "verdict": "not checked",
      "evidence": "The committed CLI contains an orders log statement. I did not run pnpm compile:try."
    },
    {
      "claim": "The PR's reported VS Code diagnostics, HTML preview, and issue closure.",
      "verdict": "not checked",
      "evidence": "I verified the running game and the commit. I did not rerun pnpm check or independently verify the earlier diagnostics, preview, or #196 closure."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance overrides the unit filter",
      "steps": "Save 'Cavalry flank enemy archers.' and 'Archers kite behind Shield Infantry.' Open Past Orders, select Cavalry, then select Defensive.",
      "expected": "Both filters apply together and the menu shows no matching orders.",
      "actual": "Both chips remain pressed, but the menu shows the defensive Archers order."
    },
    {
      "title": "Unit chips are clipped on a phone-width viewport",
      "steps": "Save orders tagged Shield Infantry, Spearmen, Cavalry, Archers, and General. Open Past Orders at 390 px wide.",
      "expected": "Every unit chip is visible or reachable by touch.",
      "actual": "Cavalry is partly clipped, Archers and General are hidden, and the unit strip has no user-scrollable overflow."
    },
    {
      "title": "The Defensive group heading displays a sword",
      "steps": "Save an offensive and a defensive order. Open Past Orders with All stances selected.",
      "expected": "The Offensive heading shows a sword and the Defensive heading shows a shield.",
      "actual": "Both headings show the sword. The Defensive chip and defensive rows correctly show a shield."
    },
    {
      "title": "A legacy-only history has no General chip",
      "steps": "Open Past Orders with a history containing only a legacy text-only entry.",
      "expected": "The menu displays All and General, and the legacy entry is available under General.",
      "actual": "The entry is shown with the All units icon, but the unit filter row is absent."
    },
    {
      "title": "Fixture compilation saves misleading unit and stance tags",
      "steps": "With the fixture compiler, lock in 'Archers attack the opposing cavalry.' and 'Archers keep their distance and shoot.' as separate lines.",
      "expected": "Only Archers is tagged on both lines, and the second line is Defensive as specified in the prompt example.",
      "actual": "The first line also tags Cavalry. The second line is saved under Offensive."
    },
    {
      "title": "Rendering unit chips emits a React missing-key error",
      "steps": "Save a unit-tagged order and open Past Orders with the DevTools console recording.",
      "expected": "The menu renders without React list-key errors.",
      "actual": "React reports that a child from TacticsField lacks a unique key. The committed unit-chip loop renders buttons without keys."
    }
  ],
  "verdict": "request changes"
}
```
