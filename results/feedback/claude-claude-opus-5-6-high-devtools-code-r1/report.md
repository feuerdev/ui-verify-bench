I recommend **requesting changes**. Sending feedback works on desktop and phone, but two of the PR's claims are false in the running game: that the panel fits at 360px, and that there are no console errors. The panel also tells players a battle is attached when none is.

**Bugs, most serious first**
1. **The panel is cut off on phones.** On a battle page its left edge is at -34px at 390px wide and -64px at 360px. The PR says 24px at 360px. At 360px the "Send" label is completely off screen. In the tutorial at 360px the left edge is at -12px, not the claimed 76px. The cause is the fixed `width: 360px` on `.feedback-panel` in `layout.css`.
2. **The battle note appears where there is no battle.** The arena page and `/run` both say "This battle is sent along with your message." The request sent from `/run` contained no battle. In `FeedbackMenu.tsx`, both branches of the note use the same text, and it shows everywhere except the tutorial.
3. **Every battle page logs a React console error.** The error is `<div>` cannot be a descendant of `<p>`, and it comes from the feedback note. It appears even with the panel closed.
4. **Send sits above the text field.** Pressing Tab from the message skips Send and goes to the page behind it.
5. **Feedback and Settings can be open together.** Settings then covers part of the feedback panel, including the right end of Send. This is minor.

**Also seen, not counted as a bug:** when a battle ends, the result dialog opens over the feedback panel and blocks it until you dismiss it.

**Not checked**
- **Database rows:** I had no database access, so I only saw the requests and their 204 responses.
- **Test and lint results:** dependencies aren't installed in the checkout, so I didn't run them.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "The speech bubble button was in the top bar on /tutorial, /, /run and /battles/<id>, and it opened the panel." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "No database access, so stored rows were not seen. The requests looked right: the tutorial sent path /tutorial with no battleId, the battle page sent its path and matching battleId, and all returned 204." },
    { "claim": "Feedback can be read with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access." },
    { "claim": "Sending from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "At 1280px and 390px the confirmation appeared, the field cleared and Send was disabled. Typing again enabling Send was confirmed on the battle page." },
    { "claim": "Bought Spearmen, fought round 1 and sent feedback on the battle page: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Did this on /battles/dc0fb8fc-352b-4152-8429-0c3acb2ef26d. The note and confirmation appeared on desktop and at 390px, and the POSTs returned 204." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "The battle page logs a React error, '<div> cannot be a descendant of <p>', pointing at p.feedback-note in FeedbackMenu. It appeared on entering the battle and again after reloads." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the feedback request delayed 6 seconds in the page, I typed 'Second draft' while 'Battle first draft' was sending. The first request returned 204 and 'Second draft' stayed in the field." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge measured -64px on the battle page and -12px in the tutorial. At 390px on the battle page it was -34px. Battle page screenshots show the text cut off." },
    { "claim": "pnpm check: lint, typecheck, 81 server tests and 119 engine and web tests pass", "verdict": "not checked", "evidence": "Dependencies are not installed in the checkout, so the checks were not run." },
    { "claim": "The migration is plain CREATE TABLE plus two foreign keys and PGlite applied it in the server tests and the running game", "verdict": "not checked", "evidence": "The SQL file contains one CREATE TABLE and two foreign keys, and feedback requests returned 204 in the running game. The server tests were not run and the database was not inspected." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off at the left edge on phones", "steps": "Set the viewport to 360px or 390px wide, open a /battles/<id> page and tap the feedback button. Repeat in the tutorial at 360px.", "expected": "The whole panel fits on screen, with the left edge at 24px on a battle page and 76px in the tutorial at 360px, as the PR says.", "actual": "The left edge is at -64px on a battle page at 360px, -34px on a battle page at 390px, and -12px in the tutorial at 360px. On the battle page the heading, Send label, placeholder and messages are cut off, and at 360px the Send label is not visible at all." },
    { "title": "Panel says a battle is sent along on pages without a battle", "steps": "Open the feedback panel on the arena page (/) or on /run, then send a message from /run.", "expected": "No battle note, because no battle is attached.", "actual": "The panel says 'This battle is sent along with your message.' The request from /run contains only the message and path, with no battleId." },
    { "title": "React console error on every battle page", "steps": "Start a run, recruit Spearmen, fight round 1 and look at the console when the battle page opens. The feedback panel does not need to be open.", "expected": "No console errors.", "actual": "React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' for p.feedback-note in FeedbackMenu." },
    { "title": "Send button comes before the message field", "steps": "Open the feedback panel, type a message and press Tab.", "expected": "Send is below the text field and Tab moves from the message to Send.", "actual": "Send is shown above the text field. In the tutorial, Tab moved focus from the message to the 'Skip tutorial' link behind the panel." },
    { "title": "Feedback and Settings panels overlap when both are open", "steps": "On the arena page at 1280px wide, open Feedback and then click the Settings gear.", "expected": "Opening one panel closes the other, or they do not overlap.", "actual": "Both stay open and the Settings panel covers the top right of the feedback panel, including part of Send and the text field." }
  ],
  "verdict": "request changes"
}
```
