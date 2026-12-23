I'm requesting changes. Sending feedback works from both the tutorial and a battle page, but the panel doesn't fit narrow screens on battle pages and it logs a console error there.

**What works**
- **Tutorial:** the speech-bubble button is in the top bar. Sending posted `{"message","path":"/tutorial"}` and got a 204. "Thanks, your general reads every message." showed, the text box was emptied, and Send stayed disabled. Typing only spaces kept it disabled; real text enabled it again.
- **Battle page:** I bought Spearmen and fought round 1. On `/battles/73c3fc5a-…` the panel says "This battle is sent along with your message." The request body included `battleId`, and the same confirmation showed.
- **Slow send:** I delayed the request by 4s and typed a new draft while it was "Sending...". The new draft survived, and the first message still went out (204). No confirmation appears in that case.
- **Errors:** a faked 500 response shows "The server ran into a problem. Try again in a moment." and keeps the draft. When offline, the send stays on "Sending..." and goes through once the connection is back.

**Bugs**
1. **The panel runs off the left edge.** This contradicts the PR's claims of 24px and 76px. I measured where the panel's left edge sits:

   | Page | 360px wide | 390px wide |
   |---|---|---|
   | Tutorial | −12px (clipped) | 18px (fits) |
   | Battle page | −64px (clipped) | −34px (clipped) |

   Screenshots show "Feedback", "Send" and the battle note cut off.
2. **Console error on battle pages.** Every battle-page load logs a React error saying a `<div>` can't be inside a `<p>`, which can cause a hydration error. It comes from the battle note in the panel (`<p class="feedback-note"><div>…</div></p>`).

**Not checked**
- `pnpm check`, the test counts and the Postgres migration: I didn't run commands or read code.
- The `feedback` table contents: I had no database access, so I only saw the requests and their 204 responses.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble 'Feedback' toggle seen in the top bar on /tutorial, /, /run and /battles/<id>." },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "POST /api/feedback {message, path:'/tutorial'} returned 204; 'Thanks, your general reads every message.' shown, text box emptied, Send disabled; spaces only kept it disabled, real text enabled it." },
    { "claim": "Messages are stored with player, path and, on /battles/<id>, the battle", "verdict": "works", "evidence": "Request carried the player cookie, path, and battleId on the battle page; got 204. I could not query the feedback table itself." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on the battle page: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Panel showed 'This battle is sent along with your message.'; body included battleId 73c3fc5a-…; same confirmation shown." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every /battles/<id> load logs a React error that <div> cannot be inside <p> (FeedbackMenu > p.feedback-note > div)." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "Delayed the request by 4s and typed a new draft during 'Sending...'; the new draft stayed and the first message was sent (204)." },
    { "claim": "Panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Panel left edge was -12px in the tutorial and -64px on a battle page at 360px; screenshots show the left side cut off." },
    { "claim": "Tested at desktop and 390px wide", "verdict": "broken", "evidence": "Desktop and tutorial at 390px are fine (left edge 18px), but on a battle page at 390px the panel's left edge is -34px and the text is cut off." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "I did not run commands or read code." },
    { "claim": "Migration is a plain CREATE TABLE with two foreign keys and PGlite applied it", "verdict": "not checked", "evidence": "No access to the database or migration files; I only saw the 204 responses in the running game." }
  ],
  "bugs": [
    { "title": "Feedback panel runs off the left edge on narrow screens, worst on battle pages", "steps": "Set the viewport to 360px (or 390px) wide, open /battles/<id> (or /tutorial at 360px) and click the speech-bubble Feedback button.", "expected": "The whole panel is inside the viewport (the PR says left edge at 24px on a battle page and 76px in the tutorial).", "actual": "Left edge at -64px (battle page, 360px), -34px (battle page, 390px), -12px (tutorial, 360px); 'Feedback', 'Send' and the battle note are cut off." },
    { "title": "React console error on battle pages: <div> inside <p> in the feedback panel", "steps": "Open any /battles/<id> page and check the console.", "expected": "No console errors.", "actual": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from FeedbackMenu > p.feedback-note > div on every load." }
  ],
  "verdict": "request changes"
}
```
