The filter bug is real: with a stance chip active, the unit filter is ignored. I also found a wrong icon on the Defensive group heading and a React key warning. Everything else I could reach in the running game works. I did not change any files, commit, or comment anywhere, and I closed the browser.

**What I did:** I started an arena run, recruited three squads, and typed six orders, including one with "Weather" that should be dropped. I clicked Fight, which compiled through the fixture adapter. I then checked the stored `two-generals-past-orders` value and the Past orders panel. I also seeded a legacy `{text}` entry in localStorage to test migration. Screenshots are in `/private/tmp/claude-501/s/593022468097/scratchpad/past-orders-all.png` and `/private/tmp/claude-501/s/593022468097/scratchpad/past-orders-defensive.png`.

**Stored data after Fight:** Each order carried the expected tags, and the "Weather" line was dropped. "Everyone... attack!" was tagged as army-wide and offensive. "Cavalry hold position…" was tagged cavalry and defensive. "Archers shoot at the enemy" was tagged archers and offensive. "Keep formation" was tagged general with no stance.

**Not checked:** `pnpm check` was not run, and the real LLM compiler and prompt were not exercised because only the fixture adapter ran. The PlanScreen compile path was not reached, so only the arena RunStage and the fight button path were exercised. I did not check mobile layout, accessibility beyond the snapshot, or the battle page's own tactics view.

```json
{
  "claims": [
    { "claim": "planSchema extended with orders: { text, units, stance }[] and the compile result carries orders", "verdict": "works", "evidence": "After Fight, localStorage held entries with text, units and stance for each order, matching the fixture's output. The real compiler output was not checked." },
    { "claim": "Compiler prompt tags each order in the player's wording, omits skipped instructions, excludes enemy/positioning-only units (rule 16)", "verdict": "not checked", "evidence": "Only the fixture adapter ran. Fixture did drop the 'Weather' line, but that is the fixture's own filter, not the prompt rule." },
    { "claim": "Fixture heuristic produces unit and stance tags under LLM_ADAPTER=fixture", "verdict": "works", "evidence": "Tags were produced for six orders as listed above; 'Weather' line omitted." },
    { "claim": "rememberOrders runs right after plan.prepare() and persists compiled.orders (FightAction, PlanScreen, RunStage)", "verdict": "works", "evidence": "Verified via the arena run's Fight button, which persisted tagged orders. The PlanScreen path was not reached, so not checked." },
    { "claim": "Legacy {text} entries read as units: [], stance: null, shown under All and General", "verdict": "works", "evidence": "Seeded 'Legacy hold the bridge' as {text} only; it appeared under 'All units' in the Other group with the All-stances filter. General chip not separately re-checked with it." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "Seeded {text:'Archers shoot at the enemy'} with no tags; after Fight the stored entry became units ['archers'], stance 'offensive'." },
    { "claim": "Unit filter chips: All, each unit type present in past orders with its sprite token, and General", "verdict": "works", "evidence": "Chips showed All, Shield Infantry, Cavalry, Archers, General with token sprites in the screenshot. Cavalry filter showed only the cavalry order; General filter showed only 'Everyone' and 'Keep formation'." },
    { "claim": "Stance chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips rendered with the sword and shield icons; Offensive and Defensive filters each showed only matching orders." },
    { "claim": "With all stances, orders grouped into Offensive, Defensive, Other", "verdict": "works", "evidence": "Headings Offensive, Defensive, Other rendered; Other only appears when untagged orders exist." },
    { "claim": "Each order row shows unit token(s) or soldiers icon for army-wide, plus sword/shield stance icon", "verdict": "works", "evidence": "Screenshot shows cavalry/shield/archers tokens, the soldiers icon for 'Everyone... attack!', and sword/shield icons per row." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Both rendered in chips, rows and group headings in the screenshots." },
    { "claim": "Unit and stance filters combine (implied by the filter design)", "verdict": "broken", "evidence": "With Cavalry unit chip plus Offensive stance chip active, the list showed 'Everyone... attack!' and 'Archers shoot at the enemy' (neither is cavalry). The unit filter is dropped whenever a stance filter is set." },
    { "claim": "Add to orders and Forget buttons on past orders", "verdict": "works", "evidence": "Add to orders appended the text to the tactics textbox; Forget removed the entry from localStorage." }
  ],
  "bugs": [
    {
      "title": "Unit filter is ignored when a stance filter is active",
      "steps": "Start a run, recruit squads, type orders including a cavalry order and an archers order, click Fight, return to Tactics, open Past orders. Click the Cavalry unit chip, then the Offensive stance chip.",
      "expected": "Only orders that are both cavalry and offensive are listed; with none, 'No past orders match this filter.' is shown.",
      "actual": "The list shows 'Everyone... attack!' and 'Archers shoot at the enemy'. The unit filter has no effect. Cause: TacticsField's `visible` filter returns stanceMatch alone when activeStance !== 'all' (apps/web/src/components/plan.tsx)."
    },
    {
      "title": "Defensive group heading uses the sword icon",
      "steps": "Open Past orders with at least one defensive order and no stance filter, so the Offensive/Defensive/Other groups show.",
      "expected": "The Defensive heading shows the shield icon, matching the Defensive stance chip and row icons.",
      "actual": "The Defensive heading shows the sword icon. In groupByStance the defensive group is set to icon: 'sword'."
    },
    {
      "title": "React missing-key warning on unit filter chips",
      "steps": "Open Past orders with two or more unit types present. Read the browser console.",
      "expected": "No React key warnings.",
      "actual": "Console error: 'Each child in a list should have a unique key prop', pointing at TacticsField. The mapped unit chip buttons have no key prop."
    }
  ],
  "verdict": "request changes"
}
```
