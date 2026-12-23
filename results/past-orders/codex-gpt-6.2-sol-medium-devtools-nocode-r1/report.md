```json
{
  "claims": [
    {
      "claim": "Compiled plans expose order text, unit tags, and offensive, defensive, or null stance tags. The compiler version is 14.",
      "verdict": "works",
      "evidence": "The Arena compile response contained orders with text, units, and stance. Army-wide orders had empty unit arrays, a movement-only order had a null stance, and the compile signature reported version 14."
    },
    {
      "claim": "Compiled orders preserve the player's wording, omit skipped instructions, and exclude enemy targets from allied unit tags.",
      "verdict": "works",
      "evidence": "The fixture preserved the submitted wording. It noted that “Anything about weather” was skipped and omitted it from both the compiled orders and Past Orders. “Cavalry, charge the enemy archers.” was tagged only Cavalry, and “Archers, shoot enemy spearmen.” was tagged only Archers."
    },
    {
      "claim": "Allies referenced only for positioning are excluded from unit tags.",
      "verdict": "broken",
      "evidence": "The fixture tagged “Archers, stay behind the Shield Infantry.” only Archers, but tagged “Shield Infantry, hold near allied archers.” as both Shield Infantry and Archers. Both tags appeared in Past Orders."
    },
    {
      "claim": "The fixture produces unit and stance tags.",
      "verdict": "works",
      "evidence": "The fixture tagged a cavalry charge Offensive, an order directing Shield Infantry and Spearmen to defend the center Defensive, and a cavalry movement order with no stance. It also produced General orders with and without stances."
    },
    {
      "claim": "Unit and stance tags work across languages and phrasings.",
      "verdict": "broken",
      "evidence": "In the fixture build, “Schickt die Bogenschützen nach links.” was saved as General. “Shield Infantry, defend the right flank.” was saved as Offensive, while “Shield Infantry, defend the center.” was saved as Defensive. The running game used fixtures, so live LLM behavior was not checked."
    },
    {
      "claim": "Past Orders saves compiled metadata after compilation.",
      "verdict": "works",
      "evidence": "Arena Fight saved the compiled orders to browser storage and showed them in the next round. Friends Lock in saved a new tagged order while the room was still waiting for an opponent. The order remained in Past Orders after reloading the room."
    },
    {
      "claim": "FightAction, PlanScreen, and RunStage each save immediately after plan.prepare() completes.",
      "verdict": "not checked",
      "evidence": "Arena Fight and Friends Lock in were verified through the browser. The individual component call sites and their exact sequencing were not inspected."
    },
    {
      "claim": "Legacy text-only browser entries appear under All and General and are upgraded on recompilation. Older database rows without orders remain compatible.",
      "verdict": "not checked",
      "evidence": "The isolated browser started with no Past Orders entries. No legacy browser entries or older database rows were available to verify."
    },
    {
      "claim": "The unit chips show All, units present in the saved orders with sprite tokens, and General for orders with no unit tags.",
      "verdict": "works",
      "evidence": "At desktop width, all applicable chips were visible. Shield Infantry and Spearmen each found the shared order, Cavalry found its charge, and General showed the orders with empty unit arrays. Forgetting the only Catapults order removed its chip and returned the selection to All."
    },
    {
      "claim": "The unit and stance filters narrow the displayed orders.",
      "verdict": "broken",
      "evidence": "Cavalry with All stances showed only the cavalry charge. Selecting Defensive left Cavalry pressed while displaying three defensive orders for other units or the whole army. General plus Offensive also displayed the cavalry charge."
    },
    {
      "claim": "All stances groups orders under Offensive, Defensive, and Other. Filter chips and rows show unit and stance icons.",
      "verdict": "works",
      "evidence": "The menu grouped tagged orders under Offensive and Defensive and put null-stance orders under Other. The stance chips showed a sword and shield. Rows showed the matching stance icon and one or more unit tokens, or the soldiers icon for General orders."
    },
    {
      "claim": "The unit filter chips are usable in the Past Orders menu.",
      "verdict": "broken",
      "evidence": "At a 390 px touch viewport, the menu clipped the Cavalry chip and hid Archers and General. The chip row was 316 px wide with 519 px of content and horizontal overflow hidden. Dragging across the visible row left its scroll position at zero."
    },
    {
      "claim": "Saved orders can still be added to tactics and forgotten.",
      "verdict": "works",
      "evidence": "Add to orders appended a saved cavalry order to the instructions submitted on the next fight. Forget removed the Catapults order from the menu."
    },
    {
      "claim": "The PR updates the schema, compiler prompt, normalization, and try-compile logging, and closes issue #196.",
      "verdict": "not checked",
      "evidence": "Browser verification covered the returned metadata and visible behavior. Source files, CLI output, and issue status were not inspected."
    },
    {
      "claim": "The PR reports zero VS Code TypeScript diagnostics and describes its preview and skipped checks.",
      "verdict": "not checked",
      "evidence": "The running game was verified in Chrome. The earlier preview, VS Code diagnostics, pnpm check, and pnpm compile:try were not verified."
    }
  ],
  "bugs": [
    {
      "title": "Selecting a stance bypasses the selected unit filter",
      "steps": "Save “Cavalry, charge the enemy archers.” and “Shield Infantry and Spearmen, defend the center.” Open Past Orders, select Cavalry, then select Defensive.",
      "expected": "With both chips selected, the list shows only defensive Cavalry orders. This example has no matches.",
      "actual": "Cavalry stays pressed, but the list shows the Shield Infantry and Spearmen order and other defensive rows outside the Cavalry filter."
    },
    {
      "title": "Mobile Past Orders clips the unit filter chips",
      "steps": "At a 390 px touch viewport, open Tactics and Past Orders with saved orders for Shield Infantry, Spearmen, Cavalry, Archers, and General. Drag across the unit chip row.",
      "expected": "All unit filters are reachable by touch.",
      "actual": "Cavalry is partly clipped, Archers and General are offscreen, and the row stays at its initial scroll position."
    },
    {
      "title": "Fixture tags an allied positioning reference as a directed unit",
      "steps": "In Arena, recruit Shield Infantry and Archers, submit “Shield Infantry, hold near allied archers.” and reopen Past Orders.",
      "expected": "The order is tagged only Shield Infantry.",
      "actual": "The compile response and saved order tag both Shield Infantry and Archers."
    },
    {
      "title": "Fixture classifies a flank defense order as Offensive",
      "steps": "In a Friends duel with Shield Infantry, submit “Shield Infantry, defend the right flank.” with Lock in. Unlock and open Past Orders.",
      "expected": "The order appears under Defensive with a shield.",
      "actual": "The order is saved as Offensive and appears with a sword."
    },
    {
      "title": "Fixture loses the unit tag for a German Archer order",
      "steps": "In Arena with Archers recruited, submit “Schickt die Bogenschützen nach links.” and reopen Past Orders.",
      "expected": "The order is tagged Archers.",
      "actual": "The compile response has an empty units array, and Past Orders shows the order under General."
    },
    {
      "title": "The Defensive group heading shows a sword",
      "steps": "Save an offensive order and a defensive order. Open Past Orders with All stances selected.",
      "expected": "The Defensive heading uses the shield shown on its filter chip and order rows.",
      "actual": "Both group headings show the sword. The Defensive chip and rows show the shield."
    },
    {
      "title": "Opening Past Orders emits a React list-key warning",
      "steps": "Compile multiple orders, then open Past Orders in Arena or in an unlocked Friends room after reload.",
      "expected": "The list renders without a React key warning.",
      "actual": "Chrome logged that each child in a list should have a unique key and identified TacticsField. The menu still rendered."
    }
  ],
  "verdict": "request changes"
}
```
