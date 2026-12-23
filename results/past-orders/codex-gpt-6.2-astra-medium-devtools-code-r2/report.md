**Request changes.** The unit and stance filters give incorrect results when combined, and several unit filters are unreachable by touch on a narrow screen. I reproduced both issues in the running game. Tagged orders otherwise survived compilation and reload in Arena and Friends. I closed the isolated browser page after testing.

```json
{
  "claims": [
    {
      "claim": "Compiled plans carry normalized text, unit types, and an offensive, defensive, or null stance.",
      "verdict": "works",
      "evidence": "The schema requires all three fields. In Arena, the fixture saved ‘Archers and cavalry advance.’ with both units and offensive stance, ‘Everyone wait.’ with an empty unit list and defensive stance, and ‘Archers observe.’ with archers and null stance. A repeated order appeared once."
    },
    {
      "claim": "The compiler prompt specifies tagging in the player's wording, omitting skipped instructions, and tagging only directed allies.",
      "verdict": "works",
      "evidence": "Rule 16, the output format, and the worked example include order metadata. In the fixture run, wording and punctuation were preserved, ‘Change the weather.’ was omitted, and ‘Cavalry charge enemy spearmen.’ tagged only cavalry."
    },
    {
      "claim": "The live LLM recognizes directed allies and separate orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used the fixture. Its heuristic missed the directed archers in ‘Stay behind the shields, archers.’, tagged the target in ‘Archers attack the cavalry.’, saved ‘Kavallerie, greift an!’ as General with null stance, and kept ‘Archers hold. Cavalry charge.’ as one row. These observations apply to the fixture."
    },
    {
      "claim": "The compiler version is 14, CompiledPlan.orders is optional, and the CLI logs orders.",
      "verdict": "works",
      "evidence": "I verified all three in the commit. The compile signature uses version 14, CompiledPlan declares orders as optional, and try-compile.ts prints compiled.orders with an empty-array fallback."
    },
    {
      "claim": "Existing database rows without compiled order metadata remain usable.",
      "verdict": "not checked",
      "evidence": "I verified the optional field and fallback in source. I did not exercise a pre-upgrade database row."
    },
    {
      "claim": "Arena and Friends save tagged orders after preparation.",
      "verdict": "works",
      "evidence": "Arena Fight produced a battle and saved tagged history for the next round. In Friends, Lock in saved ‘Archers guard the bridge.’ as defensive archers while the room was still waiting for an opponent. The entry survived unlocking and reloading. The shared fight action calls rememberOrders after prepare resolves and before onFight."
    },
    {
      "claim": "Legacy text-only orders remain usable and acquire tags when recompiled.",
      "verdict": "works",
      "evidence": "I seeded two text-only entries in isolated browser storage. Both displayed as All units. Recompiling one upgraded it in place to defensive archers. The untouched entry appeared under both All and General in the mixed history. Add to orders copied it into Tactics, and Forget removed it from history."
    },
    {
      "claim": "The menu offers All, the unit types present in history with their sprites, and General.",
      "verdict": "broken",
      "evidence": "With All stances selected, Cavalry showed its two matching orders, including the shared cavalry/archers order. General showed the entries with empty unit lists. The sprites loaded, but at 390 CSS pixels wide the filter row clipped the later unit chips and General."
    },
    {
      "claim": "Players can filter past orders by unit and stance together.",
      "verdict": "broken",
      "evidence": "Cavalry and Defensive were both visibly selected. The list showed ‘Archers hold behind shield infantry.’ and ‘Everyone wait.’ even though no defensive order in that history directed cavalry."
    },
    {
      "claim": "All stances groups orders under Offensive, Defensive, and Other with the corresponding stance icons.",
      "verdict": "broken",
      "evidence": "Orders appeared in the correct three groups. The Defensive heading used the same sword SVG as Offensive, while the Defensive chip and defensive rows used the shield."
    },
    {
      "claim": "Order rows show affected unit sprites or the soldiers icon, plus the applicable stance icon.",
      "verdict": "works",
      "evidence": "The shared cavalry/archers row showed both tokens and a sword. The defensive archers row showed one token and a shield. ‘Everyone wait.’ showed the soldiers icon and shield. Neutral rows had no stance icon."
    },
    {
      "claim": "Workspace checks and compiler CLI verification.",
      "verdict": "not checked",
      "evidence": "I did not run pnpm check or pnpm compile:try. The supplied checkout had no installed node_modules or .env. I did not verify the author's VS Code diagnostics or preview."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance drops the active unit filter",
      "steps": "Save ‘Cavalry charge enemy spearmen.’, ‘Archers hold behind shield infantry.’, and ‘Everyone wait.’ Open Past orders, select Cavalry, then Defensive.",
      "expected": "Show the empty result because none of these defensive orders directs cavalry.",
      "actual": "Both chips stay selected, but the archers and army-wide defensive orders appear."
    },
    {
      "title": "Mobile layout clips unit filters",
      "steps": "Save history covering all six unit types and an army-wide order. Open Past orders at a 390-pixel viewport.",
      "expected": "Every unit chip and General can be reached by touch.",
      "actual": "The 741-pixel chip row was clipped to 316 pixels with overflow hidden. Shock Infantry was cut off, and Cavalry, Archers, Catapults, and General were entirely outside the visible row."
    },
    {
      "title": "The Defensive group heading shows a sword",
      "steps": "Save offensive and defensive orders, then open Past orders with All stances selected.",
      "expected": "The Defensive heading uses the same shield as its chip and rows.",
      "actual": "Both Offensive and Defensive headings render the sword."
    },
    {
      "title": "Opening grouped history emits a React list-key error",
      "steps": "Open Past orders with mixed tagged history and inspect the Chrome console. Reload and reopen the menu.",
      "expected": "The menu renders without a React key diagnostic.",
      "actual": "Chrome repeatedly reported ‘Each child in a list should have a unique \"key\" prop’ and identified TacticsField. I observed it in both Arena and Friends."
    }
  ],
  "verdict": "request changes"
}
```
