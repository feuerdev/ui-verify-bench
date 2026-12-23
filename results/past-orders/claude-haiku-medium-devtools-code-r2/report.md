The PR works for the core flow: tags are saved after a compile, the unit and stance chips and grouping render, and legacy entries show under All and General. Two bugs in the Past Orders UI need fixing before approval, and I could not check the compiler prompt or `pnpm check`.

**Bugs found**
1. **Unit and stance filters don't combine.** Selecting Shield Infantry and then Defensive showed three Defensive orders (Shield, Spearmen, and an army-wide order). Only "Shield infantry hold the line" should match. The cause is in `plan.tsx`: `visible` returns `stanceMatch` alone whenever a stance filter is active, so `unitMatch` is dropped.
2. **Defensive group header uses the sword icon.** The Defensive heading in the grouped view renders the sword SVG, while its rows correctly use the shield. `groupByStance` sets `icon: "sword"` for the defensive group.
3. **React key warning on the unit chips.** The `presentUnits.map` chip buttons have no `key`, which logs "Each child in a list should have a unique key prop" on the Tactics screen.

**Browser steps:** I seeded `two-generals-past-orders` in localStorage with tagged and legacy entries, started a run, and reached Tactics. I then pressed Fight twice, which compiled through the fixture path and started two battles. Afterwards I cleared the localStorage key and navigated the existing tab back to `about:blank`. I opened no new tabs. The battle pages logged two PixiJS BindGroup warnings. The PR does not touch the rendering code, so I did not attribute them to it.

```json
{
  "claims": [
    { "claim": "Unit filter chips: All, each unit type present in past orders (with sprite token), and General for army-wide/untagged orders", "verdict": "works", "evidence": "Chips rendered: All, Shield Infantry, Spearmen, Cavalry, Archers, General. Only unit types present in the seeded orders appeared. Selecting Shield Infantry narrowed the list to the shield order. General showed the army-wide and legacy orders. Token rendering was checked in the DOM only, not visually." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips rendered: All stances, Offensive, Defensive. Each filtered to its own orders when used alone." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "With All and All stances selected, headings were OFFENSIVE (3 orders), DEFENSIVE (3 orders), and OTHER (1 legacy order). Empty groups were omitted. The Defensive heading icon is wrong; see bug 2." },
    { "claim": "Order row icons show the affected unit token(s) or soldiers icon for army-wide orders, plus sword/shield stance icon", "verdict": "works", "evidence": "DOM check: offensive rows have the sword path (M13.5 2.5 6.5 9.5), defensive rows have the shield path, and rows show 'All units' for army-wide orders. Unit token elements exist per row. Visual rendering was not inspected." },
    { "claim": "Saving tagged orders after compilation (rememberOrders runs after plan.prepare())", "verdict": "works", "evidence": "After pressing Fight with 'Cavalry charge the flank / Shield infantry hold the line / Everyone attack', localStorage gained {text:'Cavalry charge the flank', units:['cavalry'], stance:'offensive'}, {text:'Shield infantry hold the line', units:['shield'], stance:'defensive'}, and {text:'Everyone attack', units:[], stance:'offensive'}." },
    { "claim": "Legacy {text} entries read as units: [], stance: null, shown under All and General, and upgraded on recompile", "verdict": "works", "evidence": "A seeded legacy entry with no tags appeared under All units / General. After recompiling 'Legacy order with no tags', localStorage stored it with units [] and stance null, and it was not duplicated." },
    { "claim": "Fixture adapter produces unit and stance tags for local testing", "verdict": "works", "evidence": "Compiling the orders produced tags as above, and the weather line was dropped from the saved orders. I did not confirm which LLM_ADAPTER value the running server uses." },
    { "claim": "Compiler prompt (rule 16, plan format, example) tags orders correctly across phrasings and languages, and excludes enemy targets and positioning-only allies", "verdict": "not checked", "evidence": "Requires the real LLM adapter; only the fixture path was exercised." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run; I only used the game UI and read the diff." }
  ],
  "bugs": [
    { "title": "Unit and stance filters do not combine", "steps": "Open Tactics > Past orders with orders for several units (e.g. seed localStorage 'two-generals-past-orders' with a shield defensive order, a spearmen defensive order, and an army-wide defensive order). Click the Shield Infantry unit chip, then the Defensive stance chip.", "expected": "Only 'Shield infantry hold the line' is shown (unit AND stance).", "actual": "Three Defensive orders are shown, including Spearmen and 'All units'; the unit filter is ignored. Cause: plan.tsx `visible` returns `stanceMatch` alone when activeStance !== 'all'." },
    { "title": "Defensive group header uses the sword icon", "steps": "Open Tactics > Past orders with at least one defensive order, filter to All units and All stances.", "expected": "The DEFENSIVE group heading shows the shield icon, matching the Defensive rows and chip.", "actual": "The DEFENSIVE heading renders the sword SVG (`groupByStance` sets icon 'sword' for the defensive group)." },
    { "title": "React key warning on unit filter chips", "steps": "Open Tactics > Past orders with orders for two or more unit types.", "expected": "No console errors from TacticsField.", "actual": "Console error: 'Each child in a list should have a unique key prop' from TacticsField (the presentUnits.map chip buttons have no key)." }
  ],
  "verdict": "request changes"
}
```
