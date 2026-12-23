**Request changes.** Saving and tagging orders works, but combining the two filters is broken, one heading has the wrong icon, and phone screens can't reach some unit chips.

**Bugs, most serious first**
1. **The unit filter is ignored when a stance is selected.** Spearmen + Offensive listed the cavalry, archer and army-wide orders. The cause is `apps/web/src/components/plan.tsx:418`, which returns one match or the other instead of requiring both.
2. **Unit chips are cut off on phones.** At 390px the row doesn't scroll, so General was unreachable. With all six unit types, only All, Shield Infantry and Spearmen fit. The order rows also spill slightly past the menu box. The cause is `nowrap` with `overflow: hidden` in `controls.css`, in the `width < 600px` block.
3. **The Defensive heading shows a sword.** The chip and rows correctly show a shield (`plan.tsx:362`).
4. **Minor: orders naming many units are unreadable.** Six unit icons leave 69px for the text, which cuts off at "Shield, spearmen, shock,…".
5. **Minor: React logs a missing `key` error** when the menu opens (the unit chips, `plan.tsx:517`).

**Not checked**
- **Real model:** the game runs on fixtures, so prompt rule 16 is untested, including wording, other languages, splitting paragraphs and leaving out position-only allies.
- **Other items:** I didn't run `try-compile` or `pnpm check`, or test compiled plans saved before this change.

**Worth a look**
- **Possible duplicates (from reading the code, not seen):** "Added" compares each saved order with whole lines in the text box. If the real model splits one line into several orders, they would show "Add to orders" and could be added twice.
- **Fixture tagging is rough:** "Shock charges the enemy" got no stance, and "Spearmen protect the archers" also tagged archers.

**How I tested:** I played arena rounds and used a two-player Friends room. For the legacy check I added old-style entries to `localStorage`. For the save-timing check I made the fight request fail inside the page. I closed the pages I opened and left the repository unchanged.

```json
{
  "claims": [
    { "claim": "Compiled plans carry orders[] of {text, units, stance}, with units [] for army-wide orders", "verdict": "works", "evidence": "After compiling, saved entries had the player's wording, unit arrays and offensive/defensive/null stances; 'Everyone attack!' had units []. Fixture compiler only." },
    { "claim": "Prompt rule 16 makes the real LLM tag orders in the player's wording, omit skipped instructions, exclude enemy targets and position-only allies, and work across languages", "verdict": "not checked", "evidence": "The game runs on fixtures, so no real model was called." },
    { "claim": "CompiledPlan.orders is optional for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "No compiled plan from before this change was available." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The /api/arena/compile response signature showed compiler \"14\"." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "All six unit types and both stances appeared. It is rough: 'Shock charges the enemy' got no stance and 'Spearmen protect the archers' also tagged archers." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "CLI not run." },
    { "claim": "Orders are saved right after compilation, with the compiled tags", "verdict": "works", "evidence": "With the fight request made to fail in the page, the new orders were already in localStorage and no battle had started. Saving also worked from the Friends room Lock in." },
    { "claim": "Skipped instructions are not saved", "verdict": "works", "evidence": "'Pray for good weather.' was not saved; the other lines were. Fixture compiler only." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Injected legacy entries appeared with the soldiers icon and no stance icon, under All (in Other) and counted as army-wide for General." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "The legacy 'Shock charges the enemy.' gained the Shock Infantry tag after recompiling." },
    { "claim": "Sword and shield icons added", "verdict": "works", "evidence": "Both rendered on the stance chips and order rows." },
    { "claim": "Unit filter chips: All, each unit type present with its sprite, and General", "verdict": "broken", "evidence": "Correct on desktop, with each chip filtering properly under All stances. At 390px the chip row is clipped and does not scroll, hiding General and, with more unit types, several units." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive, filtering past orders alongside the unit filter", "verdict": "broken", "evidence": "Stance alone works, but while a stance is selected the unit filter is ignored: Spearmen + Offensive listed cavalry, archer and army-wide orders." },
    { "claim": "Orders grouped into Offensive, Defensive and Other under All stances, with stance icons", "verdict": "broken", "evidence": "Grouping is correct, but the Defensive heading shows a sword instead of a shield." },
    { "claim": "Each order row shows unit tokens (or the soldiers icon) and the stance icon", "verdict": "works", "evidence": "Rows showed the correct tokens, soldiers icon and sword or shield. Six tokens squeeze the text badly." }
  ],
  "bugs": [
    { "title": "Unit filter ignored when a stance filter is active", "steps": "Save orders for several units and stances, open Past orders, press Spearmen, then Offensive.", "expected": "Only offensive Spearmen orders, or the empty-filter message.", "actual": "All offensive orders are listed (cavalry, archers, army-wide) while the Spearmen chip stays pressed." },
    { "title": "Unit filter chips clipped and unreachable on phones", "steps": "Emulate a 390x844 touch screen, save orders for three or more unit types plus a general one, open Past orders.", "expected": "All unit chips can be reached by wrapping or scrolling.", "actual": "The row is nowrap with overflow hidden. General is cut off; with six unit types only All, Shield Infantry and Spearmen are fully visible. Order rows also extend about 11px past the menu box." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders under All stances with at least one defensive order.", "expected": "Shield icon next to DEFENSIVE.", "actual": "Sword icon next to DEFENSIVE." },
    { "title": "Orders naming many units are truncated to unreadable (minor)", "steps": "Compile 'Shield, spearmen, shock, cavalry, archers and catapults attack together.' and open Past orders.", "expected": "Enough of the order text to recognise it.", "actual": "Six unit tokens plus the stance icon leave a 69px text column, showing 'Shield, spearmen, shock,…' with no tooltip." },
    { "title": "React missing key error from unit filter chips (minor)", "steps": "Open Past orders with tagged unit orders and watch the console in the dev build.", "expected": "No console errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
