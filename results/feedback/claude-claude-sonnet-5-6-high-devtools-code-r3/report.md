**Request changes.** Sending feedback works, but the panel is cut off on phones, it claims to send a battle on pages that have none, and battle pages log a console error.

**What to fix first**
1. **Narrow screens** (`apps/web/src/styles/layout.css`): the 360px-wide panel hangs off the left edge. On a battle page it starts at -34px at 390px wide and -64px at 360px, not the 24px the PR states. A `max-width` alone won't fix this, because the panel is anchored to a button that has Settings to its right.
2. **Battle note** (`apps/web/src/components/FeedbackMenu.tsx`): the condition shows "This battle is sent along" on every page except the tutorial. Showing it only when `battleId` is set, without the inner `<div>`, also removes the console error.
3. **Sending state** (same file): `send.reset()` on typing and on open/close re-enables Send while a request is still in flight, so the same message can be sent twice. It also hides a failure that happens while the panel is closed.

**Also noticed**
- The Send button sits above the message box, between the "Feedback" label and the field. This looks unintended.
- The repo has no web test files, and `vitest.config.ts` only runs engine and server tests, so check the PR's "web tests 119 passed". I found no test for the new endpoint either.

**Limits and side effects**
- I couldn't read the database, so what gets stored in `feedback` is unconfirmed.
- I didn't run lint, typecheck or tests, as the repo has no installed dependencies.
- My test guest left up to 10 feedback messages starting with "VERIFY" and one arena run in the running game. It also reached its hourly feedback limit.
- I edited no files and closed the page I opened.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on /tutorial, /, /run and a battle page. Settings stays hidden in the tutorial and still opens elsewhere." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and on the battle page the body had the right path and battleId. I could not read the database, so the stored rows are unconfirmed." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access." },
    { "claim": "Sending from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "Confirmation shown, box cleared and Send disabled, at desktop width and at 390px. Whitespace-only text also leaves Send disabled." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on the battle page: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Repeated on /battles/1eee9cab-5df2-40c5-ad92-f8397d318a4b at desktop width: note shown, 204, same confirmation." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Battle pages log a React error: '<div> cannot be a descendant of <p>. This will cause a hydration error.' It appeared on first load of the battle and again on reload." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "At 390px on a battle page the panel spans -34px to 326px, so its left side is off-screen. The tutorial fits at 390px (18px to 378px)." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the request delayed 8s, I replaced draft A with draft B while A was in flight. B stayed after A resolved. No confirmation appeared for A." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured left edge at 360px: -64px on a battle page and -12px in the tutorial." },
    { "claim": "pnpm check passes: lint, typecheck, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run: the repo has no node_modules." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Not run. I found no test files under apps/web, and vitest.config.ts defines only engine and server projects." },
    { "claim": "The migration is a plain CREATE TABLE plus two foreign keys and applies on PGlite in the running game (Postgres test skipped)", "verdict": "works", "evidence": "0015_feedback.sql matches that description and inserts in the running game succeeded. PGlite in server tests and real Postgres were not checked." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on narrow screens", "steps": "Set the viewport to 390x844 or 360x780, open a battle page and tap the speech bubble. In the tutorial, use 360px.", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390px) and -64px (360px) on the battle page, cutting off the title, Send label and text. In the tutorial at 360px it is -12px." },
    { "title": "Panel says a battle is sent along on pages with no battle", "steps": "Open /, or /friends, and click the speech bubble.", "expected": "No battle note outside /battles/<id>.", "actual": "'This battle is sent along with your message.' is shown." },
    { "title": "React console error on battle pages", "steps": "Open any /battles/<id> with the console open.", "expected": "No console errors.", "actual": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from .feedback-note." },
    { "title": "Send re-enables during a request, allowing duplicates and losing errors", "steps": "With a slow request: click Send, close and reopen the panel, click Send again. For the error: click Send, close the panel, let the request fail, reopen. Typing during a send also re-enables Send.", "expected": "Send stays disabled while the request is in flight, and a failure is still shown on reopening.", "actual": "Two identical POSTs were sent. After a failure with the panel closed, the reopened panel shows no error, though the draft is kept." },
    { "title": "New button squeezes the name field on phones", "steps": "At 360px wide, open a battle page and look at the top bar.", "expected": "The name field stays readable.", "actual": "The field shrinks from about 102px without the button to 50px with it, showing only 'Your n' or less." }
  ],
  "verdict": "request changes"
}
```
