**Request changes.** In the running game, selecting a stance overrode the selected unit, several unit filters were unreachable on a phone-sized screen, and reusing a long order lost part of its text. I verified both Arena Fight and Friends-room Lock in with fixtures and closed the test page.

```json
{
  "claims": [
    {
      "claim": "Compiled plans expose normalized text, units and stance metadata, and the compiler version is 14.",
      "verdict": "works",
      "evidence": "The Arena compile response contained all three fields and a version 14 signature. A repeated cavalry order appeared once. “Everyone advance.” had empty units and offensive stance. “Face east.” had empty units and null stance."
    },
    {
      "claim": "The compiler prompt specifies reusable orders in the player's wording, directed allies only, and omission of skipped instructions.",
      "verdict": "works",
      "evidence": "Rule 16, the plan format and the worked example contain the new metadata instructions. In the fixture run, the compiler marked weather as skipped and “Change the weather.” was absent from history."
    },
    {
      "claim": "The fixture produces unit and stance tags for local testing.",
      "verdict": "works",
      "evidence": "“Cavalry flank the enemy archers.” produced Cavalry and Offensive. “Archers hold behind shields.” produced Archers and Defensive. “Spearmen and shields guard the center.” produced both allied unit tokens."
    },
    {
      "claim": "Saved tags identify only the directed units across phrasings.",
      "verdict": "broken",
      "evidence": "In fixture mode, “Cavalry charge the opposing archers.” also tagged Archers, and “Archers hold beside the spearmen.” also tagged Spearmen. The incorrect tags appeared in both the compile response and the menu."
    },
    {
      "claim": "Each distinct compiled order can be reused in the player's own wording.",
      "verdict": "broken",
      "evidence": "The fixture truncated a 369-character order, omitted the 21st line of an accepted draft, and saved “Archers hold. Cavalry charge.” as one offensive order."
    },
    {
      "claim": "The live LLM recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used fixtures. The fixture preserved the German text “Bogenschützen halten die Stellung.” but saved it as General with null stance. The live LLM was not exercised."
    },
    {
      "claim": "Arena Fight and Friends-room Lock in persist compiled orders after preparation.",
      "verdict": "works",
      "evidence": "I observed successful compile requests followed by Fight and Lock in respectively. The resulting tagged entries were in browser storage. Arena history survived a reload and was available in the Friends room."
    },
    {
      "claim": "Legacy text-only entries remain usable and acquire tags when recompiled.",
      "verdict": "works",
      "evidence": "I seeded two text-only entries in an isolated browser context. Both opened as All units. Recompiling one upgraded it to Archers and Defensive without duplicating it. The untouched entry appeared under both All and General once tagged history existed. With only legacy entries, the menu showed the rows without filter chips."
    },
    {
      "claim": "Existing database rows without compiled order metadata remain compatible.",
      "verdict": "not checked",
      "evidence": "CompiledPlan.orders is optional in the source. I did not exercise a pre-existing database row missing that field."
    },
    {
      "claim": "Players can filter history by unit and stance.",
      "verdict": "broken",
      "evidence": "Unit-only and stance-only selections returned the expected stored tags. With both Cavalry and Defensive pressed, the menu showed three defensive orders, none tagged Cavalry. At 390 pixels wide, four unit-filter buttons were completely clipped."
    },
    {
      "claim": "All stances groups orders under Offensive, Defensive and Other, with the corresponding stance icons.",
      "verdict": "broken",
      "evidence": "All three headings contained the expected rows. The Defensive heading rendered the same sword SVG as Offensive, while the Defensive chip and defensive rows rendered shields."
    },
    {
      "claim": "Order rows show affected unit sprites, soldiers for army-wide orders, and the applicable stance icon.",
      "verdict": "works",
      "evidence": "The joint guard order showed Shield Infantry and Spearmen tokens plus a shield. “Everyone advance.” showed soldiers plus a sword. Neutral rows had no stance icon. Add to orders, duplicate-add prevention and Forget also worked in the cases tested."
    },
    {
      "claim": "The compile CLI logs orders, and the project passes its checks.",
      "verdict": "not checked",
      "evidence": "I found the orders log statement in try-compile.ts. I did not run the CLI or pnpm check. The checkout lacked .env and the local check binaries. I did not independently verify the reported VS Code diagnostics."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance overrides the unit filter",
      "steps": "Save “Cavalry flank the enemy archers.” and “Archers hold behind shields.” Open Past orders, select Cavalry, then Defensive.",
      "expected": "No rows match the two selections.",
      "actual": "The defensive Archers order appears while Cavalry and Defensive both remain pressed."
    },
    {
      "title": "Phone layout clips unit filters",
      "steps": "Open Past orders with all six unit types and a General entry at a 390-pixel viewport width.",
      "expected": "Every unit chip is reachable by touch.",
      "actual": "The 741-pixel chip row is clipped inside 316 pixels with overflow hidden. Shock Infantry is cut off. Cavalry, Archers, Catapults and General are entirely outside the visible row."
    },
    {
      "title": "Reusing a long order drops its ending",
      "steps": "Lock in a single 369-character order in a Friends room. Unlock, clear the editor and use Add to orders on the saved row.",
      "expected": "The editor restores the full accepted order.",
      "actual": "It restored exactly 300 characters, ending mid-word at “until the enemy cro”. The final retreat instruction was lost."
    },
    {
      "title": "Defensive group heading uses the offensive sword",
      "steps": "Save offensive and defensive orders, open Past orders and select All stances.",
      "expected": "The Defensive heading uses the same shield as its chip and rows.",
      "actual": "Both group headings use the sword."
    },
    {
      "title": "Fixture tags targets and positioning references as directed units",
      "steps": "Compile “Cavalry charge the opposing archers.” and “Archers hold beside the spearmen.” Inspect the saved rows.",
      "expected": "Only Cavalry is tagged on the first order and only Archers on the second.",
      "actual": "The first row also has an Archers token, and the second also has a Spearmen token. Both become matches for those unrelated unit filters."
    },
    {
      "title": "Fixture merges separate orders on the same line",
      "steps": "With Archers and Cavalry recruited, lock in “Archers hold. Cavalry charge.” on one line.",
      "expected": "The archer hold and cavalry charge can be filtered and reused separately.",
      "actual": "One row contains both sentences and both unit tokens. Its only stance is Offensive."
    },
    {
      "title": "Fixture silently drops history after the 20th order",
      "steps": "Enter 21 short, distinct lines within the editor limit and lock in. I used “Hold for 1s.” through “Hold for 21s.”",
      "expected": "Each accepted line is available for reuse, or the editor identifies the limit.",
      "actual": "Lock in succeeded with all 21 lines in the editor. History stopped at “Hold for 20s.”"
    },
    {
      "title": "Rendering unit chips emits a React key error",
      "steps": "Open Past orders with tagged history and inspect the development console.",
      "expected": "The unit-chip list renders without a React key diagnostic.",
      "actual": "Chrome reported “Each child in a list should have a unique \"key\" prop.” The stack pointed to the button created by presentUnits.map in plan.tsx."
    }
  ],
  "verdict": "request changes"
}
```
