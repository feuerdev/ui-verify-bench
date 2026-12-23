```json
{
  "claims": [
    {
      "claim": "Compiled plans expose normalized order metadata and use compiler version 14",
      "verdict": "works",
      "evidence": "The commit adds text, unit types, and nullable stance to the schema. The compiler trims and deduplicates entries and puts unit types in canonical order. An Arena compile response carried version 14, and a later fight saved offensive, defensive, and null stances."
    },
    {
      "claim": "The compiler prompt instructs the model to preserve player wording, omit skipped instructions, and tag only directed allies",
      "verdict": "works",
      "evidence": "Rule 16, the response format, and the worked example in the commit specify these behaviors."
    },
    {
      "claim": "The real model follows those tagging rules across languages and phrasings",
      "verdict": "not checked",
      "evidence": "The running game used the fixture adapter."
    },
    {
      "claim": "The fixture produces unit and stance tags, including army-wide and multi-unit orders",
      "verdict": "works",
      "evidence": "Arena saved both units for “Cavalry and archers advance.”, empty unit lists for “Everyone wait.” and “Everyone spread out.”, and omitted “Change the weather.”"
    },
    {
      "claim": "Compiled unit tags include only the allied units the order directs",
      "verdict": "broken",
      "evidence": "The fixture correctly excluded the target from “Cavalry flank enemy archers.” and the positioning reference from “Archers hold behind shield infantry.” It saved both Cavalry and Archers for “Cavalry flank archers.”"
    },
    {
      "claim": "FightAction and RunStage save compiled orders after preparation in Arena",
      "verdict": "works",
      "evidence": "The history gained five tagged entries after Fight. After I forgot one entry, the next Fight with unchanged tactics restored it with its tags. DevTools recorded a fight request and no new compile request for that round."
    },
    {
      "claim": "PlanScreen passes compiled orders to the history when locking in a Friends plan",
      "verdict": "works",
      "evidence": "In a private test room, Lock in triggered a successful compile followed by a successful lock. The tagged order was in browser storage, appeared after unlocking, and survived a reload."
    },
    {
      "claim": "Text-only legacy orders are readable and upgrade when recompiled",
      "verdict": "works",
      "evidence": "I supplied two legacy entries through a read shim in an isolated browser session. Both appeared with the soldiers icon. Adding “Archers guard the hill.” and locking in upgraded the existing entry to Archers and Defensive without creating a duplicate. The untouched entry persisted with an empty unit list and null stance."
    },
    {
      "claim": "All and General are available for legacy orders",
      "verdict": "broken",
      "evidence": "In a mixed history, the untagged legacy order appeared under All and General. With only text-only legacy entries present, the menu showed the rows but hid both chips."
    },
    {
      "claim": "Unit and stance chips filter Past Orders",
      "verdict": "broken",
      "evidence": "On desktop, unit chips worked with All stances, and stance chips worked with All units. With Cavalry and Defensive both pressed, the menu showed the defensive Archer and army-wide orders even though neither was tagged Cavalry."
    },
    {
      "claim": "Unit chips are shown for each unit type present in Past Orders",
      "verdict": "broken",
      "evidence": "At a 390 CSS-pixel viewport with all six unit types present, the unit strip was 316 pixels wide, its contents were 741 pixels wide, and horizontal overflow was hidden. Shock Infantry was cut off and the next four chips were fully hidden."
    },
    {
      "claim": "All stances groups orders under Offensive, Defensive, and Other with stance icons",
      "verdict": "broken",
      "evidence": "A mixed history displayed all three headings. The Defensive heading used a sword. With General and All stances selected, removing the only defensive General order left the neutral order without an Other heading."
    },
    {
      "claim": "Stance chips and order rows display sword, shield, unit, and soldiers icons",
      "verdict": "works",
      "evidence": "The Offensive chip and offensive rows showed swords. The Defensive chip and defensive rows showed shields. A two-unit order showed both sprite tokens, and army-wide and legacy rows showed the soldiers icon."
    },
    {
      "claim": "Existing database rows without compiled.orders remain compatible",
      "verdict": "not checked",
      "evidence": "The type marks orders optional and the history writer has a fallback for missing metadata. I did not exercise a pre-existing database row in the running game."
    },
    {
      "claim": "The compiler CLI prints orders and the PR passes the stated development checks",
      "verdict": "not checked",
      "evidence": "The CLI source contains the orders log. I did not run pnpm compile:try or pnpm check, and I did not inspect the earlier VS Code diagnostics or preview. I verified the running game directly and closed both test tabs."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance overrides the unit filter",
      "steps": "Save an offensive Cavalry order and defensive Archer and army-wide orders. Open Past Orders and select Cavalry, then Defensive.",
      "expected": "Show only orders matching both filters, or an empty state when none match.",
      "actual": "Both chips stay selected, but the menu shows the Archer and army-wide defensive orders."
    },
    {
      "title": "Mobile clips the unit filter chips",
      "steps": "Save tagged orders spanning all six unit types plus a General order. Open Past Orders at a 390-pixel viewport.",
      "expected": "Each unit chip and General is visible or reachable by touch.",
      "actual": "Shock Infantry is partly clipped. Cavalry, Archers, Catapults, and General are fully hidden in the non-scrollable strip."
    },
    {
      "title": "Defensive group header shows a sword",
      "steps": "Save a defensive order and open Past Orders with All stances selected.",
      "expected": "The Defensive heading uses the shield shown on the Defensive chip and rows.",
      "actual": "The Defensive heading shows a sword."
    },
    {
      "title": "Legacy-only history hides All and General",
      "steps": "Open Past Orders with a history containing only legacy entries shaped as {\"text\":\"…\"}.",
      "expected": "The legacy orders are accessible under All and General.",
      "actual": "The orders appear in an unfiltered list and neither chip is rendered."
    },
    {
      "title": "Neutral-only filter results lose the Other heading",
      "steps": "Keep a tagged unit order and save both a defensive General order and a neutral General order. Select General and All stances, then forget the defensive General order.",
      "expected": "The remaining neutral order stays under Other.",
      "actual": "All stances stays selected, but the Other heading disappears."
    },
    {
      "title": "Fixture tags the target of a cavalry order as a directed unit",
      "steps": "Recruit Cavalry and Archers, enter “Cavalry flank archers.” as its own order, and compile through Fight or Lock in.",
      "expected": "The order is tagged Cavalry and Offensive.",
      "actual": "The order is tagged Cavalry, Archers, and Offensive, so it also appears under Archers."
    },
    {
      "title": "Opening tagged history emits a React list-key error",
      "steps": "Save a unit-tagged order and open Past Orders with Chrome DevTools recording the console.",
      "expected": "The filter chips render without a React list-key error.",
      "actual": "Chrome reports that a child from TacticsField lacks a unique key. The unit-chip loop in the commit has no key on its buttons."
    }
  ],
  "verdict": "request changes"
}
```
