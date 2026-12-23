**Request changes.** Sending works, but the panel is cut off on phones, and pages with no battle say one is being sent.

1. **The panel is cut off on phones.** On a battle page its left edge is at -34px at 390 wide and -64px at 360. The labels, the start of the message and the Send text are off screen. In the tutorial at 360 it is at -12px. The PR says it fits, with 24px and 76px to spare.
2. **The battle note shows where there is no battle.** The arena and Friends pages say "This battle is sent along with your message."
3. **Battle pages log a console error:** `<div> cannot be a descendant of <p>`. The PR says there are no console errors.

Bugs 2 and 3 both come from the note block in `apps/web/src/components/FeedbackMenu.tsx`. Showing the note only when `battleId` is set, as plain text without the `<div>`, should fix both.

Also worth a look, though I haven't counted it as a bug: Send sits above the message box, so tabbing forward from the box won't reach it (inferred from the element order).

I couldn't read the `feedback` table, so what actually gets stored is unconfirmed. I ran `pnpm check`, which installed dependencies in the repository; `git status` is still clean. I closed the browser.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen in the tutorial, arena, battle and Friends pages; the panel opens." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204 and a battle-page request body carried path and battleId. The database rows could not be read." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access used." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "pnpm check passed: 200 tests passed, 1 skipped (81 + 119), without setting --maxWorkers=1." },
    { "claim": "Tutorial feedback shows the thank-you and Send disables until you type again", "verdict": "works", "evidence": "'Thanks, your general reads every message.' appeared, the box cleared and Send was disabled; typing a new draft later enabled it." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on the battle page: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Did the same on /battles/ebfd9bd5-...: note shown, 204, thank-you shown (desktop)." },
    { "claim": "Works at 390px wide", "verdict": "broken", "evidence": "Panel spans -34px to 326px on the battle and Friends pages; content is cut off." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "React error on loading a battle page: '<div> cannot be a descendant of <p>'." },
    { "claim": "pnpm test:postgres skipped; PGlite applied the migration in server tests and the running game", "verdict": "works", "evidence": "Server tests passed and the game accepted feedback with 204. Real Postgres was not checked." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With fetch delayed 1.5s in the page, 'second draft' typed during 'Sending...' stayed after the first send finished." },
    { "claim": "Panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Left edge measured at -64px on a battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "Included in the passing run of 200 tests (engine and web counts were not split out)." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on phone widths", "steps": "Set the viewport to 390 or 360px, open a battle, arena or Friends page, tap the speech bubble. Also the tutorial at 360px.", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390) and -64px (360) with the rank and name header; -12px in the tutorial at 360. Text and controls are clipped." },
    { "title": "'This battle is sent along' shown on pages with no battle", "steps": "Open the arena (/) or /friends and open Feedback.", "expected": "No battle note outside /battles/<id>.", "actual": "The panel says 'This battle is sent along with your message.'" },
    { "title": "Invalid HTML in the battle note logs a console error", "steps": "Load /battles/<id> and check the console.", "expected": "No console errors.", "actual": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" }
  ],
  "verdict": "request changes"
}
```
