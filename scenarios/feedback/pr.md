**feat: send feedback from the top bar, with the battle you're watching**

A feedback button (speech bubble) in the top bar, also during the tutorial. Messages go into a new `feedback` table with the player, the path and, on `/battles/<id>`, the battle. First item of the pre-launch sprint for the beta.

Read them with `SELECT * FROM feedback ORDER BY created_at DESC`.

## Verification

- `pnpm check`: lint and typecheck pass, server tests 81 passed (1 skipped, run with `--maxWorkers=1`), engine and web tests 119 passed

In the game (fixture compiler, desktop and 390px wide):
- Sent feedback from the tutorial: "Thanks, your general reads every message." shows, Send disables until you type again
- Bought Spearmen, fought round 1, sent feedback on `/battles/47fbf534-…`: the panel says the battle is sent along, same confirmation
- No console errors

Skipped:
- `pnpm test:postgres`: no Docker in this container. The migration is plain generated `CREATE TABLE` plus two foreign keys, and PGlite applied it in the server tests and the running game
- A review found two issues, both fixed: a slow send no longer wipes a newer draft (checked with a delayed request, the second draft stays), and the panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)
- Web tests 119 passed after the fix

