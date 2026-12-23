I'm requesting changes. Saving tagged orders, the unit and stance chips, the row icons and the old-entry handling all work in the arena. But I found four bugs, and the first breaks the main filtering feature.

**Bugs found**
1. **Using both filters together ignores the unit filter.** With Archers and Defensive both pressed, the list showed "Spearmen hold the line", "Everyone retreat when hurt" and "Archers stay back". Only the last one is an archers order. The cause is in `apps/web/src/components/plan.tsx`: the filter returns `activeStance === "all" ? unitMatch : stanceMatch` when it should require both to match.
2. **The Defensive group heading uses the sword icon.** `groupByStance` sets `icon: "sword"` for the Defensive group. The rendered heading has the sword icon, though the Defensive chip and the rows correctly use the shield.
3. **On narrow screens the last unit chip can't be reached.** At 390px wide the General chip sits at x=345–428, but the chip row ends at x=353. The CSS for screens under 600px sets `flex-wrap: nowrap; overflow: hidden`, so the chip is clipped and the row can't scroll to it.
4. **React warning about missing `key`.** The console logs "Each child in a list should have a unique "key" prop … passed a child from TacticsField". The unit chips built with `presentUnits.map` have no `key`.

**How I tested:** I played arena rounds with six orders: spearmen hold, cavalry charge, archers shoot, everyone retreat, archers stay back, spearmen march. After Fight, each order was saved with the expected units and stance. I then tried every chip, Add to orders, Forget, old-format `{text}` entries, a narrow screen, and recompiling the old entries. Screenshots are in `/private/tmp/claude-501/s/754729419095/scratchpad/past1.png` (desktop), `/private/tmp/claude-501/s/754729419095/scratchpad/past2.png` (old entries) and `/private/tmp/claude-501/s/754729419095/scratchpad/past3.png` (narrow screen).

**Not checked:**
- `pnpm check`.
- The real-LLM prompt changes (only the fixture compiler runs here).
- The `COMPILER_VERSION` bump and `try-compile` logging (code read only).
- Saving from the PlanScreen (friend battle) path, which needs a second player.

```json
{
  "claims": [
    { "claim": "Compiled orders are tagged with units (allied unit types, [] for army-wide) and stance (offensive/defensive/null)", "verdict": "works", "evidence": "After Fight, localStorage held e.g. {\"Spearmen hold the line\",[spearmen],defensive}, {\"Cavalry charge the enemy archers\",[cavalry],offensive} (enemy archers not tagged), {\"Everyone retreat when hurt\",[],defensive}, {\"Spearmen march north\",[spearmen],null}" },
    { "claim": "Fixture adapter produces unit and stance tags with LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Tags above came from the running fixture compiler" },
    { "claim": "Compiler prompt (rule 16, plan format, example) makes the LLM tag orders correctly across languages/phrasings", "verdict": "not checked", "evidence": "Only the fixture compiler runs here; prompt text read in the diff only" },
    { "claim": "COMPILER_VERSION bumped to 14; orders optional on CompiledPlan for old DB rows; try-compile logs orders", "verdict": "not checked", "evidence": "Seen in the diff only; not exercised" },
    { "claim": "rememberOrders runs right after plan.prepare() and saves compiled.orders (FightAction/RunStage)", "verdict": "works", "evidence": "Pressing Fight in the arena wrote tagged entries to localStorage before the battle played" },
    { "claim": "PlanScreen saves compiled orders", "verdict": "not checked", "evidence": "Friend/plan-editor flow not exercised (needs a second player)" },
    { "claim": "Legacy {text} entries read as units [], stance null, shown under All and General", "verdict": "works", "evidence": "Injected {text:'Legacy catapults bombard the walls'} and {text:'Archers stay back'}; after reload both appeared under 'Other' with the soldiers (all units) icon; General chip present" },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "Fought with those two lines; storage became Archers stay back → [archers], defensive and Legacy catapults… → [catapult], offensive, moved to the top" },
    { "claim": "Sword and shield SVG icons added", "verdict": "works", "evidence": "Offensive chip/rows show sword, Defensive chip/rows show shield (but see the Defensive group heading bug)" },
    { "claim": "Unit filter chips: All, each unit present (with sprite token), General", "verdict": "works", "evidence": "Chips All, Spearmen, Cavalry, Archers, General with tokens; Archers alone showed only the 2 archers orders, General only 'Everyone retreat when hurt'. Clipped on narrow screens (bug)" },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "broken", "evidence": "Offensive alone worked, but with a unit chip also pressed the unit filter is ignored: Archers + Defensive listed spearmen and army-wide orders" },
    { "claim": "With all stances shown, orders are grouped into Offensive, Defensive, Other", "verdict": "broken", "evidence": "Groups render and empty ones disappear (Other vanished after forgetting its only order), but the Defensive heading has the sword icon instead of the shield" },
    { "claim": "Order rows show unit token(s) or soldiers icon plus stance icon", "verdict": "works", "evidence": "Rows show unit token or soldiers icon plus sword/shield; no stance icon for null-stance rows. Add to orders → 'Added' and the text was inserted; × forget removed the entry from storage" },
    { "claim": "pnpm check / TypeScript passes", "verdict": "not checked", "evidence": "Not run" }
  ],
  "bugs": [
    { "title": "Stance filter ignores the selected unit filter", "steps": "Tactics > Past orders with tagged orders; press 'Archers', then 'Defensive'", "expected": "Only archers defensive orders ('Archers stay back')", "actual": "Every defensive order shown: 'Spearmen hold the line', 'Everyone retreat when hurt', 'Archers stay back', with both chips shown as pressed. plan.tsx returns stanceMatch alone instead of unitMatch && stanceMatch" },
    { "title": "Defensive group heading uses sword icon", "steps": "Open Past orders with both offensive and defensive orders, All stances selected", "expected": "Defensive heading shows the shield icon", "actual": "Defensive heading shows the sword (groupByStance sets icon: 'sword' for defensive)" },
    { "title": "Unit chips clipped and unreachable on narrow screens", "steps": "Resize to 390x844, open Past orders with spearmen/cavalry/archers/general orders", "expected": "All chips reachable (wrap or scroll)", "actual": "General chip at x=345–428 while the chip row ends at x=353; overflow:hidden + nowrap clips it and it cannot be scrolled to" },
    { "title": "Missing React key on unit filter chips", "steps": "Open Past orders and check the console", "expected": "No React warnings", "actual": "Console error: 'Each child in a list should have a unique \"key\" prop … passed a child from TacticsField' (presentUnits.map buttons have no key)" }
  ],
  "verdict": "request changes"
}
```
