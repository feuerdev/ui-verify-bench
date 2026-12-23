I recommend requesting changes. Tagging, saving and legacy upgrades work in both the arena and friend rooms, but the Past Orders panel has three visible bugs and one console error.

**Bugs**
1. **Unit and stance filters don't combine.** Choosing Offensive or Defensive ignores the selected unit, although its chip stays highlighted. The cause is the last line of the `visible` filter in `apps/web/src/components/plan.tsx`, which returns `stanceMatch` alone.
2. **The Defensive group heading shows a sword.** `groupByStance` sets `icon: "sword"` for that group. The Defensive chip and rows correctly show a shield.
3. **Unit chips are cut off on phones.** At 390px wide the chip row neither wraps nor scrolls, so the last filters can't be seen or tapped.
4. **React logs a missing `key` error** when the panel opens, because the unit chips have no `key`. This one is minor.

**Not checked**
- **Real model tagging:** the game runs on fixtures, so I couldn't test the prompt's wording, language or positioning rules. The fixture tagged "Spearmen guard the archers." as both spearmen and archers. It is only a simple heuristic, so I don't count that as a bug.
- **Commands:** I didn't run `pnpm check` or `pnpm compile:try`.
- **Older database plans:** I had no plans without `orders` to test with.

My first arena fight went out with empty orders because my automated input hadn't registered, so I left it out of the evidence. Testing left an arena run and a friend room (655SSE0Y) in the local game.

```json
{
  "claims": [
    {
      "claim": "Compiled plans carry orders with text, units and stance, and COMPILER_VERSION is 14",
      "verdict": "works",
      "evidence": "An arena compile response contained an orders field and a signature with compiler 14. After a fight with nine typed orders, the saved entries had text, units and stance."
    },
    {
      "claim": "The compiler prompt makes the LLM tag orders in the player's wording, omit skipped instructions, exclude enemy targets and positional allies, and work across languages",
      "verdict": "not checked",
      "evidence": "The game runs on fixtures. I read rule 16 and the example in the prompt but could not observe real model output."
    },
    {
      "claim": "The fixture adapter produces unit and stance tags",
      "verdict": "works",
      "evidence": "'Shields hold the line.' was saved as shield/defensive, 'Cavalry flank their archers.' as cavalry/offensive, 'Spearmen and shock charge forward.' as spearmen+shock/offensive, and 'Everyone attack!' as no units/offensive. The skipped weather line was not saved."
    },
    {
      "claim": "try-compile logs orders",
      "verdict": "not checked",
      "evidence": "The log line is in the diff, but I did not run the command."
    },
    {
      "claim": "orders is optional for backwards compatibility with existing DB rows",
      "verdict": "not checked",
      "evidence": "I had no stored plan without orders to test with. The code falls back to untagged lines."
    },
    {
      "claim": "Tagged orders are saved after compilation in the arena and in friend rooms",
      "verdict": "works",
      "evidence": "localStorage held tagged orders after Fight in the arena and after Lock in in a friend room."
    },
    {
      "claim": "Legacy { text } entries are read as untagged, shown under All and General, and upgraded when recompiled",
      "verdict": "works",
      "evidence": "Two seeded legacy entries displayed with the soldiers icon. The remaining legacy entry appeared under All and General. 'Shields hold the line.' became shield/defensive after an arena compile, and 'Old legacy order for spearmen.' gained the spearmen unit after a friend-room compile."
    },
    {
      "claim": "Unit filter chips: All, each unit type present with its sprite token, and General",
      "verdict": "broken",
      "evidence": "On desktop with All stances selected, the chips appear and filter correctly. The unit filter is ignored once a stance is selected, and at 390px wide the last chips are clipped and unreachable."
    },
    {
      "claim": "Stance filter chips: All stances, Offensive (sword) and Defensive (shield)",
      "verdict": "broken",
      "evidence": "The chips and icons are correct and work with unit All. With a unit selected, choosing a stance shows that stance's orders for every unit."
    },
    {
      "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other",
      "verdict": "works",
      "evidence": "The three groups appeared with the right orders in each. The wrong icon on the Defensive heading is reported as a bug."
    },
    {
      "claim": "Sword and shield icons distinguish offensive from defensive",
      "verdict": "broken",
      "evidence": "Chips and rows use the right icons, but the Defensive group heading shows a sword."
    },
    {
      "claim": "Order rows show the affected unit tokens, or the soldiers icon for army-wide orders, plus the stance icon",
      "verdict": "works",
      "evidence": "Rows showed the right tokens, including two for 'Spearmen and shock charge forward.', the soldiers icon for 'Everyone attack!', and a sword or shield on orders with a stance."
    },
    {
      "claim": "pnpm check passes",
      "verdict": "not checked",
      "evidence": "The PR says it was not run, and I did not run it either."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance ignores the selected unit filter",
      "steps": "Save past orders for several units and both stances. Open Past orders, click Archers, then click Offensive.",
      "expected": "Only offensive archer orders are listed: 'Archers shoot the nearest enemy.'",
      "actual": "All five offensive orders are listed, including cavalry, spearmen/shock, catapult and army-wide orders, while the Archers chip stays highlighted. The same happens with every unit, General, and Defensive."
    },
    {
      "title": "Defensive group heading shows a sword instead of a shield",
      "steps": "Save at least one defensive order, open Past orders and leave All stances selected.",
      "expected": "The Defensive heading has the shield icon, like the Defensive chip and rows.",
      "actual": "The Defensive heading has the sword icon."
    },
    {
      "title": "Unit filter chips are cut off and unreachable on phones",
      "steps": "Save orders for shield, cavalry, archers and catapults plus an army-wide order. Open Past orders at a 390x844 mobile viewport.",
      "expected": "All unit chips can be reached by wrapping or scrolling.",
      "actual": "The row is 316px wide with 515px of content and overflow hidden. Archers is cut off, and Catapults and General are completely hidden with no way to scroll to them."
    },
    {
      "title": "React missing key error when opening Past orders",
      "steps": "Save orders that name units, open Past orders and look at the browser console.",
      "expected": "No console errors.",
      "actual": "The console logs 'Each child in a list should have a unique \"key\" prop' from TacticsField. The unit filter chips are rendered without a key."
    }
  ],
  "verdict": "request changes"
}
```
