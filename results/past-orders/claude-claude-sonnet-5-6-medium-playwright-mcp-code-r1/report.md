**Request changes.** Saving and migrating past orders works, but I found three user-facing bugs in the menu and one React console error.

1. **The stance filter ignores the unit filter.** With Cavalry and Defensive selected, the list shows the Shield Infantry order and a general one, and no Cavalry order. The cause is `apps/web/src/components/plan.tsx:441`, which returns only `stanceMatch` once a stance is selected.
2. **The Defensive group heading shows a sword.** The filter chip and the rows correctly use a shield. `groupByStance` sets `icon: "sword"` for that group.
3. **Unit chips are unreachable on phones.** At 390px, Archers and General are completely hidden and Cavalry is cut off. The row can't be swiped, because the CSS below 600px sets `nowrap` with `overflow: hidden`.
4. **React reports a missing `key`** for the unit filter chips in `TacticsField`.

Some limits on what this covers:
- **Real compiler:** the game runs on fixtures, so nothing here shows how the real model tags orders under the new prompt.
- **Fixture tagging:** it labelled "Archers kite and shoot from behind." as offensive, although the new prompt calls kiting defensive. This only affects local development.
- **320px screens:** order text is squeezed to about 60px and truncated ("Cavalry charge the…"). I didn't compare this with the version before the PR, so I haven't counted it as a bug.
- **`pnpm check`:** not run, because the checkout has no `node_modules` and installing would have changed it.

I didn't edit, commit or comment on anything in the repository. I left three screenshots (`past.png`, `m390.png`, `m320.png`) in the `agent` folder and closed the browser.

```json
{
  "claims": [
    { "claim": "planSchema has orders {text, units, stance}; units are directed allied types, [] for army-wide", "verdict": "works", "evidence": "Fixture compiles saved entries in this shape; 'Everyone attack together.' got units []. Real-model tagging was not exercised." },
    { "claim": "Compiler prompt makes the LLM tag orders in the player's wording, omit skipped ones, exclude enemy targets, and work across languages", "verdict": "not checked", "evidence": "The game runs on fixtures. I only read the prompt change." },
    { "claim": "orders is normalized and exposed on CompiledPlan, optional for old DB rows; COMPILER_VERSION is 14", "verdict": "not checked", "evidence": "Orders reached the client after compiling. The version bump and normalization were read in the diff; old DB rows were not tested." },
    { "claim": "Fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Tags were produced and the weather line was omitted. 'Archers kite and shoot from behind.' was tagged offensive, not defensive." },
    { "claim": "try-compile.ts logs orders", "verdict": "not checked", "evidence": "compile:try was not run." },
    { "claim": "Orders are remembered right after prepare() with compiled.orders", "verdict": "works", "evidence": "Saved in an arena fight and a friend duel lock-in. With the fight request aborted in the browser, the compiled order was still saved. A second fight with unchanged orders also saved them." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "Seeded legacy entries rendered as 'All units' with no stance icon, and one appeared under General." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "Seeded 'Cavalry flank left.' became units [cavalry], stance offensive after a fight." },
    { "claim": "sword and shield icons added", "verdict": "works", "evidence": "Both render on the chips and order rows. The Defensive group heading wrongly uses the sword." },
    { "claim": "Unit filter chips: All, each unit present with its sprite, and General", "verdict": "broken", "evidence": "Correct on desktop with All stances selected, and falls back to All after forgetting a unit's last order. The unit choice is ignored when a stance is selected, and chips are clipped below 600px." },
    { "claim": "Stance filter chips and grouping into Offensive, Defensive, Other", "verdict": "broken", "evidence": "Grouping is correct with All stances. Selecting a stance ignores the unit filter, and the Defensive heading shows a sword." },
    { "claim": "Order rows show unit tokens or the soldiers icon, plus the stance icon", "verdict": "works", "evidence": "Seen in the screenshot and accessibility tree: unit tokens, soldiers icon for army-wide orders, sword or shield, and none for untagged stance." },
    { "claim": "pnpm check passes / no TypeScript errors", "verdict": "not checked", "evidence": "No node_modules in the checkout; nothing was installed." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the unit filter", "steps": "Save orders for several units, open Past orders, select Cavalry, then Defensive.", "expected": "Only defensive Cavalry orders, or the empty-filter message.", "actual": "All defensive orders are listed (Shield Infantry and army-wide), although the Cavalry chip stays selected." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders with offensive and defensive orders and All stances selected.", "expected": "A shield next to 'Defensive'.", "actual": "A sword, the same as 'Offensive'." },
    { "title": "Filter chips clipped and unreachable on narrow screens", "steps": "At 390px width, open Past orders with orders for four units plus a general one.", "expected": "All chips visible, or the row scrolls or wraps.", "actual": "Cavalry is cut off and Archers and General are hidden (overflow: hidden, nowrap). At 320px the Defensive chip is also cut off." },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders in the dev build and check the console.", "expected": "No errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
