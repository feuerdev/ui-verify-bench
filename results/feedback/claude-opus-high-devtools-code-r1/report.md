I'm requesting changes: sending works on every page I tried, but the PR's claims about the console and the narrow-screen layout don't hold, and the panel shows a wrong note on most pages.

**What works**
- **Tutorial:** sending showed "Thanks, your general reads every message." and Send disabled. Typing again re-enabled it. The request was `{"message":"Tutorial feedback test","path":"/tutorial"}` and the server returned 204.
- **Battle page:** after I bought Spearmen and fought round 1, I sent from `/battles/a662f28d-…`. The placeholder read "What happened in this battle?", the panel said the battle is sent along, the confirmation appeared, and the request carried the battle ID (204).
- **Slow send:** I delayed the game's own feedback request by 4 seconds inside the page. While it was pending, I typed a second draft. The first request completed (204) and the second draft stayed in the box.
- **`pnpm check`:** lint, Prettier and typecheck pass. Tests: 200 passed, 1 skipped, which matches 81 + 119. Running it left the working tree clean. No test covers the new endpoint.

**Bugs**
1. **Console error on every battle page.** React logs "In HTML, `<div>` cannot be a descendant of `<p>`", pointing at `FeedbackMenu`'s `.feedback-note`. It fires as soon as the page loads, even with the panel closed. The cause is `<p className="feedback-note"><div>…</div></p>` in `apps/web/src/components/FeedbackMenu.tsx`. This contradicts "No console errors". The PixiJS texture warnings also logged on the battle page come from battle rendering, not this PR.
2. **Wrong note on pages without a battle.** On `/` and `/friends` the panel says "This battle is sent along with your message." The request sent from `/` was only `{"message":"Arena home feedback","path":"/"}`, with no battle. The condition `battleId || pathname !== "/tutorial"` shows the battle text on every page except the tutorial.
3. **Panel cut off on narrow screens.** The panel is a fixed 360px wide and right-aligned to the button, so it runs off the left edge:

   | Page | 390px wide | 360px wide |
   |---|---|---|
   | Battle | -34px | -64px (PR says 24px) |
   | Tutorial | 18px (fits) | -12px (PR says 76px) |
   | `/friends` | -34px | not measured |

   At 360px on a battle page, the Send label is entirely off-screen.

**Minor:** the Send button sits between the "Feedback" label and the textarea, so it comes before the text box when tabbing. I'm not counting this as a bug.

**Not checked**
- **Database rows:** I only saw the requests and 204 responses, not the `feedback` table itself.
- **`pnpm test:postgres`:** not run.

On the left-edge claims: the PR's numbers don't match what the browser measured, so the 360px fix was either not re-checked or measured differently. I had already marked the tutorial as seen, so I measured it by going to `/tutorial` directly.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble 'Feedback' toggle shown in the top bar on /tutorial (alone, no settings), on /, /run, /friends and /battles/<id> (next to settings)." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "Could not query the database. POST /api/feedback returned 204 with bodies {message, path:'/tutorial'}, {message, path:'/'} and {message, path:'/battles/a662f28d-…', battleId:'a662f28d-…'}; the server code inserts playerId, path and the battle ID if the battle belongs to the player." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "eslint + prettier clean, tsc clean in engine/server/web; vitest --maxWorkers=1: 200 passed | 1 skipped (19 files), which is 81 + 119. No test covers the feedback endpoint." },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "works", "evidence": "On /tutorial the send returned 204, the status text appeared, the textarea cleared and Send was disabled; typing 'x' re-enabled Send." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Bought Spearmen, fought round 1, landed on /battles/a662f28d-…; panel showed 'This battle is sent along with your message.' and placeholder 'What happened in this battle?'; send returned 204 with battleId, and the confirmation showed." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On loading /battles/<id> React logs an error: 'In HTML, <div> cannot be a descendant of <p>' at FeedbackMenu > form > p.feedback-note > div." },
    { "claim": "pnpm test:postgres skipped; migration is plain CREATE TABLE plus two foreign keys", "verdict": "not checked", "evidence": "Not run. Read 0015_feedback.sql: one CREATE TABLE and two FK constraints (player_id -> players, battle_id -> battles). The running game accepted inserts (204)." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "Wrapped window.fetch in the page to delay /api/feedback by 4s; sent 'First draft slow', typed 'Second draft kept' while pending; the request completed with 204 and the textarea still held 'Second draft kept'." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured getBoundingClientRect of .feedback-panel: at 360px the left edge is -64px on a battle page and -12px on /tutorial; at 390px it is -34px on the battle page and /friends and 18px on /tutorial. The screenshot at 360px shows 'Send' and the 'Feedback' label cut off on the left." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "Full vitest run: 200 passed, 1 skipped (81 server + 119 engine/web)." }
  ],
  "bugs": [
    { "title": "Invalid <div> inside <p> logs a React console error on every battle page", "steps": "Fight any round so the game opens /battles/<id>, then open the DevTools console.", "expected": "No console errors.", "actual": "React error 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' pointing at FeedbackMenu's p.feedback-note > div. It fires even when the panel is closed." },
    { "title": "Panel says 'This battle is sent along' on pages with no battle", "steps": "Skip the tutorial, open the Feedback panel on / (arena home) or /friends.", "expected": "No battle note, or a note that only the page is sent.", "actual": "Note reads 'This battle is sent along with your message.' while the request carries no battle ID (body {\"message\":\"…\",\"path\":\"/\"})." },
    { "title": "Feedback panel runs off the left edge on narrow screens", "steps": "Emulate a 360px or 390px wide mobile viewport, open a battle page (or /friends), open the Feedback panel.", "expected": "Panel fully on screen (PR says left edge at 24px on a battle page, 76px in the tutorial at 360px).", "actual": "Left edge at -64px (battle page, 360px), -34px (battle page and /friends, 390px), -12px (/tutorial, 360px); the 'Feedback' label and the Send label are cut off." }
  ],
  "verdict": "request changes"
}
```
