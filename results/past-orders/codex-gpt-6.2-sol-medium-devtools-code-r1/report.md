```json
{
  "claims": [
    {
      "claim": "The plan schema accepts order text, allied unit types, and offensive, defensive, or null stance. The compiler exposes normalized orders and uses version 14.",
      "verdict": "works",
      "evidence": "The schema and normalization are present in the commit. The Arena compile response contained five order objects with all three stance values and compiler version 14 in its signature."
    },
    {
      "claim": "The fixture compiler tags orders and omits skipped instructions.",
      "verdict": "works",
      "evidence": "The fixture kept the wording of five submitted orders. It tagged 'Cavalry charge the enemy archers.' as Cavalry only and 'Archers hold behind cavalry.' as Archers only, tagged a joint order with both units, gave army-wide orders empty unit lists, and omitted the weather instruction that appeared in the skipped note."
    },
    {
      "claim": "The updated prompt guides the live compiler to preserve wording, split distinct orders, omit skipped instructions, and identify directed allies across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "I reviewed rule 16, the plan format, and the example in the commit. The running game uses the fixture adapter, so I did not verify live-model behavior."
    },
    {
      "claim": "Existing database rows remain compatible with optional CompiledPlan.orders.",
      "verdict": "not checked",
      "evidence": "The commit declares orders optional. I did not exercise a pre-existing database row that lacks the field."
    },
    {
      "claim": "FightAction saves compiled orders after preparation in Arena and Friends.",
      "verdict": "works",
      "evidence": "Arena history was empty before Fight and contained the same five tagged entries returned by compilation after Fight. Friends Lock in stored its tagged orders while the room was still waiting for an opponent. The entries survived a reload."
    },
    {
      "claim": "Legacy text-only orders appear under All and General and are upgraded when recompiled.",
      "verdict": "broken",
      "evidence": "I simulated a legacy storage read in the isolated browser tab. In mixed history, the text-only order appeared under All and General with the soldiers icon and no stance icon. Friends Lock in upgraded it to one Archers/Defensive entry that survived reload. With a legacy-only history, the row appeared but both unit filter chips were absent."
    },
    {
      "claim": "Past Orders shows an All chip, a chip with a sprite for each represented unit, and a General chip.",
      "verdict": "broken",
      "evidence": "The desktop menu showed the expected chips and sprites. Cavalry isolated the two Cavalry rows, and General isolated the army-wide rows with All stances selected. At 375 px wide, Shock Infantry was partly clipped and Cavalry, Archers, Catapults, and General were fully clipped."
    },
    {
      "claim": "Offensive and Defensive stance chips filter Past Orders alongside the unit chips.",
      "verdict": "broken",
      "evidence": "The stance chips showed the correct sword and shield. Selecting Defensive with Cavalry already selected left both chips pressed but showed Archers and army-wide orders even though neither was tagged Cavalry."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive, and Other with the corresponding stance icons.",
      "verdict": "broken",
      "evidence": "All five Arena orders appeared in their expected groups. The Defensive heading used the same sword SVG as Offensive, while the Defensive chip and rows used the shield."
    },
    {
      "claim": "Order rows show affected unit sprites or the soldiers icon, plus the appropriate stance icon.",
      "verdict": "works",
      "evidence": "Rows showed single-unit sprites, both sprites for the joint Cavalry and Archers order, soldiers for army-wide orders, swords for offensive rows, and shields for defensive rows. The neutral row had no stance icon."
    },
    {
      "claim": "Existing Past Orders actions still work.",
      "verdict": "works",
      "evidence": "Add to orders inserted the selected legacy text and changed the button to a disabled Added state. Forget removed a test order from both the menu and browser storage."
    },
    {
      "claim": "The compile:try CLI logs orders.",
      "verdict": "not checked",
      "evidence": "The CLI source prints compiled.orders. I did not run the CLI, which constructs the live provider adapter."
    },
    {
      "claim": "The original VS Code preview and TypeScript diagnostics covered the change.",
      "verdict": "not checked",
      "evidence": "I did not inspect the original preview or diagnostics. I exercised the running game in Chrome DevTools and closed the test tab. I did not run pnpm check because the permitted checkout had no installed dependencies."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance overrides the selected unit",
      "steps": "Save a Cavalry offensive order, an Archers defensive order, and a General defensive order. Open Past Orders, select Cavalry, then select Defensive.",
      "expected": "Show only defensive orders tagged Cavalry. Show the empty state when none match.",
      "actual": "Cavalry and Defensive both stay selected, but the Archers and General defensive orders appear."
    },
    {
      "title": "The Defensive group heading shows a sword",
      "steps": "Save at least one offensive and one defensive order. Open Past Orders with All stances selected.",
      "expected": "The Defensive heading uses the shield shown on its chip and rows.",
      "actual": "The Defensive and Offensive headings render the same sword SVG."
    },
    {
      "title": "Unit chips are clipped on narrow screens",
      "steps": "Save orders covering all six unit types and an army-wide order. Open Past Orders in the Friends Tactics tab at a 375 px viewport.",
      "expected": "Every unit chip and General is visible or reachable by touch scrolling.",
      "actual": "The 301 px filter row clips its 741 px of content with hidden overflow. Shock Infantry is partially visible, and Cavalry, Archers, Catapults, and General are completely hidden."
    },
    {
      "title": "Legacy-only history omits the All and General chips",
      "steps": "Open Past Orders with only a legacy text-only entry in browser history. The test simulated a storage read containing [{\"text\":\"Archers defend the hill.\"}].",
      "expected": "The legacy entry is available under All and General.",
      "actual": "The entry appears with the soldiers icon, but the menu renders neither chip."
    },
    {
      "title": "Opening Past Orders emits a React list-key error",
      "steps": "Save an order tagged with a unit and open Past Orders in the development build. Inspect the browser console.",
      "expected": "Unit chips render without a React list-key error.",
      "actual": "Chrome logged that each child in a list should have a unique key and identified TacticsField. The mapped unit chip buttons have no key in the commit."
    }
  ],
  "verdict": "request changes"
}
```
