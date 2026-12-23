I tested the PR in the running game (Chrome, page 1, the existing tab, which I navigated but did not open). Two runs were played, one with a 5-round lose-out. The Past Orders feature mostly works, but the unit-plus-stance filter returns the wrong order, and round 1 orders appear to be dropped. I also injected one legacy `{ text }` entry into localStorage to test migration. That is test data left in this browser profile.

**What I saw**
- Past Orders button, unit chips (All / Shield Infantry / Spearmen / Cavalry / General), stance chips, and Offensive / Defensive / Other grouping all render. Sword and shield icons, sprite tokens, and the soldiers icon for army-wide orders all show.
- Shield Infantry + Defensive shows the Spearmen-only defensive order and hides the shield order. Shield + Offensive, Spearmen + Defensive, and Shield + All stances are correct.
- In round 1 of a fresh run, the battle report said "Without orders the troops just charged." In the first run, Past Orders was empty after round 1 but had entries after rounds 2–5. In the second run, round 1 again reported no orders, but the identical text was already stored, so that run cannot show whether a new save happened.
- React logged "Each child in a list should have a unique key prop" from `TacticsField` each time Past Orders expanded.
- The fixture tagged "Spearmen, hold the line defensively against cavalry. Archers, retreat to the back." with `units: ["spearmen"]` only, dropping the archers. This is fixture output, not the LLM path.

**Not checked:** the LLM compile path (prompt rules, skipped instructions, enemy/positioning exclusions, multilingual phrasing), `COMPILER_VERSION` "14", the `try-compile` logging, the DB-row backwards compatibility of `orders?`, and `pnpm check`. The real compiler was not run, so the fixture's tagging is the only evidence for the tagging claims.
