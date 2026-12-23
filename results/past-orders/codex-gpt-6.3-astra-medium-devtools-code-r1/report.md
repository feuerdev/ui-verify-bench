**Request changes.** I verified the PR in the running game through both Arena and Friends. Saving and migration worked, but combined filtering, mobile layout, and the Defensive heading have reproducible bugs. I also found limitations in the fixture’s tagging.

I closed the test page and made no repository changes.

```json
{
  "claims": [
    {
      "claim": "The plan schema supports compiled orders with text, units and nullable stance.",
      "verdict": "works",
      "evidence": "Verified the schema in code and observed all three fields in the Arena compile response, including empty unit arrays and null stances."
    },
    {
      "claim": "The compiler prompt specifies order tagging, preserves player wording and excludes skipped instructions, targets and positioning references.",
      "verdict": "works",
      "evidence": "Verified rule 16, the plan format and the tagged example in prompt.ts."
    },
    {
      "claim": "The real LLM recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game uses the fixture adapter. Real model behavior could not be verified."
    },
    {
      "claim": "Compiled orders are normalized and the compiler version is 14.",
      "verdict": "works",
      "evidence": "The compile response contained compiler version 14, removed a duplicate cavalry order and returned canonical unit ordering."
    },
    {
      "claim": "Existing database rows without compiled order metadata remain compatible.",
      "verdict": "not checked",
      "evidence": "The compiled orders property is optional in code, but I did not exercise an existing database row without it."
    },
    {
      "claim": "The fixture produces unit and stance tags.",
      "verdict": "works",
      "evidence": "Compiled orders covering all six unit types, army-wide instructions, offensive, defensive and neutral stances. The weather instruction was omitted."
    },
    {
      "claim": "Tags identify only directed allied units and correctly classify the player's orders.",
      "verdict": "broken",
      "evidence": "The fixture tagged archers in both 'Cavalry attack archers' and 'Spearmen hold in front of archers'. It also classified the prompt's cavalry example as neutral and its archer example as offensive."
    },
    {
      "claim": "Arena and Friends save tagged orders after compilation.",
      "verdict": "works",
      "evidence": "Arena Fight and Friends Lock in both populated localStorage with compiled metadata. Orders remained available after a reload and across both modes."
    },
    {
      "claim": "Legacy text-only orders remain available and upgrade when recompiled.",
      "verdict": "works",
      "evidence": "Seeded two legacy entries in an isolated browser context. Both appeared in Past Orders. Recompiling one upgraded it to Archers and Defensive without duplication. The untouched entry remained available under General."
    },
    {
      "claim": "Unit chips show the units present in history, with sprites and a General option.",
      "verdict": "works",
      "evidence": "Initially saw only the four represented unit types. After compiling additional orders, all six appeared. Individual unit filters and General returned the corresponding tagged rows."
    },
    {
      "claim": "Offensive and Defensive stance filters work.",
      "verdict": "works",
      "evidence": "With All units selected, each stance chip returned only orders with that stance."
    },
    {
      "claim": "Unit and stance filters work together.",
      "verdict": "broken",
      "evidence": "Cavalry plus Defensive returned four non-cavalry orders. Spearmen plus Offensive returned every offensive order despite none being tagged Spearmen."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive and Other.",
      "verdict": "works",
      "evidence": "Observed all three groups with the correct tagged rows. Neutral and legacy entries appeared under Other."
    },
    {
      "claim": "Offensive and Defensive icons consistently distinguish the two stances.",
      "verdict": "broken",
      "evidence": "Chips and individual rows used the correct icons, but the Defensive group heading displayed the same sword SVG as Offensive."
    },
    {
      "claim": "Order rows show affected unit tokens or the army-wide soldiers icon.",
      "verdict": "works",
      "evidence": "Visually confirmed single-unit tokens, multiple tokens, soldiers icons and stance icons in the running menu."
    },
    {
      "claim": "Past Orders remains usable on narrow screens.",
      "verdict": "broken",
      "evidence": "At a 500 CSS-pixel viewport, the unit filter row had 426 pixels of available width and 519 pixels of content. General was completely clipped."
    },
    {
      "claim": "Existing Add to orders and Forget actions still work.",
      "verdict": "works",
      "evidence": "Adding a legacy order appended its text and disabled its Add button. Forget removed it from the menu and localStorage."
    },
    {
      "claim": "The compile CLI logs compiled orders.",
      "verdict": "not checked",
      "evidence": "Verified the logging statement in try-compile.ts but did not execute the CLI."
    },
    {
      "claim": "Workspace checks and TypeScript diagnostics pass.",
      "verdict": "not checked",
      "evidence": "Did not run pnpm check or the TypeScript compiler."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit",
      "steps": "Compile 'Cavalry charge enemy archers' and 'Archers stay behind shields'. Open Past Orders, select Cavalry, then Defensive.",
      "expected": "No matching orders, because the cavalry order is offensive.",
      "actual": "The defensive archer order appears while Cavalry remains selected. The filter predicate in plan.tsx uses only stanceMatch whenever a specific stance is selected."
    },
    {
      "title": "Narrow screens hide unit filter chips",
      "steps": "Save orders for Shield Infantry, Spearmen, Cavalry, Archers and General. Open Past Orders at a 500 CSS-pixel viewport.",
      "expected": "Every unit chip is reachable through wrapping or horizontal scrolling.",
      "actual": "General is completely hidden and Archers is partially clipped. The narrow-screen CSS sets nowrap and overflow hidden."
    },
    {
      "title": "Defensive group heading displays a sword",
      "steps": "Save offensive and defensive orders, then open Past Orders with All stances selected.",
      "expected": "Offensive has a sword and Defensive has a shield.",
      "actual": "Both group headings display swords. The Defensive chip and individual defensive rows correctly display shields."
    },
    {
      "title": "Fixture tags targets and positioning references as directed units",
      "steps": "Compile 'Cavalry attack archers' and 'Spearmen hold in front of archers'. Select Archers in Past Orders.",
      "expected": "Neither order appears because neither directs archers.",
      "actual": "Both orders appear under Archers. The compile response and stored metadata include archers for both."
    },
    {
      "title": "Fixture disagrees with the compiler prompt's stance examples",
      "steps": "Compile 'Archers keep their distance and shoot.' and 'Cavalry waits 10 seconds, then charges enemy archers if there are any, otherwise the nearest enemy.'",
      "expected": "The prompt's examples classify the archers as defensive and cavalry as offensive.",
      "actual": "The fixture saved the archers as offensive and cavalry with a null stance."
    },
    {
      "title": "Unit filter chips trigger a React missing-key error",
      "steps": "Open Past Orders with multiple tagged unit types and inspect the browser console.",
      "expected": "The menu renders without React list-key errors.",
      "actual": "React reports that each child in a list should have a unique key and identifies TacticsField. The mapped unit chip buttons lack a key prop. Reproduced in Arena and Friends."
    }
  ],
  "verdict": "request changes"
}
```
