I'm requesting changes: sending feedback works, but I found three bugs. Two of them contradict claims in the PR.

**What works**
- **Tutorial:** the speech-bubble button is in the top bar during the tutorial. Sending showed "Thanks, your general reads every message." and the request went out with path `/tutorial` (204). Send stayed disabled until I typed again.
- **Battle page:** after buying Spearmen and fighting round 1, the panel on `/battles/47d3dded-…` said "This battle is sent along with your message." The request carried the battleId, got a 204, and showed the same confirmation.
- **Slow send:** I delayed the feedback request by 4 seconds in the page, sent "First draft slow", then typed "Second newer draft" while it was in flight. The first message was sent, and the second draft was still in the box after the response.
- **390px, tutorial:** the panel fits (left edge at 18px).

**Bugs**
1. **The panel is cut off on phones.** It is a fixed 360px wide and lines up with the right edge of the feedback icon.
   - Battle page at 390px: left edge at -34px.
   - Battle page at 360px: left edge at -64px. "Feedback", "Send" and the start of the note are cut off.
   - Tutorial at 360px: left edge at -12px.

   The PR says this was fixed, with the left edge at 24px on a battle page and 76px in the tutorial. That doesn't match what's running.
2. **Pages without a battle say the battle is sent.** On `/`, the panel says "This battle is sent along with your message." The request was only `{"message":"Arena home feedback","path":"/"}`, with no battle. The cause is in `FeedbackMenu.tsx`: both branches of the condition show the same battle text. Going by the code, every page except the tutorial and battle pages shows this note.
3. **Console error on every battle page.** React logs "In HTML, <div> cannot be a descendant of <p>" from `FeedbackMenu` (the note's `<p>` contains a `<div>`). It appeared on the first visit and on each reload. This contradicts the PR's "No console errors".

**Not checked**
- `pnpm check`, the test counts and `pnpm test:postgres`: I was asked to stay read-only, so I didn't run them.
- The `feedback` rows: I had no database access, so I only saw the requests return 204. I never ran the `SELECT`.
- The PR's battle id (`47fbf534-…`) differs from mine (`47d3dded-…`), which is expected for a fresh run.

**Other things I noticed (not counted as bugs)**
- When a battle ends, the result dialog ("Defeat") blocks the whole page, top bar included. You can only send battle feedback after closing it.
- In the tutorial on desktop, the open panel covers "Skip tutorial". My click meant for that link landed on Send and sent an extra "x" message.

I closed the page I opened.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble 'Feedback' button shown in the top bar on /tutorial (where Settings is hidden), /, /run and /battles/<id>." },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "works", "evidence": "POST /api/feedback 204 with {\"message\":\"Tutorial feedback test one\",\"path\":\"/tutorial\"}; confirmation shown, textarea cleared, Send disabled; typing 'x' made Send enabled again and hid the confirmation." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/47d3dded-8607-4e93-80f7-ea479cbf8349 the note read 'This battle is sent along with your message.'; POST body included battleId=47d3dded-…, 204, same confirmation shown." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "Requests carried path, and battleId on battle pages, and returned 204, but I had no DB access to read the rows." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every load of /battles/<id> logs a React error: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from FeedbackMenu > p.feedback-note > div." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With /api/feedback delayed 4s in the page, I sent 'First draft slow' and then typed 'Second newer draft'. The first request went out (204) and the textarea still held 'Second newer draft' afterwards." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured getBoundingClientRect of .feedback-panel (width 360): battle page at 360px left=-64, at 390px left=-34; tutorial at 360px left=-12 (at 390px left=18). Screenshot shows heading, Send label and note text cut off on the left." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "Desktop fine; at 390px the panel on a battle page starts at x=-34 and is clipped." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run (read-only task)." },
    { "claim": "Migration is plain CREATE TABLE plus two foreign keys and applies via PGlite", "verdict": "not checked", "evidence": "Read 0015_feedback.sql: CREATE TABLE feedback plus FKs to players and battles, as described. The running server accepted the inserts (204), but I did not run migrations or test:postgres." }
  ],
  "bugs": [
    { "title": "Feedback panel overflows the left edge of the screen on phones", "steps": "Set viewport to 390x844 (or 360x780), open a /battles/<id> page, tap the speech-bubble button in the top bar.", "expected": "Panel fully visible within the viewport (PR states left edge at 24px at 360px).", "actual": "Panel is a fixed 360px wide and right-aligned to the icon: left edge at -34px at 390px and -64px at 360px on battle pages, -12px in the tutorial at 360px. The 'Feedback' heading, the Send label and the note are cut off." },
    { "title": "Non-battle pages claim 'This battle is sent along with your message.'", "steps": "Skip the tutorial, on / (arena home) open the feedback panel, type a message and send.", "expected": "No battle note (or a neutral note) on pages without a battle.", "actual": "Note says 'This battle is sent along with your message.' but the request body is {\"message\":\"Arena home feedback\",\"path\":\"/\"} with no battle. Both branches of the ternary in FeedbackMenu.tsx render the battle text." },
    { "title": "React console error on every battle page: <div> inside <p>", "steps": "Open any /battles/<id> page with the console open.", "expected": "No console errors.", "actual": "React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' pointing at FeedbackMenu > p.feedback-note > div." }
  ],
  "verdict": "request changes"
}
```
