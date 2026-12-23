**Request changes.** In the running game, all 14 combinations of a specific unit or General with Offensive or Defensive returned incorrect results. The stance selection overrode the unit selection. On a 375-pixel screen, four unit filters were also completely hidden.

I verified compilation and persistence through both Arena **Fight** and Friends **Lock in** at commit `4e8d637`. I closed the game tab after testing.

```json
{
  "claims": [
    {
      "claim": "Compiled plans expose normalized text, units and stance metadata, and the compiler version is 14.",
      "verdict": "works",
      "evidence": "The Arena compile response contained all three fields and a version 14 signature. A repeated cavalry order appeared once. “Archers and spearmen advance.” had both unit types. “Everyone regroup.” had an empty unit list and null stance."
    },
    {
      "claim": "The compiler prompt specifies reusable orders in the player's wording, directed allies, skipped instructions and stance.",
      "verdict": "works",
      "evidence": "The commit adds these instructions in rule 16 and includes orders in both the plan format and the worked example."
    },
    {
      "claim": "The live LLM recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used the fixture adapter. Its German and English results are reported below. No live LLM compilation was run."
    },
    {
      "claim": "The fixture produces unit and stance tags and omits skipped instructions.",
      "verdict": "broken",
      "evidence": "“Cavalry charge enemy archers.” correctly produced Cavalry and Offensive. A standalone weather instruction was skipped. Other inputs tagged enemy targets and positioning allies, merged separate orders, or dropped a valid order alongside a skipped one."
    },
    {
      "claim": "Arena Fight and Friends Lock in save compiled orders after preparation.",
      "verdict": "works",
      "evidence": "Typing in Arena left Past Orders unchanged. After Fight, the stored entries matched the compile response and the battle played. Friends Lock in also saved tagged orders while the room was still waiting for an opponent."
    },
    {
      "claim": "Legacy text-only entries remain usable and acquire metadata when recompiled.",
      "verdict": "works",
      "evidence": "I seeded two text-only entries in an isolated browser context. Both opened as All units. Recompiling one upgraded it in place to Archers and Defensive. The untouched entry appeared under General and Other in mixed history. Add to orders worked, and forgetting the entry persisted across reload."
    },
    {
      "claim": "Existing database rows without compiled orders remain compatible.",
      "verdict": "not checked",
      "evidence": "CompiledPlan.orders is optional in the source. I exercised legacy browser storage, but did not load a pre-version-14 database row."
    },
    {
      "claim": "Unit and stance chips filter Past Orders.",
      "verdict": "broken",
      "evidence": "I checked all 24 combinations of eight unit choices and three stance choices against the stored tags. All ten combinations that left at least one filter on All worked. All 14 combinations that narrowed both filters returned rows from other units."
    },
    {
      "claim": "The menu exposes All, the unit types present, and General.",
      "verdict": "broken",
      "evidence": "Mixed history produced the expected chips on desktop. At 375 pixels, Cavalry, Archers, Catapults and General were fully clipped. With only legacy entries, the orders were visible but neither All nor General was displayed."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive and Other, with the corresponding stance icons.",
      "verdict": "broken",
      "evidence": "The three groups contained rows matching their stored stances. The Offensive and Defensive headings both rendered the sword. The Defensive chip and defensive rows rendered the shield."
    },
    {
      "claim": "Order rows show affected unit sprites or the soldiers icon, plus the applicable stance icon.",
      "verdict": "works",
      "evidence": "The joint advance order showed both Spearmen and Archers sprites plus a sword. “Everyone fall back.” showed soldiers plus a shield. Neutral army-wide rows showed soldiers without a stance icon."
    },
    {
      "claim": "The compile:try CLI logs orders, and the workspace has no TypeScript diagnostics.",
      "verdict": "not checked",
      "evidence": "I saw the new orders log statement in try-compile.ts. I did not run the live-provider CLI, pnpm check, or VS Code diagnostics. The supplied checkout had no installed project dependencies."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit",
      "steps": "Save “Cavalry charge enemy archers.” and “Archers hold behind the shield infantry.” Open Past Orders and select Cavalry, then Defensive.",
      "expected": "With no defensive cavalry order, the menu shows its empty state.",
      "actual": "Both chips showed as selected, but the defensive archer order appeared. In the full test history, all three defensive orders appeared and none directed cavalry."
    },
    {
      "title": "Mobile layout clips unit filters",
      "steps": "With history covering all six unit types and General, open Past Orders at a 375-pixel viewport.",
      "expected": "Every unit chip is reachable by touch.",
      "actual": "The 741-pixel chip row occupied a 301-pixel container with hidden overflow. Shock Infantry was cut off. Cavalry, Archers, Catapults and General were entirely hidden."
    },
    {
      "title": "Defensive group heading uses the offensive sword",
      "steps": "Save a defensive order, open Past Orders and select All stances.",
      "expected": "The Defensive heading uses the same shield as its chip and rows.",
      "actual": "The heading used the same sword SVG as Offensive. The row beneath it used a shield."
    },
    {
      "title": "Reusing a long order loses its final instructions",
      "steps": "Enter a single 370-character order in the 400-character tactics field, lock in, then unlock and add that order from history to an empty field.",
      "expected": "Reusing the order restores all 370 characters.",
      "actual": "The fixture saved and restored exactly 300 characters. My catapult order ended mid-word at “all allie” and lost its target-priority instruction."
    },
    {
      "title": "Fixture tags referenced units as recipients and misses directed units",
      "steps": "Compile “Shock infantry attack the opposing cavalry.”, “Shield infantry hold in front of the archers.” and “At ten seconds, catapults bombard the enemy.”",
      "expected": "The respective unit tags are Shock Infantry, Shield Infantry and Catapults.",
      "actual": "The first order also tagged the opposing Cavalry. The second also tagged the allied Archers used for positioning. The third had no unit tag and appeared as General."
    },
    {
      "title": "Fixture stance tags disagree with the prompt's worked example",
      "steps": "With Archers and Cavalry recruited, compile the example's two sentences on separate lines.",
      "expected": "As specified in the example, “Archers keep their distance and shoot.” is Defensive and the cavalry's delayed charge is Offensive.",
      "actual": "The fixture marked the archers Offensive and gave the cavalry a null stance. Separately, “Bogenschützen halten die Stellung.” was stored as General with null stance."
    },
    {
      "title": "Fixture treats a whole line as one order, including when skipping it",
      "steps": "Compile “Have the cavalry flank. Have the spearmen brace.” on one line. Also try “Catapults hold. Change the weather.”",
      "expected": "The flank and brace can be reused separately with their respective stances. The catapult hold survives when the weather instruction is skipped.",
      "actual": "The first line became one Offensive entry for both units. The second line produced no history entry at all."
    },
    {
      "title": "Repeated lines can push a distinct order out of history",
      "steps": "Enter “Shock hold.” on 20 lines, followed by “Catapults bombard.” on line 21, then lock in.",
      "expected": "Both distinct orders are saved.",
      "actual": "The compile signature contained the full input, but the response and history contained only “Shock hold.”"
    },
    {
      "title": "Legacy-only history omits the advertised General chip",
      "steps": "Open Past Orders with only legacy text-only entries in browser storage.",
      "expected": "The entries are available through the advertised All and General choices.",
      "actual": "The entries displayed as All units, but the entire unit filter row was absent. General appeared once a unit-tagged entry existed."
    },
    {
      "title": "Opening unit filters emits a React key error",
      "steps": "Open Past Orders with unit-tagged history and inspect the Chrome console.",
      "expected": "The unit chip list renders without a React error.",
      "actual": "React reported that each child in a list needs a unique key. Its stack pointed to the unit-filter button in TacticsField. I observed it in both Arena and Friends."
    }
  ],
  "verdict": "request changes"
}
```
