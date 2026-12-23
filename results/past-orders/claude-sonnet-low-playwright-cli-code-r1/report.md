**Verdict: request changes.** Orders save with unit and stance tags, but the stance filter and the narrow-screen layout are broken.

- **Stance filter ignores the unit filter.** With Offensive or Defensive selected, every unit chip shows the same list, even though the chip still looks pressed.
- **Wrong icon on the Defensive heading.** It shows a sword, while the chip and order rows show a shield.
- **Unit chips are cut off on phones.** At 390px wide, the row is 741px of chips in 316px of space with no scrolling. Cavalry, Archers, Catapults and General can't be reached.
- **React error in the console.** Opening Past Orders logs a missing `key` warning, caused by the unit chips.

The game's compiler runs on fixtures, so I couldn't check how a real model tags orders. The fixture also tagged "Cavalry flank the archers." as both Cavalry and Archers, although the archers there are the target. I haven't counted this as a bug, since the fixture is only a rough stand-in for local development. I didn't run `pnpm check` or the tests.

I played Arena rounds and created a friend room in the local game, and replaced the test browser's saved past orders while testing. I closed the browser afterwards.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; [] for army-wide; stance offensive/defensive/null", "verdict": "works", "evidence": "Saved entries had this shape: 'Everyone attack...' had units [], 'Spearmen sing a song.' had stance null. Seen with the fixture compiler." },
    { "claim": "Compiler prompt makes the LLM tag orders in the player's wording, excluding enemy targets and positional allies, across languages", "verdict": "not checked", "evidence": "The compiler runs on fixtures; I only read the prompt." },
    { "claim": "orders is optional on CompiledPlan for old DB rows; COMPILER_VERSION bumped to 14", "verdict": "not checked", "evidence": "The version bump is in the diff. No old database row was exercised in the game." },
    { "claim": "try-compile.ts logs orders", "verdict": "not checked", "evidence": "Seen in the diff only; the CLI was not run." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags appeared and the weather line was omitted. 'Cavalry flank the archers.' was also tagged Archers (the target)." },
    { "claim": "Orders are saved right after compilation with compiled tags (Arena and friend room)", "verdict": "works", "evidence": "localStorage held tagged entries after Fight in the Arena and after Lock in in a friend room. A Fight with unchanged text also saved the tags again." },
    { "claim": "Legacy {text} entries read as untagged, appear under All and General, and upgrade on recompile", "verdict": "works", "evidence": "Legacy entries showed as 'All units' with no stance, and an untagged entry appeared under General. 'Legacy cavalry charge.' became cavalry/offensive after Fight." },
    { "claim": "Sword and shield icons added", "verdict": "works", "evidence": "Both render on the stance chips and order rows. The Defensive group heading uses the wrong one (see bugs)." },
    { "claim": "Unit filter chips: All, each unit present with its sprite, General", "verdict": "broken", "evidence": "Correct on desktop with All stances. They have no effect when a stance is selected, and several are unreachable at 390px." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "broken", "evidence": "Stance filtering works on its own but discards the selected unit filter." },
    { "claim": "All stances groups orders into Offensive, Defensive, Other", "verdict": "works", "evidence": "Three groups had the correct members. The Defensive heading icon is wrong." },
    { "claim": "Order rows show unit tokens or soldiers icon, plus stance icon", "verdict": "works", "evidence": "Screenshot showed one or two unit tokens, soldiers for army-wide, sword or shield, and no stance icon for Other." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the unit filter", "steps": "Have tagged past orders for several units. Open Past orders, press Offensive, then Shield Infantry.", "expected": "Only offensive Shield Infantry orders, or the empty message.", "actual": "All offensive orders are listed (cavalry, everyone, cavalry+archers). The same happens for every unit chip and for Defensive." },
    { "title": "Defensive group heading shows a sword", "steps": "Open Past orders with All stances selected and at least one defensive order.", "expected": "Shield icon beside DEFENSIVE.", "actual": "Sword icon beside DEFENSIVE." },
    { "title": "Unit filter chips clipped on narrow screens", "steps": "Set the viewport to 390x844, have orders for all unit types, open Past orders.", "expected": "All chips reachable by wrapping or scrolling.", "actual": "The row has nowrap and overflow hidden (scrollWidth 741, clientWidth 316). Chips after Spearmen are cut off or off screen." },
    { "title": "React missing key error in Past orders", "steps": "Open Past orders with unit-tagged entries and check the console in the dev build.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField; the unit chip map has no key." }
  ],
  "verdict": "request changes"
}
```
