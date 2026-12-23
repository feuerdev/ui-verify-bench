**Request changes.** I verified the PR in the running game using Chrome DevTools, including Arena fights, Friends room lock-in, legacy order migration, and mobile layouts.

The main blocker is that **selecting a stance ignores the selected unit**. I also reproduced incorrect icons, inaccessible mobile filters, and lost order text.

Testing used an isolated browser context with fixture compilation. I closed the page afterward. No repository files were changed.

```json
{
  "claims": [
    {
      "claim": "The plan schema includes order text, allied unit types and nullable offensive or defensive stance.",
      "verdict": "works",
      "evidence": "Inspected schema.ts and observed all three fields in successful compilation responses."
    },
    {
      "claim": "The compiler prompt specifies order extraction, skipped instructions, directed allies and stance classification.",
      "verdict": "works",
      "evidence": "Rule 16, the plan format and the worked example are present in prompt.ts."
    },
    {
      "claim": "The live LLM correctly recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game uses the fixture adapter. No live model was exercised."
    },
    {
      "claim": "Compiled plans expose normalized orders and use compiler version 14.",
      "verdict": "works",
      "evidence": "Observed compiler version 14 in both Arena and Friends compilation signatures. Whitespace was trimmed and duplicate instructions produced one saved entry."
    },
    {
      "claim": "Existing database rows without compiled order metadata remain compatible.",
      "verdict": "not checked",
      "evidence": "CompiledPlan.orders is optional in the code, but I did not have an existing database row without metadata to exercise."
    },
    {
      "claim": "The fixture adapter produces unit and stance tags.",
      "verdict": "works",
      "evidence": "Compiled examples covering all six unit types, multiple directed units, army-wide orders and all three stance values. The fixture omitted the weather instruction."
    },
    {
      "claim": "Order metadata excludes enemy targets and allies referenced only for positioning.",
      "verdict": "broken",
      "evidence": "The fixture correctly excluded explicit enemy and behind references, but tagged both units for 'Archers stay beside shields.' and 'Cavalry attack archers.'"
    },
    {
      "claim": "Compiled orders retain the player's wording as reusable individual orders.",
      "verdict": "broken",
      "evidence": "The fixture combined two instructions on one line, truncated a 358-character instruction to 300 characters and omitted the 21st instruction of a 305-character submission."
    },
    {
      "claim": "The compile:try CLI logs compiled orders.",
      "verdict": "not checked",
      "evidence": "The logging statement is present in try-compile.ts. I did not execute the CLI."
    },
    {
      "claim": "FightAction, PlanScreen and RunStage save compiled orders after preparation.",
      "verdict": "works",
      "evidence": "Arena Fight and Friends Lock in both persisted tagged orders. Autosaving the draft alone did not populate history. Reusing an unchanged compiled plan restored a forgotten order without another compilation request."
    },
    {
      "claim": "Legacy text-only orders appear under All and General and upgrade when recompiled.",
      "verdict": "works",
      "evidence": "Seeded two legacy entries in isolated browser storage. Both appeared under All, General and Other. Recompiling one upgraded it to Catapults and Offensive without duplication. The other retained empty units and null stance."
    },
    {
      "claim": "Unit chips show the relevant unit sprites and filter past orders.",
      "verdict": "works",
      "evidence": "On desktop, all six unit chips and General appeared when represented in history. Individual filters returned matching orders, including multi-unit orders under both applicable units."
    },
    {
      "claim": "Unit and stance filters work together.",
      "verdict": "broken",
      "evidence": "Archers plus Offensive displayed Cavalry and General orders. Cavalry plus Defensive displayed unrelated defensive orders despite there being no matching cavalry order."
    },
    {
      "claim": "Stance chips and grouping distinguish Offensive, Defensive and Other.",
      "verdict": "broken",
      "evidence": "Individual stance filters and group membership worked, but the Defensive group heading displayed a sword instead of a shield."
    },
    {
      "claim": "Order rows show affected unit tokens or soldiers and the appropriate stance icon.",
      "verdict": "works",
      "evidence": "Verified single-unit, multi-unit, army-wide and neutral rows visually. Offensive rows used swords, defensive rows used shields and neutral rows omitted stance icons."
    },
    {
      "claim": "Past Orders remains usable on smaller screens.",
      "verdict": "broken",
      "evidence": "At 390px width several unit chips were clipped. At 320px the Defensive chip was also clipped. A six-unit order caused horizontal overflow at 375px."
    },
    {
      "claim": "Existing Add to orders and Forget actions continue working.",
      "verdict": "works",
      "evidence": "Adding inserted an order into the editor and disabled duplicate addition. Over-limit additions were disabled. Forget removed the saved entry without editing the current draft."
    },
    {
      "claim": "Workspace checks and TypeScript diagnostics pass.",
      "verdict": "not checked",
      "evidence": "Did not run pnpm check or independently reproduce the reported editor diagnostics."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance disables unit filtering",
      "steps": "Save offensive orders for Archers and Cavalry plus an army-wide offensive order. Open Past orders, select Archers, then Offensive.",
      "expected": "Only offensive orders directing Archers appear.",
      "actual": "All offensive orders appear while Archers remains visibly selected. plan.tsx:159 returns stanceMatch alone when a stance is selected."
    },
    {
      "title": "Defensive group heading uses the offensive sword",
      "steps": "Save offensive and defensive orders, then open Past orders with All stances selected.",
      "expected": "The Defensive heading uses the shield shown on its chip and rows.",
      "actual": "Both group headings use swords. plan.tsx:103 assigns sword to the Defensive group."
    },
    {
      "title": "Mobile filter chips are clipped and inaccessible",
      "steps": "Save orders covering several unit types and General. Open Past orders at 390px width, then at 320px.",
      "expected": "Every filter remains visible or reachable by scrolling.",
      "actual": "At 390px the unit row had 519px of content inside 316px with overflow hidden. Archers and General disappeared. At 320px the Defensive chip was also cut off."
    },
    {
      "title": "Multi-unit order pushes controls outside the mobile panel",
      "steps": "Compile 'Shields, spearmen, shock, cavalry, archers and catapults advance.' Change the draft so Add to orders is available. Open Past orders at 375px width.",
      "expected": "The order and its controls fit within the panel.",
      "actual": "The document expanded to 422px and the action buttons extended outside the paper panel. Forgetting that order restored the document width to 375px."
    },
    {
      "title": "Valid order text is silently truncated or omitted",
      "steps": "In a Friends room, lock in a single 358-character instruction, unlock and reuse it. Separately lock in 21 distinct short instructions totaling 305 characters.",
      "expected": "History preserves the complete accepted instructions within the editor's 400-character limit.",
      "actual": "The first instruction was saved and reinserted with only 300 characters. The second submission retained only its first 20 instructions. Both limits are present in the fixture and schema."
    },
    {
      "title": "Fixture tags referenced units as directed units",
      "steps": "Compile 'Archers stay beside shields.' and 'Cavalry attack archers.' in a room containing those units.",
      "expected": "The first order is tagged only Archers and the second only Cavalry.",
      "actual": "The fixture tagged Shield Infantry and Archers for the first order, and Cavalry and Archers for the second."
    },
    {
      "title": "Fixture classification disagrees with the PR's worked example",
      "steps": "Compile the prompt's two example orders on separate lines, starting with 'Archers keep their distance and shoot.' and 'Cavalry waits 10 seconds, then charges enemy archers if there are any, otherwise the nearest enemy.'",
      "expected": "The prompt example assigns Defensive to Archers and Offensive to Cavalry.",
      "actual": "The fixture returned Offensive for Archers and null for Cavalry. It also combined 'Spearmen hold. Archers shoot.' into one offensive order and classified 'Bogenschützen halten die Stellung.' as General with null stance."
    },
    {
      "title": "Opening Past Orders produces a React missing-key error",
      "steps": "Compile unit-specific orders, open Past orders and inspect the Chrome console.",
      "expected": "The filter list renders without React errors.",
      "actual": "React repeatedly reported that each child in a list should have a unique key. The stack points to the unit chip buttons in plan.tsx:256-257."
    }
  ],
  "verdict": "request changes"
}
```
