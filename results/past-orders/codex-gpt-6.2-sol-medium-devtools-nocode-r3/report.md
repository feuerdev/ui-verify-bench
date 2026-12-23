```json
{
  "claims": [
    {
      "claim": "The fixture compiler returns order text, directed allied units, and stance. Army-wide orders have an empty unit list.",
      "verdict": "works",
      "evidence": "The Arena compile response preserved the submitted wording. It tagged a cavalry charge against enemy spearmen as cavalry and offensive, a joint shield infantry and archers order with both allied units and defensive, and “Everyone, spread out.” with an empty unit list and null stance. “Archers, defend from behind the shield infantry.” tagged only archers."
    },
    {
      "claim": "The compiler signature uses version 14.",
      "verdict": "works",
      "evidence": "The Arena and Friends compile responses both included compiler version 14 in their signatures."
    },
    {
      "claim": "The compiler omits skipped instructions from the saved order metadata.",
      "verdict": "broken",
      "evidence": "The fixture response reported that weather was skipped, but it also returned “Make it rain.” as an untagged order. Past Orders displayed it afterward."
    },
    {
      "claim": "The compiler prompt tags orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "Only the fixture compiler was exercised. The German order “Kavallerie, greift die Feinde an.” was returned with an empty unit list and null stance. The LLM prompt behavior was not verified."
    },
    {
      "claim": "The fixture distinguishes offensive and defensive orders.",
      "verdict": "broken",
      "evidence": "The fixture correctly tagged the tested charge and rear-defense orders, but the Friends compile response tagged “Archers, defend the left flank.” as offensive. The saved row appeared in the Offensive group."
    },
    {
      "claim": "Tagged orders are saved after compilation and persist in localStorage.",
      "verdict": "works",
      "evidence": "After Arena Fight, the returned orders were present in localStorage and Past Orders remained available after reload. Friends Lock in saved its tagged order while the room was still waiting for an opponent."
    },
    {
      "claim": "FightAction, PlanScreen, and RunStage each save orders immediately after plan.prepare() completes.",
      "verdict": "not checked",
      "evidence": "Arena Fight and Friends Lock in verified the user-facing save behavior. The exact call timing and coverage of all three named components could not be established through the browser."
    },
    {
      "claim": "Legacy text-only orders remain readable and are upgraded when recompiled.",
      "verdict": "works",
      "evidence": "A test-only browser shim presented two text-only entries without directly modifying localStorage. Both rendered with the All units icon and no stance icon. Recompiling the same cavalry line produced one saved entry with cavalry and offensive tags."
    },
    {
      "claim": "Unit chips include All, each represented unit with its sprite, and General for army-wide or untagged orders.",
      "verdict": "broken",
      "evidence": "At desktop width, mixed history showed All, Shield Infantry, Cavalry, Archers, and General with the expected icons. General showed the untagged rows. With only legacy entries, both filter rows disappeared. At a 390 px touch viewport, the unit chip row clipped Archers and hid General."
    },
    {
      "claim": "Unit and stance filters narrow the order list.",
      "verdict": "broken",
      "evidence": "Individually, Archers, Shield Infantry, Cavalry, General, Offensive, and Defensive showed the expected rows. With Archers and Offensive both selected, the Cavalry charge appeared. With General and Defensive both selected, archer defense orders appeared."
    },
    {
      "claim": "All stances groups orders under Offensive, Defensive, and Other.",
      "verdict": "broken",
      "evidence": "All units with mixed history correctly showed all three headings. Selecting General while leaving All stances active showed the neutral rows without an Other heading."
    },
    {
      "claim": "Stance chips and order rows show sword or shield icons, and order rows show the directed unit sprites or the soldiers icon.",
      "verdict": "works",
      "evidence": "The rendered chips and rows showed the sword for offensive orders and shield for defensive orders. The joint order showed two unit sprites, and the army-wide row showed the soldiers icon. The Defensive group heading separately used the sword."
    },
    {
      "claim": "Existing Past Orders actions still work.",
      "verdict": "works",
      "evidence": "A matching order showed a disabled Added button. Add to orders appended a saved order to the editor. Forget removed the selected history row while leaving the editor text intact."
    },
    {
      "claim": "The schema, prompt, and normalization changes preserve compatibility with older compiled database rows, and the CLI logs orders.",
      "verdict": "not checked",
      "evidence": "The live compile responses exposed orders. No known old compiled database row was exercised, and the schema, prompt, normalization implementation, and CLI output were not inspected."
    },
    {
      "claim": "The reported static diagnostics, preview, and command-line verification status.",
      "verdict": "not checked",
      "evidence": "Verification used the running game through Chrome DevTools. I did not run pnpm check, pnpm compile:try, or pnpm dev, or inspect the earlier VS Code diagnostics and preview. I closed the isolated game tab when finished."
    }
  ],
  "bugs": [
    {
      "title": "Combined filters show orders for the wrong unit",
      "steps": "Compile a cavalry charge and an archer defense in Arena. Open Past Orders and select Archers, then Offensive.",
      "expected": "The list shows no matching orders.",
      "actual": "Both chips stay selected and the Cavalry charge appears."
    },
    {
      "title": "Defensive group heading uses a sword",
      "steps": "Open Past Orders with at least one defensive order and select All stances.",
      "expected": "The Defensive heading uses the shield shown on the Defensive chip and defensive rows.",
      "actual": "The Defensive heading uses the same sword SVG as the Offensive heading."
    },
    {
      "title": "Unit chips are clipped on a narrow touch viewport",
      "steps": "At a 390 px touch viewport, open Past Orders with saved Shield Infantry, Cavalry, Archers, and General orders.",
      "expected": "Every unit chip is visible or reachable by touch.",
      "actual": "Archers is partly clipped and General is fully hidden. The chip row is 316 px wide, has 419 px of content, and uses hidden horizontal overflow."
    },
    {
      "title": "Legacy-only history hides the filters",
      "steps": "Open Past Orders with only legacy text-only entries, such as “Cavalry, charge the enemy spearmen.” and “Keep your distance.”",
      "expected": "The entries are available under All and General.",
      "actual": "Both entries render as army-wide rows, but neither All nor General is displayed."
    },
    {
      "title": "General results lose the Other heading",
      "steps": "With mixed tagged and untagged history, open Past Orders, select General, and leave All stances selected.",
      "expected": "The neutral orders appear under Other.",
      "actual": "The neutral orders appear without a group heading."
    },
    {
      "title": "Fixture tags a flank defense as offensive",
      "steps": "In a Friends duel, recruit Archers, enter “Archers, defend the left flank.”, and select Lock in.",
      "expected": "The saved order is tagged Archers and Defensive.",
      "actual": "The compile response and localStorage tagged it Archers and Offensive, and the row appeared under Offensive."
    },
    {
      "title": "Fixture saves a skipped weather instruction",
      "steps": "In Arena, add “Make it rain.” alongside a valid tactic, select Fight, then open Past Orders in the next round.",
      "expected": "The skipped weather instruction is absent from Past Orders.",
      "actual": "The compile response reported weather as skipped but included the line in its orders array, and Past Orders displayed it under Other."
    },
    {
      "title": "Opening Past Orders emits a React list-key error",
      "steps": "In a fresh page load, open Past Orders with saved entries and inspect the DevTools console.",
      "expected": "The menu renders without React list-key diagnostics.",
      "actual": "React repeatedly reported that each child in a list should have a unique key and identified TacticsField."
    }
  ],
  "verdict": "request changes"
}
```
