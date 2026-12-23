```json
{
  "claims": [
    {
      "claim": "Compiled plans expose normalized text, units and stance, and the compiler version is 14.",
      "verdict": "works",
      "evidence": "The browser’s compile response contained all three fields and a version 14 signature. A repeated cavalry order appeared once in history. “Everyone wait.” had no unit tags and a defensive stance."
    },
    {
      "claim": "The compiler prompt specifies the order metadata in its rule, format and example.",
      "verdict": "works",
      "evidence": "The commit includes the orders array in the format and example. Rule 16 specifies original wording, separate reusable orders, directed allies, stance and omission of skipped instructions."
    },
    {
      "claim": "The fixture produces unit and stance tags and omits skipped instructions.",
      "verdict": "works",
      "evidence": "“Archers and spearmen advance.” received both unit tags and an offensive stance. “Face north.” received a null stance. The compiler marked weather as skipped and left the weather instruction out of both its orders array and history."
    },
    {
      "claim": "Unit tags identify only directed allies, excluding enemy targets and allies referenced for positioning.",
      "verdict": "broken",
      "evidence": "The fixture correctly handled “enemy spearmen” and “behind shield infantry,” but tagged the archers in “Cavalry charge the opposing archers.” and the spearmen in “Catapults hold beside the spearmen.”"
    },
    {
      "claim": "Each compiled order is saved separately in the player’s own wording.",
      "verdict": "broken",
      "evidence": "The fixture merged two orders on one line, cut a 349-character order off mid-word and omitted the 21st order from a 331-character submission the editor accepted."
    },
    {
      "claim": "The LLM recognizes orders across languages and phrasings.",
      "verdict": "not checked",
      "evidence": "The running game used the fixture. It preserved “Kavallerie, greift an!” as text but gave it no cavalry or offensive tag. No live LLM was exercised."
    },
    {
      "claim": "Arena Fight and Friends Lock in save compiled metadata after preparation.",
      "verdict": "works",
      "evidence": "Arena Fight compiled the orders, started a battle and retained tagged history in the next round. Friends Lock in compiled a different plan and saved its tags. Unlocking showed those orders in the menu."
    },
    {
      "claim": "Legacy text-only history remains usable and upgrades when recompiled.",
      "verdict": "works",
      "evidence": "I seeded two text-only entries in an isolated browser context. Both appeared as All units. Recompiling one upgraded it to Archers and Defensive without duplicating it. The untouched entry appeared under both All and General once tagged history existed. With only legacy entries, the menu showed the rows without filter chips."
    },
    {
      "claim": "Existing database rows without compiled orders remain compatible.",
      "verdict": "not checked",
      "evidence": "The CompiledPlan type makes orders optional and the saving code has a fallback. I did not exercise a pre-PR database row."
    },
    {
      "claim": "The menu offers All, the unit types present with sprite tokens, and General.",
      "verdict": "broken",
      "evidence": "The desktop menu generated the expected chips, and selecting a unit alone filtered correctly. At a 390-pixel viewport, the 741-pixel chip row was clipped to 316 pixels, hiding several unit filters and General."
    },
    {
      "claim": "Players can filter past orders by unit and stance together.",
      "verdict": "broken",
      "evidence": "Cavalry alone showed one cavalry order. With Cavalry and Defensive both visibly selected, the menu showed three defensive orders, none directing cavalry."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive and Other with the corresponding stance icons.",
      "verdict": "broken",
      "evidence": "The orders appeared in the correct three groups. Both the Offensive and Defensive headings displayed a sword. The Defensive chip and individual defensive rows displayed a shield."
    },
    {
      "claim": "Order rows show the affected unit sprites or soldiers icon, plus the applicable stance icon.",
      "verdict": "works",
      "evidence": "The multi-unit row showed both sprites. “Everyone wait.” showed soldiers and a shield. Offensive rows showed swords, and neutral rows had no stance icon. Add to orders appended a row and disabled repeat addition. Forget persisted across reload."
    },
    {
      "claim": "The compile CLI logs orders, and the workspace passes diagnostics.",
      "verdict": "not checked",
      "evidence": "The CLI source contains the orders log. I did not run pnpm compile:try, pnpm check or VS Code diagnostics. I closed the game tab after the browser checks."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance drops the active unit filter",
      "steps": "Save an offensive cavalry order and defensive orders for other units. Open Past orders, select Cavalry, then Defensive.",
      "expected": "With no defensive cavalry order, the menu shows its empty state.",
      "actual": "Both chips stay selected, but defensive orders for other units appear."
    },
    {
      "title": "Mobile players cannot reach the trailing unit filters",
      "steps": "Open Past orders at 390 pixels wide with history covering all six unit types and General.",
      "expected": "Every chip can be reached by touch.",
      "actual": "The row clips midway through Shock Infantry. Cavalry, Archers, Catapults and General are hidden, with no horizontal scrolling control."
    },
    {
      "title": "The Defensive group heading uses the offensive sword",
      "steps": "Open Past orders with offensive and defensive history and select All stances.",
      "expected": "The Defensive heading uses the same shield as its rows and filter chip.",
      "actual": "The Defensive heading uses the same sword as the Offensive heading."
    },
    {
      "title": "The fixture tags targets and positioning references as directed units",
      "steps": "Lock in “Cavalry charge the opposing archers.” and “Catapults hold beside the spearmen.” on separate lines.",
      "expected": "Only Cavalry is tagged on the first order and only Catapults on the second.",
      "actual": "The compile response and saved history also tag Archers on the first and Spearmen on the second."
    },
    {
      "title": "The fixture merges distinct orders on the same line",
      "steps": "Lock in “Shock infantry brace. Archers advance.” and reopen Past orders.",
      "expected": "A reusable defensive shock-infantry order and a separate offensive archer order.",
      "actual": "One offensive row contains both sentences and both unit sprites."
    },
    {
      "title": "Accepted tactics can silently lose text or entire orders in history",
      "steps": "Lock in a single 349-character order. Separately, lock in 21 distinct short orders on separate lines within the editor’s 400-character limit.",
      "expected": "Reusable history preserves the accepted orders, or the game identifies what it could not save.",
      "actual": "The long order ended at character 300, midway through “ammunition.” The 21-line submission returned 20 orders and omitted the final “Everyone face west.” without a corresponding skipped note."
    },
    {
      "title": "Opening tagged history emits a React list-key error",
      "steps": "Open Past orders with unit-tagged history and inspect the Chrome console.",
      "expected": "The unit chips render without a React error.",
      "actual": "React reported that each child needs a unique key. The stack pointed to the unit-filter buttons in TacticsField. I observed it in both Arena and Friends."
    }
  ],
  "verdict": "request changes"
}
```
