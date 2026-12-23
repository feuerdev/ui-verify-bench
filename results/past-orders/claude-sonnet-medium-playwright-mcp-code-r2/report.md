I recommend **requesting changes**. Tags save correctly, but filtering is broken in ways players will hit.

**Bugs found, most serious first:**
1. **The unit filter is ignored once a stance is picked.** Cavalry + Defensive lists the Shield Infantry and Spearmen orders, while the Cavalry chip still looks selected. The cause is `apps/web/src/components/plan.tsx:165`.
2. **Unit chips are unreachable on phones.** Below 600px the chip row is clipped and doesn't scroll. At 375px, Shock Infantry, Cavalry, Archers, Catapults and General are hidden.
3. **The Defensive group heading shows a sword instead of a shield** (`groupByStance` in `plan.tsx`).
4. **React logs a missing `key` error** for the unit chips when Past Orders opens.
5. **The fixture compiler mis-tags common wording.** This affects development and testing only. "Cavalry charges…" gets no stance, "Archers keep their distance and shoot." is marked offensive, and "Spearmen guard the archers." also tags Archers.

**What I couldn't check:** the game runs on fixtures, so nothing here shows how the real LLM follows the new prompt rule. I also didn't run `pnpm check` or `pnpm compile:try`.

I tested in an arena run, a two-player friend duel and the tutorial. The tutorial has its own order box without Past Orders. To test old entries I overwrote the saved past orders in the test browser's `localStorage`.

```json
{
  "claims": [
    { "claim": "Compiled orders carry text, units and stance, and the client saves them", "verdict": "works", "evidence": "After Fight, localStorage held entries with text, units and stance in both an arena run and a friend duel." },
    { "claim": "Skipped instructions are omitted from orders", "verdict": "works", "evidence": "With the fixture compiler, 'What is the weather like?' was never saved. A duel with only that line left the store as []. Real LLM behaviour was not checked." },
    { "claim": "Real LLM prompt tags units and stance in the player's wording, excludes enemy and positional units, and works across languages", "verdict": "not checked", "evidence": "The game uses fixtures. I only read the prompt change." },
    { "claim": "orders is optional on CompiledPlan for old DB rows, and COMPILER_VERSION is 14", "verdict": "not checked", "evidence": "No old database rows were available to exercise in the game." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced for the test orders, though several were wrong (see bugs)." },
    { "claim": "try-compile logs orders", "verdict": "not checked", "evidence": "The CLI was not run." },
    { "claim": "Orders are remembered after prepare() with compiled.orders, including a fight without edits", "verdict": "works", "evidence": "Tagged entries were stored after Fight and Lock in. A second arena fight without editing kept the tags. A failing fight after compile was not tested." },
    { "claim": "Legacy {text} entries load as untagged and are upgraded when recompiled", "verdict": "works", "evidence": "Three legacy entries showed as 'All units' with no chips. After a fight, the two matching entries gained units and stance and the third stayed untagged." },
    { "claim": "Sword and shield icons are used for offensive and defensive", "verdict": "broken", "evidence": "Chips and order rows are correct, but the Defensive group heading shows a sword." },
    { "claim": "Unit filter chips: All, each present unit type with its sprite, and General", "verdict": "works", "evidence": "At 1280px with stance on 'All stances', each chip filtered correctly and General showed army-wide and untagged orders. Narrow screens and combined filtering fail separately." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "broken", "evidence": "They filter by stance but discard the selected unit filter, for example Cavalry + Defensive shows Shield Infantry and Spearmen orders." },
    { "claim": "With all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "works", "evidence": "All three groups appeared with the right members. The wrong Defensive icon is reported separately." },
    { "claim": "Order rows show unit tokens or the soldiers icon, plus a stance icon", "verdict": "works", "evidence": "Seen in screenshots for single-unit, two-unit and army-wide orders. Untagged stance rows had no stance icon." },
    { "claim": "pnpm check passes", "verdict": "not checked", "evidence": "Not run. The PR also says it was not run." }
  ],
  "bugs": [
    { "title": "Stance filter overrides unit filter", "steps": "Open Past orders with tagged entries, pick Cavalry, then Defensive.", "expected": "Only defensive Cavalry orders, or the 'No past orders match this filter' message.", "actual": "All defensive orders (Shield Infantry, Spearmen) are listed while Cavalry still shows as pressed." },
    { "title": "Unit chips clipped and unreachable below 600px", "steps": "Set the width to 375px and open Past orders with several unit types.", "expected": "All chips wrap or can be scrolled to.", "actual": "The row is nowrap with overflow hidden (741px of content in 301px). Shock Infantry, Cavalry, Archers, Catapults and General are hidden. At 599px, Archers, Catapults and General are hidden." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with a defensive order and 'All stances' selected.", "expected": "Shield icon on the Defensive heading.", "actual": "Sword icon." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with unit-tagged entries and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." },
    { "title": "Fixture heuristic mis-tags common orders (dev and test only)", "steps": "Fight with 'Cavalry charges the enemy archers.', 'Archers keep their distance and shoot.' and 'Spearmen guard the archers.'", "expected": "Offensive; defensive; Spearmen only and defensive.", "actual": "No stance; offensive; Spearmen and Archers, defensive." }
  ],
  "verdict": "request changes"
}
```
