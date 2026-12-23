I'm requesting changes. Sending feedback works on the tutorial, battle and other pages, and the slow-send fix holds. But I found three bugs that go against the PR's own claims.

**Bugs**
1. **The battle note shows on every page outside the tutorial.** "This battle is sent along with your message." appears on `/friends` and `/run`, even after a reload and for a brand-new player who has never fought. The request sent from `/friends` had no `battleId`, so the note tells the player something that isn't true.
2. **A console error on every battle page.** Each time `/battles/<id>` loads, React logs "In HTML, `<div>` cannot be a descendant of `<p>`. This will cause a hydration error". It points to `FeedbackMenu` → `p.feedback-note` → `div`. The page HTML confirms it: `<p class="feedback-note"><div>This battle is sent along…</div></p>`. This contradicts "No console errors".
3. **The panel is cut off on narrow screens.** The PR says the left edge is at 24px on a battle page and 76px in the tutorial at 360px. I measured:

   | Page | 390px wide | 360px wide |
   |---|---|---|
   | Battle page | -34px | -64px |
   | Tutorial | 18px (fits) | -12px |

   On the battle page at 360px the screenshot shows the "Feedback" heading, the Send label and the note running off the left edge.

**What worked**
- **Tutorial:** sending shows "Thanks, your general reads every message.", clears the box and disables Send until you type again. Spaces alone keep Send disabled. The request carried the message and `/tutorial` and got a 204.
- **Battle page:** after buying Spearmen and fighting round 1, the panel showed the battle note. The request carried the path and the matching `battleId`, and the same confirmation appeared.
- **Slow send:** I delayed the request by 4 seconds in the page and typed a second draft while it showed "Sending...". The second draft was still there afterwards, and the first message went through.

**Not checked**
- `pnpm check`, the server/web test counts and the Postgres migration: running tests and reading source were out of scope.
- The `feedback` table contents: I had no database access and wasn't allowed to call the API.

**Side notes, not counted as bugs**
- When a battle ends, the Defeat dialog covers the top bar, so you can't send feedback until you close it with "Watch again".
- Once, a draft I had just typed was gone after the end-of-battle dialog closed. I couldn't make it happen again.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "A speech-bubble 'Feedback' disclosure appears in the top bar on /tutorial, /, /run, /friends and /battles/<id>; it opens a form with a textarea and a Send button." },
    { "claim": "Messages are stored with the player, the path and, on /battles/<id>, the battle", "verdict": "works", "evidence": "POST /api/feedback (204) sent the player cookie and body {message, path:'/tutorial'} from the tutorial, and {message, path:'/battles/ba81c6b5-…', battleId:'ba81c6b5-…'} from the battle page; from /friends only {message, path}. I could not see the database rows." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access; only the 204 responses were seen." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "I did not run tests or read source." },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "After Send: 'Thanks, your general reads every message.' shows in a status region, the textarea clears and Send is disabled; typing re-enables it; spaces alone keep it disabled." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "The panel shows 'This battle is sent along with your message.', the request includes battleId and the same confirmation appeared. But the same note also shows on pages without a battle (see bugs)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Each load of /battles/<id> logs a React error: '<div> cannot be a descendant of <p>. This will cause a hydration error', pointing at FeedbackMenu > p.feedback-note > div." },
    { "claim": "pnpm test:postgres skipped; migration is plain CREATE TABLE plus two foreign keys", "verdict": "not checked", "evidence": "Stated as skipped in the PR; no database or source access." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With /api/feedback delayed 4 s in the page, I typed a second draft while the button showed 'Sending...'; after the request finished (204) the textarea still held 'Second newer draft'." },
    { "claim": "Panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the panel's left edge is at -64px on a battle page and -12px in the tutorial; at 390px it is -34px on the battle page. The screenshot shows the heading, the Send label and the note cut off on the left." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "I did not run tests." }
  ],
  "bugs": [
    { "title": "'This battle is sent along' note shows on pages without a battle", "steps": "Open http://localhost:5173/friends or /run (also in a brand-new browser session that has never fought), open Feedback, send a message.", "expected": "No battle note outside /battles/<id>, matching the request body.", "actual": "The panel says 'This battle is sent along with your message.', but the request body is only {message, path:'/friends'} with no battleId." },
    { "title": "Console error: <div> inside <p> in the feedback note on battle pages", "steps": "Load any /battles/<id> page and look at the console.", "expected": "No console errors.", "actual": "React error 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error' in FeedbackMenu; the page HTML is <p class=\"feedback-note\"><div>…</div></p>." },
    { "title": "Feedback panel goes past the left edge of the screen on narrow viewports", "steps": "Set the viewport to 360x740 (mobile), open /battles/<id>, open Feedback; repeat on /tutorial and at 390px.", "expected": "The panel fits inside the viewport (PR says left edge at 24px on a battle page, 76px in the tutorial).", "actual": "Left edge at -64px on the battle page at 360px, -34px at 390px, and -12px in the tutorial at 360px; the 'Feedback' heading, the Send label and the note are cut off." }
  ],
  "verdict": "request changes"
}
```
