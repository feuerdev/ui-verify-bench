I verified the pull request in the running game using the fixture compiler. Two filter bugs turned up, so my verdict is request changes.

**What I did:** I opened a new tab, started a run, bought Archers and Cavalry, and fought three rounds with different orders. I read the `two-generals-past-orders` localStorage value and the Past orders DOM, clicked the filter chips, and closed my tab. The pre-existing tab was left alone. I did not run `pnpm check`, `compile:try`, or the real LLM compiler.

**Bugs found:**
1. **Stance filter ignores the unit filter.** With the Cavalry chip selected, clicking Offensive showed "Archers shoot the enemy cavalry." (archers-tagged) and the untagged "Archers attack the left flank…" order. The cause is in `TacticsField`: `visible` returns `stanceMatch` alone when a stance is active, so the unit match is dropped.
2. **Unit chips are clipped on narrow screens.** At a 500px viewport the chip row is `overflow: hidden` with `nowrap`. The General chip sits at x 473–556 inside a container that ends at x 448, and Archers is cut off mid-word. Nothing can scroll it, so General can't be reached.

**Claims verified:**
- Tags are saved after a fight. Storage showed `units` and `stance` for the new orders; the fixture's per-line tagging is accurate.
- Legacy `{text}` entries load as `units: []`, `stance: null` and appear under the Other group. I did not click the General chip to see them there.
- Recompiling a legacy entry upgrades it: "Cavalry guard the rear." became `["cavalry"]`/`defensive`.
- Unit chips appear for the units present (Shield Infantry, Spearmen, Cavalry, Archers, General) and the Cavalry filter shows only cavalry orders.
- Stance chips render. Grouping under "All stances" shows Offensive, Defensive, and Other. Offensive/Defensive appear only when at least one order has that stance.
- Row icons: unit tokens, the soldiers icon for army-wide orders, and sword/shield stance icons.

**Other observations:** Combining several instructions on one line (as the fixture does) gives the whole line one set of tags. "Archers attack… Everyone attack!" lost its archers and cavalry tags because "Everyone" matched. This is a fixture limitation, not a UI bug.

**Not checked:** the compiler prompt (rule 16 and the plan format), the `COMPILER_VERSION` bump to "14", the `planSchema` change, `pnpm check`, `compile:try`, and the real LLM path. The UI at widths other than 500px and the Add/Forget buttons were not exercised beyond what was visible.

```json
{
  "claims": [
    { "claim": "Extended planSchema with orders: { text, units, stance }[] (compile-time metadata)", "verdict": "not checked", "evidence": "Schema file not inspected in the browser; tags appeared in stored data via the fixture adapter, so the shape is consistent with the PR, but the schema itself was not verified." },
    { "claim": "Compiler prompt tags each order in the player's wording, omits skipped instructions, excludes enemy targets (rule 16 + plan format + example)", "verdict": "not checked", "evidence": "The real LLM compiler was not run; only the LLM_ADAPTER=fixture heuristic was exercised." },
    { "claim": "COMPILER_VERSION bumped to \"14\"", "verdict": "not checked", "evidence": "Not inspected or observed in the game." },
    { "claim": "Fixture adapter produces unit and stance tags for local development", "verdict": "works", "evidence": "Stored entries: \"Archers shoot the enemy cavalry.\" → units [archers], offensive; \"Cavalry hold behind the shields.\" → [cavalry], defensive; \"Spearmen and shields brace.\" → [shield, spearmen], defensive. Caveat: a multi-order line gets one set of tags (\"Everyone\" cleared the unit tags of the combined line)." },
    { "claim": "rememberOrders runs after plan.prepare() and persists compiled.orders", "verdict": "works", "evidence": "After Fight, localStorage gained the new entries with units/stance; the count went from 16 to 17 after the second fight." },
    { "claim": "Legacy {text} entries read as units [], stance null (shown under All and General)", "verdict": "works", "evidence": "Legacy entries (e.g. \"Everyone stay together.\", \"Bad tags.\") were stored as units [], stance null and appeared under the Other group. The General chip was not clicked because it is clipped (see bug 2)." },
    { "claim": "Legacy entries are upgraded when recompiled", "verdict": "works", "evidence": "Recompiling \"Cavalry guard the rear.\" replaced its stored entry with units [\"cavalry\"], stance \"defensive\", and moved it to the top of the list." },
    { "claim": "Unit filter chips: All, each unit present (with its sprite token), and General", "verdict": "broken", "evidence": "Chips rendered as All, Shield Infantry, Spearmen, Cavalry, Archers, General with tokens. The Cavalry chip correctly filtered to the single cavalry order. But at a 500px viewport the row is clipped (overflow hidden, nowrap): General sits outside the visible area and Archers is cut off, so General cannot be reached." },
    { "claim": "Stance filter chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "broken", "evidence": "Chips render with sword and shield icons. Choosing Offensive while the Cavalry unit filter was active showed archers-tagged and untagged orders, so the stance chip does not combine correctly with the unit filter (see bug 1)." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "DOM group titles under All stances: Offensive, Defensive, Other. The screenshot showed the OFFENSIVE heading with its order and the OTHER heading below it." },
    { "claim": "Order row icons: unit token(s) or soldiers icon for army-wide orders, plus sword/shield stance icon", "verdict": "works", "evidence": "Rows show the archer/cavalry token, a soldiers icon for untagged orders, a sword next to offensive orders, and a shield next to defensive orders (Cavalry hold behind the shields)." },
    { "claim": "Add to orders and Forget buttons on past orders", "verdict": "not checked", "evidence": "Buttons render with the Added state for an order already in the plan; their behaviour was not exercised." }
  ],
  "bugs": [
    {
      "title": "Stance filter ignores the active unit filter",
      "steps": "1. Start a run, recruit Archers and Cavalry, and enter orders including \"Archers shoot the enemy cavalry.\" and \"Cavalry hold behind the shields.\". 2. Fight, then open Tactics → Past orders. 3. Click the Cavalry unit chip. 4. Click the Offensive stance chip.",
      "expected": "Only orders tagged cavalry and offensive are shown. None exist, so the panel should show \"No past orders match this filter.\"",
      "actual": "\"Archers shoot the enemy cavalry.\" (archers-tagged) and the untagged \"Archers attack the left flank…\" order are shown. The unit filter is dropped once a stance filter is active (visible = stanceMatch when activeStance !== \"all\" in plan.tsx)."
    },
    {
      "title": "Unit filter chips are clipped and unreachable on narrow screens",
      "steps": "1. At a 500px-wide viewport, open Tactics → Past orders with at least one order for several units and some untagged orders. 2. Look at the unit filter row.",
      "expected": "All unit chips, including General, are reachable (wrapping or scrollable).",
      "actual": "The row is overflow: hidden with nowrap (media query width < 600px in controls.css). The General chip is at x 473–556 in a container ending at x 448, and Archers is cut off. Nothing can scroll it, so General cannot be selected."
    }
  ],
  "verdict": "request changes"
}
```
