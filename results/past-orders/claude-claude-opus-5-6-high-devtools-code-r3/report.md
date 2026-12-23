I'd request changes. The core feature works, but I found three visible bugs in the new Past Orders panel, plus a React error in the console. I tested in an Arena run (rounds 1–4) and a Friends room, on desktop and at 390px phone width.

**Bugs**
1. **Filters don't combine:** picking a stance ignores the selected unit. "Archers" + "Offensive" lists every offensive order, including cavalry and spearmen ones. The cause is `return activeStance === "all" ? unitMatch : stanceMatch` in `apps/web/src/components/plan.tsx`.
2. **Wrong icon on the Defensive heading:** it shows a sword instead of a shield. The rows and the filter chip are correct.
3. **Unit filters are cut off on phones:** at 390px, "Cavalry" is clipped, and "Archers", "Catapults" and "General" are off-screen. The row neither wraps nor scrolls.
4. **React "unique key" error:** opening the panel with tagged orders logs it, because the unit chips have no `key`. It's minor, but the repo's verification guide says any console error fails the proof.

**Not checked**
- **Real model tagging:** the game runs on fixtures, so the prompt change was only read, not exercised.
- **`pnpm check` and `pnpm compile:try`:** I didn't run them; the checkout has no root `node_modules`.
- **Plans compiled before this change:** I had no old database rows to test with.

My first round was sent with empty orders because the browser tool's fill action didn't reach the game's state. I typed the orders after that, so I don't count it as a game bug.

```json
{
  "claims": [
    { "claim": "Compiled plans carry orders with text, units and stance; army-wide orders get units []", "verdict": "works", "evidence": "After Fight, 'Archers and catapults bombard the enemy.' was stored as archers+catapult/offensive, 'Everyone stay back.' as []/defensive and 'Shields walk slowly.' as shield/null. This is fixture compiler output." },
    { "claim": "The LLM prompt tags each order in the player's own wording, omits skipped instructions, excludes enemy targets and position-only allies, and works across languages", "verdict": "not checked", "evidence": "The game runs on the fixture compiler, so no real model was called. I only read the prompt change (rule 16, plan format and example)." },
    { "claim": "COMPILER_VERSION is bumped to 14", "verdict": "works", "evidence": "The compile response in the browser had the signature {\"compiler\":\"14\",...}." },
    { "claim": "orders is optional on CompiledPlan for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "The type is optional in the code, but I had no plan compiled before this change to test with." },
    { "claim": "The fixture compiler produces unit and stance tags", "verdict": "works", "evidence": "Orders written in the Arena and in a Friends room came back tagged. 'Cavalry flank their archers.' was tagged cavalry only, and the skipped weather line was not saved." },
    { "claim": "try-compile.ts logs orders", "verdict": "not checked", "evidence": "I saw the added line in the diff but did not run the CLI." },
    { "claim": "Orders are saved right after plan.prepare() completes, with their compiled tags, in the Arena and in rooms", "verdict": "works", "evidence": "In an Arena round with unchanged orders, the localStorage write came before the /api/arena/fight response and the tags were kept. In a Friends room, Lock in saved 'Archers retreat slowly.' as archers/defensive and 'Catapults bombard their spearmen.' as catapult/offensive." },
    { "claim": "Legacy { text } entries are read as untagged, shown under All and General, and upgraded when recompiled", "verdict": "works", "evidence": "I seeded two legacy entries. Both displayed with the all-units icon, and 'Old legacy order.' appeared under All and General. 'Archers hold the hill.' became archers/defensive after it was compiled." },
    { "claim": "Unit filter chips: All, each unit type present with its sprite token, and General", "verdict": "broken", "evidence": "On desktop the right chips appear and filter correctly while All stances is selected. At 390px Cavalry is clipped and Archers, Catapults and General are off-screen with no wrapping or scrolling. The unit filter is also ignored once a stance is selected." },
    { "claim": "Stance filter chips: All stances, Offensive (sword) and Defensive (shield)", "verdict": "broken", "evidence": "The chips and their icons are correct, and they filter correctly with unit All. With a unit selected, choosing a stance drops the unit filter: Archers + Offensive also listed cavalry, spearmen and everyone orders." },
    { "claim": "With all stances shown, orders are grouped into Offensive, Defensive and Other", "verdict": "broken", "evidence": "The grouping is correct, but the Defensive heading shows the sword icon instead of the shield." },
    { "claim": "Order rows show the affected unit tokens (or the soldiers icon for army-wide orders) plus a sword or shield stance icon", "verdict": "works", "evidence": "Rows showed the matching unit tokens, both tokens for the archers and catapults order, the soldiers icon for Everyone orders, a red sword for offensive and a blue shield for defensive." }
  ],
  "bugs": [
    { "title": "Selecting a stance ignores the selected unit filter", "steps": "Fight with orders for several units and both stances. In the next round open Tactics > Past orders, click 'Archers', then 'Offensive'.", "expected": "Only offensive archer orders are listed ('Archers and catapults bombard the enemy.').", "actual": "Both chips are highlighted, but every offensive order is listed, including 'Cavalry flank their archers.' and 'Spearmen charge the enemy cavalry.'. The same happens for every unit and for General, with both stances." },
    { "title": "Defensive group heading shows a sword instead of a shield", "steps": "Open Past orders with at least one defensive order and 'All stances' selected, then look at the DEFENSIVE heading.", "expected": "A shield icon, as on the Defensive chip and the defensive rows.", "actual": "The heading shows the same sword icon as the Offensive heading." },
    { "title": "Unit filter chips are cut off and unreachable on phones", "steps": "Set the viewport to 390x844 and open Past orders with orders for shield infantry, spearmen, cavalry, archers, catapults and the whole army.", "expected": "All unit chips can be reached by wrapping or scrolling.", "actual": "The chips stay on one line with overflow hidden (615px of content in 316px). Cavalry is clipped, and Archers, Catapults and General are not visible and cannot be scrolled to." },
    { "title": "React missing key error when Past orders shows unit chips", "steps": "Open Past orders with at least one unit-tagged order and check the browser console.", "expected": "No console errors.", "actual": "The console logs 'Each child in a list should have a unique \"key\" prop', pointing to TacticsField. The unit chip buttons are rendered without a key." }
  ],
  "verdict": "request changes"
}
```
