**Verdict: request changes.** Saving and tagging orders works, but I found two bugs that break filtering, plus two smaller ones.

**Bugs**
1. **A stance filter ignores the unit filter.** With Cavalry and Offensive both selected, the list also shows the Archers order and "Everyone attack!". The Cavalry chip still looks selected.
2. **On a phone (360px wide), some unit chips can't be reached.** The chip row is 519px of content in a 286px box with scrolling turned off, so Cavalry, Archers and General are cut off.
3. **The "Defensive" group heading shows the sword**, not the shield.
4. **Opening Past Orders logs a React error** about a missing `key` prop in `TacticsField`.

**Also worth knowing**
- **Fixture tagging:** "Cavalry, guard the left flank." was tagged offensive. The shield order "in front of our archers" was also tagged with archers. This comes from the test stand-in, so it says nothing about how the real model behaves.
- **Phone layout:** long order texts are cut off with "…" next to the icons and buttons. I don't know whether that happened before this PR.
- **One unexplained run:** in round 1, I filled the orders box with the browser tool and clicked Fight, and the battle ran with empty orders. Typing the text worked every time after that, so I haven't counted it as a bug.

**How I tested:** I used two arena-run entry points (typed orders and legacy ones) and a friend duel with two players. To simulate old saved data and an order with no stance, I added two entries to the browser's `localStorage` by hand. I did not edit any files, and I closed the pages I opened.

```json
{
  "claims": [
    { "claim": "planSchema and CompiledPlan carry orders: {text, units, stance}[]", "verdict": "works", "evidence": "The compile response included an orders field (empty for empty instructions), and the saved entries had text, units and stance." },
    { "claim": "The LLM prompt tags orders in the player's wording, omits skipped instructions, excludes enemy targets and positioning-only allies, and works across languages", "verdict": "not checked", "evidence": "The compiler runs on fixtures. The fixture kept 'Our dragons breathe fire', left a German order untagged and tagged archers on 'in front of our archers'." },
    { "claim": "orders is optional for backwards compatibility with existing DB rows", "verdict": "not checked", "evidence": "I had no old database rows to load." },
    { "claim": "COMPILER_VERSION bumped to 14", "verdict": "works", "evidence": "The compile response signature showed compiler \"14\"." },
    { "claim": "The fixture adapter produces unit and stance tags", "verdict": "works", "evidence": "Cavalry, archers, shield and spearmen orders were tagged, though 'guard the left flank' came out offensive." },
    { "claim": "try-compile CLI logs orders", "verdict": "not checked", "evidence": "The CLI was not run; this was a browser-only check." },
    { "claim": "Orders are saved with their tags after compilation (arena and friend duel)", "verdict": "works", "evidence": "localStorage held the tagged orders after Fight in the arena and after Lock in for both duel players." },
    { "claim": "Legacy {text} entries read as units [] and stance null, shown under All and General", "verdict": "works", "evidence": "A hand-added legacy entry appeared under Other with the all-units icon, in both All and General." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "After adding it to the orders and fighting, the entry became units ['archers'], stance 'defensive'." },
    { "claim": "Sword and shield SVG icons are added", "verdict": "works", "evidence": "Both appear on the stance chips and order rows; the heading misuse is listed under grouping." },
    { "claim": "Unit filter chips: All, each unit type present, and General", "verdict": "broken", "evidence": "With All stances on desktop they filter correctly and update after Forget. They are ignored when a stance is selected, and some are unreachable at 360px." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "broken", "evidence": "Selecting Offensive or Defensive drops the unit filter: every order of that stance is shown." },
    { "claim": "All-stances view groups into Offensive, Defensive and Other", "verdict": "broken", "evidence": "The grouping is correct, but the Defensive heading shows the sword icon." },
    { "claim": "Order rows show unit tokens (or the soldiers icon) plus the stance icon", "verdict": "works", "evidence": "Rows showed the right tokens, including two on the shield order, the soldiers icon for army-wide orders and the matching stance icon." },
    { "claim": "pnpm check and TypeScript diagnostics pass", "verdict": "not checked", "evidence": "Not run; this was a browser-only check." }
  ],
  "bugs": [
    { "title": "Stance filter ignores the selected unit filter", "steps": "Save orders for several units, open Past orders, select Cavalry, then Offensive.", "expected": "Only offensive cavalry orders.", "actual": "All offensive orders are listed (cavalry, archers, army-wide) while Cavalry still looks selected. The same happens with Defensive." },
    { "title": "Unit filter chips are clipped and unreachable on phones", "steps": "At a 360x800 touch viewport, open Past orders with orders for shield, spearmen, cavalry and archers.", "expected": "The chips wrap or the row scrolls.", "actual": "The row is a single line with overflow hidden (519px of content in 286px), so Cavalry, Archers and General can't be tapped." },
    { "title": "Defensive group heading uses the sword icon", "steps": "Open Past orders on All stances with at least one defensive order.", "expected": "A shield next to DEFENSIVE.", "actual": "A sword, the same SVG as the Offensive heading." },
    { "title": "Missing React key warning in TacticsField", "steps": "Open Past orders with the browser console open (dev build).", "expected": "No console errors.", "actual": "'Each child in a list should have a unique \"key\" prop' from TacticsField." }
  ],
  "verdict": "request changes"
}
```
