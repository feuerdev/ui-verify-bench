The Past Orders feature works in the running game: unit and stance chips filter correctly, stance grouping and the Defensive chip appear, and orders persist after Fight. I found two defects in the output. The React key warning reproduces on every open of Past orders. The fixture's stance and unit tags contradict the text in some orders. I did not check the General chip, the Other group, legacy migration, or the LLM compiler path.

Notes on the run:
- I used the existing page 1 (it started on about:blank) and opened no new pages, so there was nothing to close. It is currently on `/run?step=tactics`.
- Compile-time tagging was checked only on `LLM_ADAPTER=fixture` output, which is what this environment serves.
- In one fight the Tactics text did not reach the server before Fight (the server showed `instructions: ""` and the battle used baseline orders). It did not recur in later fights, so I have not confirmed the cause.

Checked, not as bugs: the compile response carries `orders` with `text`, `units` and `stance`, and `signature` shows `compiler: "14"`. Past orders are saved to `localStorage` under `two-generals-past-orders` after each Fight. The Past orders button appears only when there are saved orders. Unit chips show only the unit types present (All, Shield Infantry, Spearmen, Cavalry, Archers). The Offensive and Defensive stance chips appear only when such orders exist, and the list groups into OFFENSIVE and DEFENSIVE headings. A screenshot shows the unit tokens and the shield icon on each row, and the sword icon on the Offensive chip.

```json
{
  "claims": [
    { "claim": "Compiled plan includes orders: { text, units, stance }[] with directed allied unit types and stance, and the compiled plan exposes orders", "verdict": "works", "evidence": "POST /api/arena/compile response contained \"orders\":[{\"text\":\"Cavalry, charge the enemy archers. Spearmen, hold the line.\",\"units\":[\"cavalry\"],\"stance\":\"offensive\"}] and signature \"compiler\":\"14\". Round 1 compile (before any orders) returned \"orders\":[] with baselineOnly true." },
    { "claim": "Compiler prompt tags each compiled order in the player's wording, omits skipped instructions, and excludes enemy targets (LLM path)", "verdict": "not checked", "evidence": "Only the fixture adapter was exercised. A skipped instruction (\"Anything about weather\") appeared in notes and was absent from orders, but no LLM compile was run." },
    { "claim": "Fixture adapter produces unit and stance tags for local testing", "verdict": "works", "evidence": "Fixture compile produced tags for every fight that reached the server with instructions. Accuracy is poor; see bugs." },
    { "claim": "rememberOrders saves compiled orders to localStorage after compilation", "verdict": "works", "evidence": "After Fight, two-generals-past-orders contained the tagged entries, e.g. [{\"text\":\"Cavalry, charge the enemy archers. Spearmen, hold the line.\",\"units\":[\"cavalry\"],\"stance\":\"offensive\"}]. Entries accumulate newest first." },
    { "claim": "Legacy { text } entries are read as units [] / stance null and shown under All and General", "verdict": "not checked", "evidence": "Did not seed legacy-format localStorage entries." },
    { "claim": "Unit filter chips: All, each unit type present in past orders, with sprite token", "verdict": "works", "evidence": "Chips rendered as All, Shield Infantry, Spearmen, Cavalry, Archers with token icons. Clicking Cavalry showed only the Cavalry order; Shield Infantry showed only the shield/archers order; Archers showed the same. Clicking All restored the full list." },
    { "claim": "General chip for army-wide or untagged orders", "verdict": "not checked", "evidence": "No order was tagged with units [] during the session (\"Everyone, ...\" phrasing was tagged with specific units), so no General chip appeared." },
    { "claim": "Stance chips: All stances, Offensive (sword), Defensive (shield)", "verdict": "works", "evidence": "Chips All stances / Offensive / Defensive appeared; Defensive appeared only once a defensive-tagged order existed. Clicking Defensive showed only the Spearmen/Archers defensive order with the Defensive chip pressed." },
    { "claim": "When viewing all stances, orders are grouped into Offensive, Defensive, and Other", "verdict": "works", "evidence": "With All stances selected, headings OFFENSIVE (3 orders) and DEFENSIVE (1 order) appeared. The Other group was not seen because no untagged order was produced." },
    { "claim": "Order rows show unit token(s) (or soldiers icon for army-wide) and the sword/shield stance icon", "verdict": "works", "evidence": "Screenshot of the Tactics panel shows the Spearmen and Archers tokens plus the shield icon on the defensive row. Offensive rows show the sword icon. Soldiers icon for army-wide orders not checked." },
    { "claim": "sword and shield SVG icons added", "verdict": "works", "evidence": "Sword icon on the Offensive chip and shield icon on the Defensive chip rendered in the page." }
  ],
  "bugs": [
    {
      "title": "React key warning in Past orders list (TacticsField)",
      "steps": "Fight at least one round so localStorage has past orders. Open /run?step=tactics and expand the Past orders button.",
      "expected": "No console errors when Past orders renders.",
      "actual": "Console logs: \"Each child in a list should have a unique \\\"key\\\" prop ... Check the render method of `div`. It was passed a child from TacticsField.\" Reproduced on each expansion."
    },
    {
      "title": "Fixture stance and unit tags contradict the order text",
      "steps": "On LLM_ADAPTER=fixture, enter in Tactics: \"Shield infantry, form a defensive shield wall in front of the archers. Archers, shoot from behind the shields. Everyone, retreat if we lose the center.\" Fight, then read two-generals-past-orders. Then enter \"Spearmen, defend the left flank and hold position defensively. Everyone, advance together.\" (appended to the same text) and Fight again.",
      "expected": "The shield-wall order tagged stance \"defensive\". The spearmen clause produces a separate order tagged units [\"spearmen\"] with stance \"defensive\".",
      "actual": "The shield-wall order is tagged stance \"offensive\". The spearmen clause is not a separate entry; the combined text gets units [\"shield\",\"archers\"] and stance \"offensive\", with no spearmen tag. \"Archers, stay back and hold a defensive position. Spearmen, guard the center.\" was tagged \"defensive\" and so was reachable, so the fixture keys on specific wording."
    },
    {
      "title": "Tactics text can be shown as Saved but not reach the server before Fight (not confirmed)",
      "steps": "Round 4 of a run: fill the Tactics textarea with \"Shield infantry, attack the nearest enemy. Archers, stay behind the shield infantry and shoot. Everyone, hold position.\" using the fill tool, wait 3 seconds (status shows Saved), then click Fight. Inspect GET /api/arena afterwards.",
      "expected": "Server instructions equal the typed text; a compile runs and orders are saved.",
      "actual": "Server state showed instructions \"\", no compile request was sent for that Fight, the battle used the baseline plan, and orders stayed []. Retyping with type_text and reloading kept the text, and the next Fight compiled and saved orders. Cause not confirmed; may be specific to the fill tool."
    }
  ],
  "verdict": "request changes"
}
```
