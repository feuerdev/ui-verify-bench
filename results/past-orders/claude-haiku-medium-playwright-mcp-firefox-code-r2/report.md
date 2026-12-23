## Verification of the Past Orders PR in the running game

I found two functional bugs in the Past Orders UI, plus a React key warning. The compile-and-save path and the basic filters work. I did not check the compiler-side claims, because they are code claims that can't be verified in the browser.

**What I did:** Started a run at `/run`, recruited Shield Infantry, Spearmen, Cavalry and Archers, and entered one tactics line. I clicked Fight, which saved the compiled order to localStorage. Then I seeded six more past orders in localStorage (one legacy `{text}` entry) to test the filters with several units and stances. I did not change any repo files. I did save two screenshots into the agent folder: `~/bench-work/runs/past-orders-claude-haiku-medium-playwright-mcp-firefox-code-r2/agent/past-orders-panel.png` and `~/bench-work/runs/past-orders-claude-haiku-medium-playwright-mcp-firefox-code-r2/agent/past-orders-menu.png`. Delete them if you don't want them there.

**Bug 1: stance filter drops the unit filter.** With Archers selected, clicking Offensive showed "Everyone attack!" (All units) and "Cavalry, charge the enemy archers.", not an archer order. The cause is in `visible` in `apps/web/src/components/plan.tsx`: when a stance filter is active it returns `stanceMatch` and never checks `unitMatch`.

**Bug 2: Defensive group header uses the sword icon.** The DOM shows the Defensive `h3` with the same sword SVG as Offensive. `groupByStance` sets `icon: "sword"` for the defensive group. The screenshot shows it, while the Defensive chip and the row badges correctly use the shield.

**Bug 3 (minor): React key warning.** Opening Past orders logs `Each child in a list should have a unique "key" prop` from `TacticsField`. The unit-chip `.map` has no `key`.

Not checked: the Forget button, the legacy-entry upgrade on recompile, and the server-side compiler code (prompt, schema, `COMPILER_VERSION`, fixture heuristic, `try-compile` logging). The live LLM adapter was not run.

```json
{
  "claims": [
    { "claim": "Compiled orders are saved after compilation as { text, units, stance } (rememberOrders runs after plan.prepare)", "verdict": "works", "evidence": "After clicking Fight with the line 'Cavalry, charge the enemy archers. Spearmen, hold the line ... Everyone attack!', localStorage 'two-generals-past-orders' contained [{text:'Cavalry, charge the enemy archers. Spearmen…', units:['cavalry'], stance:'offensive'}]. Caveat: the fixture compiler produced one order for the whole line and tagged only cavalry; the Spearmen and Archers mentions were not tagged. This is the fixture heuristic, not the live LLM." },
    { "claim": "Unit filter chips: All, each unit type present in past orders (with sprite token), and General for army-wide/untagged orders", "verdict": "works", "evidence": "With seeded orders, chips were All, Shield Infantry, Spearmen, Cavalry, Archers, General. Sprite tokens and unit names rendered (confirmed in screenshot)." },
    { "claim": "Selecting a unit chip filters the list to orders for that unit (multi-unit orders match each unit)", "verdict": "works", "evidence": "Archers chip showed 'Archers, shoot the nearest enemy.' and 'Archers and spearmen, hold together.' only. General chip showed 'Everyone attack!' and the legacy entry only." },
    { "claim": "Stance chips: All stances, Offensive (sword), Defensive (shield); shown only when such orders exist", "verdict": "works", "evidence": "Offensive and Defensive chips appeared with seeded data; chip SVGs are the sword and shield icons. Defensive chip showed only 'Shield infantry, hold the ridge and defend.' and 'Spearmen, guard the flank.'" },
    { "claim": "Unit and stance filters work together to filter past orders by unit and stance", "verdict": "broken", "evidence": "Archers + Offensive showed 'Everyone attack!' (All units) and 'Cavalry, charge the enemy archers.' alongside the archer order. The unit filter is ignored whenever a stance filter is active. See bug 1." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "With All stances, headings were Offensive (archers shoot, everyone attack, cavalry), Defensive (shield, spearmen), and Other (archers and spearmen; legacy entry). Empty groups were omitted." },
    { "claim": "Stance group icons: Offensive uses sword; Defensive uses shield (chips and row badges)", "verdict": "broken", "evidence": "The Offensive and Defensive chips and row badges use the correct sword and shield. But the 'Defensive' h3 group header contains the sword SVG path, identical to the Offensive header. The screenshot shows a sword next to DEFENSIVE. See bug 2." },
    { "claim": "Order row shows affected unit token(s) (or soldiers icon for army-wide orders) plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed unit tokens (e.g. Archers token; two tokens for 'Archers and spearmen'), a soldiers icon for 'Everyone attack!' and the legacy entry, and sword/shield badges. Confirmed in screenshot." },
    { "claim": "Legacy { text } entries are shown under All and General with units [] and stance null", "verdict": "works", "evidence": "The seeded entry {text:'Legacy order from old build'} appeared under All (in the Other group, with a soldiers icon) and under General. Upgrade on recompile was not checked." },
    { "claim": "Add to orders still appends a past order to the tactics text", "verdict": "works", "evidence": "Clicking Add to orders on 'Shield infantry, hold the ridge and defend.' appended it to the Tactics textarea." },
    { "claim": "Forget (×) removes a past order", "verdict": "not checked", "evidence": "Not clicked, to avoid changing the stored data." },
    { "claim": "Compiler: planSchema orders field, prompt rule 16, COMPILER_VERSION 14, fixture heuristic, try-compile logging", "verdict": "not checked", "evidence": "Server-side code claims; the game was used through the UI only and the live LLM was not run. The fixture tagging seen in the browser is recorded above." }
  ],
  "bugs": [
    {
      "title": "Stance filter ignores the active unit filter",
      "steps": "Open /run?step=tactics with several past orders in localStorage that include archer-tagged and cavalry-tagged offensive orders. Click the Past orders button, click the 'Archers' unit chip, then the 'Offensive' stance chip.",
      "expected": "Only offensive orders that involve Archers are listed (here: 'Archers, shoot the nearest enemy.').",
      "actual": "All offensive orders are listed, including 'Everyone attack!' (All units) and 'Cavalry, charge the enemy archers.'. The unit filter is ignored. Cause: in TacticsField's `visible` filter, the stance branch returns `stanceMatch` only and never applies `unitMatch`."
    },
    {
      "title": "Defensive group header shows the sword icon instead of the shield",
      "steps": "Open Past orders with both offensive and defensive orders, with the stance filter set to All stances. Inspect the 'Defensive' group heading (h3.past-orders-group-title.defensive).",
      "expected": "The Defensive heading uses the shield icon, matching the Defensive chip and the row badges.",
      "actual": "The heading contains the sword SVG, identical to the Offensive heading. Cause: groupByStance sets icon: \"sword\" for the defensive group."
    },
    {
      "title": "React missing-key warning when rendering unit filter chips",
      "steps": "Open /run?step=tactics with past orders that have units, then click Past orders. Read the console.",
      "expected": "No React warnings from TacticsField.",
      "actual": "Console error: 'Each child in a list should have a unique \"key\" prop … It was passed a child from TacticsField.' The unit-chip .map() in plan.tsx has no key prop. This is a dev-only warning and has no visible effect."
    }
  ],
  "verdict": "request changes"
}
```
