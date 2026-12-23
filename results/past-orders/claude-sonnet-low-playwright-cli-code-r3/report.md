I'd request changes. Saving and tagging orders works, but filtering and grouping have bugs that show up in the running game.

**Bugs, most important first:**
1. **The stance filter ignores the unit filter.** With Cavalry and Defensive both selected, I got the archer and spear/shield orders and no cavalry order.
2. **The Defensive group heading shows a sword instead of a shield.** The row icons and the filter chip are correct.
3. **On a phone-width screen (390px), unit chips are cut off.** Archers and General are out of view, and the row is set to hide overflow rather than wrap or scroll.
4. **Opening Past Orders logs a React "unique key" error**, because the unit filter chips have no `key`.

**Limits of this check:** the compiler ran on fixtures, so I could not test how a real model tags orders. That includes its own wording, splitting paragraphs and other languages. I also did not run `pnpm check` or `pnpm compile:try`.

The fixture tagged "Cavalry guard the flank." as offensive, because "flank" outweighs "guard". This only affects local development with fixtures, so I did not count it as a bug.

```json
{
  "claims": [
    {"claim": "Compiled orders carry text, units and stance, and are saved", "verdict": "works", "evidence": "With the fixture compiler, localStorage held tagged entries, e.g. 'Spearmen and shields brace.' with units shield and spearmen, defensive. The weather line was omitted."},
    {"claim": "Real LLM prompt tags orders in the player's wording, splits paragraphs, excludes enemy targets and positioning allies, works across languages", "verdict": "not checked", "evidence": "The game runs on fixtures. The fixture did leave the enemy archers out of 'Cavalry charge their archers.', which says nothing about the LLM."},
    {"claim": "orders is optional for existing DB rows, and COMPILER_VERSION is bumped to 14", "verdict": "not checked", "evidence": "The version bump is in the diff. No old database rows were exercised in the game."},
    {"claim": "Fixture heuristic produces unit and stance tags", "verdict": "works", "evidence": "Tags appeared in the arena and friend-room flows. 'Cavalry guard the flank.' was tagged offensive."},
    {"claim": "try-compile logs orders", "verdict": "not checked", "evidence": "CLI not run."},
    {"claim": "Orders are saved right after compilation in the arena run and the plan screen", "verdict": "works", "evidence": "Storage was updated after Fight in an arena run and after Lock in in a friend room."},
    {"claim": "Legacy text-only entries show under All and General and upgrade when recompiled", "verdict": "works", "evidence": "A seeded legacy entry appeared under All and General with the soldiers icon. A seeded legacy 'Cavalry charge their archers.' became cavalry, offensive after a fight."},
    {"claim": "Sword and shield icons", "verdict": "broken", "evidence": "Row icons and filter chips are right, but the Defensive group heading renders the sword."},
    {"claim": "Unit filter chips: All, each unit present, and General", "verdict": "works", "evidence": "With All stances, each chip listed the matching orders at desktop width. Narrow-screen clipping is reported as a bug."},
    {"claim": "Stance filter chips", "verdict": "broken", "evidence": "Choosing Offensive or Defensive discards the selected unit filter."},
    {"claim": "Viewing all stances groups orders into Offensive, Defensive and Other", "verdict": "works", "evidence": "All three groups appeared with the correct members. The heading icon fault is counted above."},
    {"claim": "Order rows show unit tokens or the soldiers icon, plus the stance icon", "verdict": "works", "evidence": "Seen in the screenshot, including two tokens on the spearmen and shields order."},
    {"claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run."}
  ],
  "bugs": [
    {"title": "Stance filter ignores the unit filter", "steps": "Open Past orders with tagged orders, select Cavalry, then Defensive.", "expected": "Only defensive cavalry orders, or the 'No past orders match' message.", "actual": "All defensive orders are listed (archers, spearmen and shields) while the Cavalry chip is selected."},
    {"title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with All stances and at least one defensive order.", "expected": "Shield icon beside DEFENSIVE.", "actual": "Sword icon, identical to the Offensive heading."},
    {"title": "Unit filter chips clipped on narrow screens", "steps": "Set the viewport to 390x844 and open Past orders with four unit types and a general order.", "expected": "All chips are reachable, by wrapping or scrolling.", "actual": "The row is 316px wide with 519px of content and overflow hidden. Archers and General are not visible."},
    {"title": "React missing key error in unit filter chips", "steps": "Open Past orders with a development build and read the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField."}
  ],
  "verdict": "request changes"
}
```
