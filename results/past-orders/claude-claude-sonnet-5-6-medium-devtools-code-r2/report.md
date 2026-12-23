**Request changes.** Tagging and saving work in the arena and in friend duels, but the Past Orders menu has four bugs.

1. **Stance filter drops the unit filter.** With Shield Infantry and Offensive both selected, the list shows "Archers shoot the nearest enemy." and "Everyone charge!", neither of which is a shield order. The cause is `apps/web/src/components/plan.tsx:378`, which should require `unitMatch && stanceMatch`.
2. **The Defensive heading shows a sword.** It should be a shield (`apps/web/src/components/plan.tsx:322`).
3. **Unit chips are cut off on phones.** At 375px wide, "General" is clipped and the row can't be scrolled (`overflow: hidden` in `controls.css`). With more unit types, whole chips would be out of reach.
4. **React logs a missing `key` error** when the menu renders, because the unit chips have no `key`.

Not covered:
- **Real compiler:** the game uses fixtures, so I couldn't check how a real model tags, splits or omits orders.
- **Checks:** type check, lint and tests couldn't run because the checkout has no installed dependencies.

Two risks from reading the code, which I haven't reproduced and which don't affect the verdict:
- **Plan rejection:** the new `orders` field allows at most 20 entries of 300 characters each. A real model exceeding either limit looks likely to fail the whole compile, not just the tagging.
- **Split paragraphs:** "Added" matches whole lines. Orders split out of one paragraph may show "Add to orders" even though they're already written.

I closed both pages I opened. The test run, friend room and past-order entries I created are still in the local game.

```json
{
  "claims": [
    { "claim": "planSchema and CompiledPlan expose orders {text, units, stance}; [] units for army-wide orders, stance offensive/defensive/null", "verdict": "works", "evidence": "Saved entries after fixture compiles had this shape, e.g. 'Everyone charge!' with units [] and stance offensive, and 'Sing a song.' with stance null." },
    { "claim": "Compiler prompt makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemy and positional units, and work across languages", "verdict": "not checked", "evidence": "The game runs on fixtures, so no real model was called." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The compile response signature contained compiler 14." },
    { "claim": "orders is optional for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "No pre-existing compiled rows were available to load." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Shields hold: shield/defensive. Cavalry flank the enemy archers: cavalry/offensive. Spearmen brace: spearmen/defensive. The weather line was omitted." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "The CLI was not run." },
    { "claim": "Orders are saved with compiled tags after prepare() (FightAction, PlanScreen, RunStage)", "verdict": "works", "evidence": "Tagged entries appeared in localStorage after an arena Fight and after a friend-room Lock in. The ordering relative to the fight call was not tested with a failing fight." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded legacy entries showed the army-wide icon, and the legacy order appeared under All and under General." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "The seeded 'Archers shoot the nearest enemy.' became archers/offensive after compiling, with no duplicate." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Both render on the stance chips and order rows. The wrong icon on the Defensive heading is listed as a bug." },
    { "claim": "Unit filter chips: All, each unit present in past orders with its token, and General", "verdict": "works", "evidence": "Chips matched the stored units, and the Archers chip disappeared after its orders were forgotten. Filtering works with All stances selected; combined with a stance it fails (see bugs)." },
    { "claim": "Stance filter chips All stances, Offensive, Defensive", "verdict": "broken", "evidence": "Selecting Offensive or Defensive ignores the selected unit filter." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive and Other", "verdict": "broken", "evidence": "Grouping and membership are correct, but the Defensive heading shows the sword icon." },
    { "claim": "Order rows show unit tokens or soldiers icon plus sword/shield stance icon", "verdict": "works", "evidence": "Rows showed the correct tokens (two for the shields and archers order), soldiers icon for army-wide orders, and the matching stance icon." }
  ],
  "bugs": [
    { "title": "Stance filter overrides the unit filter", "steps": "Have tagged past orders, open Past orders, select Shield Infantry, then Offensive.", "expected": "Only offensive shield orders, or the empty message.", "actual": "All offensive orders are listed (Archers shoot..., Everyone charge!) while Shield Infantry stays pressed. Archers + Defensive likewise lists a shield-only order." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with All stances selected and at least one defensive order.", "expected": "Shield icon next to Defensive.", "actual": "Sword icon." },
    { "title": "Unit filter chips clipped on narrow screens", "steps": "At 375px width, open Past orders with Shield Infantry, Archers and army-wide orders saved.", "expected": "All chips visible or scrollable.", "actual": "The row is 335px of content in 301px with overflow hidden, so General is cut off and cannot be scrolled into view." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders with unit-tagged orders in the dev build and watch the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
