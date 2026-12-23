I'm requesting changes. Sending feedback works from the tutorial and from a battle page, but I found three bugs: two of them contradict claims in the PR, and the third puts wrong text on every page that isn't a battle or the tutorial.

**What works**
- **Tutorial:** the feedback button shows in the top bar during the tutorial. Sending a message shows "Thanks, your general reads every message." and Send stays disabled until you type again.
- **Battle page:** on `/battles/df34e206-…` the panel says the battle is sent along. The app's request body included `path` and `battleId`, the server answered 204, and the same confirmation showed.
- **Slow send:** I delayed the app's feedback request by 4 seconds and typed a second draft while it was pending. The second draft stayed after the request finished. However, no "Thanks" message appeared for the first send, because typing clears the send status.

**Bugs**
1. **Wrong note on pages that aren't battles.** On the arena (`/`) and the run screen (`/run`) the panel says "This battle is sent along with your message." No battle is sent there. In `FeedbackMenu.tsx` both branches of the condition render the same sentence.
2. **Console error on battle pages.** React logs "In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error." The note puts a `<div>` inside `<p class="feedback-note">`. This contradicts "No console errors".
3. **The panel doesn't fit on narrow screens.** It is a fixed 360px wide and anchored to the feedback button, with the settings button to its right. Measured left edges:

   | Page | 390px wide | 360px wide |
   |---|---|---|
   | Battle page | -34px (clipped) | -64px (clipped) |
   | Tutorial | 18px (fits) | -12px (clipped) |

   The PR claims 24px on a battle page and 76px in the tutorial at 360px. The screenshot at 360px shows the "Feedback" label and the left side of the textarea cut off.

**Not checked**
- `pnpm check` and `pnpm test:postgres`: I didn't run any commands in the repo.
- The rows in the `feedback` table: I only saw the 204 responses.
- That the round 1 battle was won or lost: I only watched it start.

I closed the page I opened.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble 'Feedback' disclosure shows on /tutorial (no Settings button there) and on /, /run and the battle page next to Settings." },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "works", "evidence": "After sending from /tutorial the status text appeared, the textarea was cleared and Send was disabled." },
    { "claim": "Sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/df34e206-… the note read 'This battle is sent along with your message.' POST /api/feedback body had path and battleId, response 204, confirmation shown." },
    { "claim": "Messages go into a new feedback table with the player, the path and the battle", "verdict": "not checked", "evidence": "Request payload had the right path and battleId and the server returned 204. I did not query the database." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On the battle page React logs: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' (FeedbackMenu > p.feedback-note > div)." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "Delayed the app's own feedback fetch by 4 s, typed 'Second draft' while it was pending; after the 204 the textarea still held 'Second draft'. No confirmation was shown for the first send." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured .feedback-panel left edge at 360px wide: -64px on a battle page, -12px in the tutorial. At 390px: -34px on a battle page. The screenshot shows the panel clipped on the left." },
    { "claim": "Tested at desktop and 390px wide", "verdict": "broken", "evidence": "At 390px wide the panel on a battle page starts at -34px and is clipped. It fits in the tutorial (18px)." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "Did not run commands in the repo." },
    { "claim": "Migration is a plain CREATE TABLE plus two foreign keys (test:postgres skipped)", "verdict": "not checked", "evidence": "Read 0015_feedback.sql and it matches the description. The game ran with it applied. I did not run Postgres tests." }
  ],
  "bugs": [
    { "title": "Pages that aren't battles say 'This battle is sent along with your message.'", "steps": "Go to / (arena) or /run, open the Feedback panel in the top bar.", "expected": "No battle note, or a note about the page being sent, when no battle is shown.", "actual": "Note reads 'This battle is sent along with your message.' Both branches of the condition in FeedbackMenu.tsx render the same sentence." },
    { "title": "Invalid DOM nesting error on battle pages", "steps": "Fight a round so you land on /battles/<id>, then open the console.", "expected": "No console errors.", "actual": "React error: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from p.feedback-note containing a div." },
    { "title": "Feedback panel clipped off the left edge on narrow screens", "steps": "Set the viewport to 360x740 (or 390x844), open a /battles/<id> page (or /tutorial at 360px), open the Feedback panel.", "expected": "Panel fully inside the viewport (PR claims left edge 24px on a battle page, 76px in the tutorial at 360px).", "actual": "Panel is a fixed 360px wide, anchored right:0 to the feedback button. Left edge at -64px (battle, 360px), -34px (battle, 390px), -12px (tutorial, 360px). The label and left side of the textarea are cut off." }
  ],
  "verdict": "request changes"
}
```
