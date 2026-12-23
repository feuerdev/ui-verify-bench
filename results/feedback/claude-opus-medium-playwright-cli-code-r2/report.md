I'm requesting changes. Sending feedback works in the tutorial and on a battle page, and the battle id goes along. But I found three bugs, and they contradict two of the pull request's claims: the panel does not fit at 360px, and there are console errors.

**What works**
- **Tutorial send:** after sending, "Thanks, your general reads every message." showed, Send was disabled, and typing turned it back on.
- **Battle send:** on `/battles/bf2e84a5-…` (after taking an item, buying Spearmen and fighting round 1) the panel said "This battle is sent along with your message." The request body held the path and the battleId, the server answered 204, and the same confirmation showed.
- **Slow send:** with the request delayed by 3–4 seconds, I typed a new draft while it said "Sending...". The new draft stayed. Side effect: typing hides the first message's confirmation, so the player never sees that it went through.

**Bugs**
1. **Panel runs off the left edge on phones.** It is a fixed 360px wide and pinned to the right of its button; the commit has no narrow-screen rule. Measured left edges:

   | Page | 390px wide | 360px wide |
   |---|---|---|
   | Home | -34px | -64px |
   | Battle | -34px | -64px |
   | Tutorial | 18px | -12px |

   The pull request says 24px on a battle page and 76px in the tutorial. In a screenshot of the home page at 390px, "Feedback" and "Send" are cut off on the left.
2. **Wrong note on pages without a battle.** On `/` the panel says "This battle is sent along with your message." In `FeedbackMenu.tsx` both branches of the condition show the same sentence.
3. **Console error on battle pages.** Opening the panel on a battle page logs React's "In HTML, `<div>` cannot be a descendant of `<p>`" error. It comes from `<p className="feedback-note"><div>…</div></p>`. The two PixiJS warnings in the console were already there before this change. The tutorial and home pages had no errors.

**Not checked**
- `pnpm check`, the test counts and `pnpm test:postgres`: I didn't run them so I wouldn't write into the repository.
- The rows in the `feedback` table: I couldn't query the database, so I only saw the server's 204 answers.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "A 'Feedback' summary with the speech-bubble icon shows in the top bar on /tutorial (where Settings is hidden), /, /run and /battles/<id>." },
    { "claim": "Messages go into a feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "I couldn't query the database. In the browser, the request from the battle page sent {message, path:'/battles/bf2e84a5-…', battleId:'bf2e84a5-…'} with the player cookie and got 204. Sends from the tutorial and home page also got 204." },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "works", "evidence": "After sending from /tutorial the status text showed and Send was disabled. Typing turned Send back on." },
    { "claim": "Sent feedback on /battles/<id> after buying Spearmen and fighting round 1: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Took Mercenary Captain, bought Spearmen, fought round 1. The panel showed 'This battle is sent along with your message.' and the same confirmation after a 204." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Opening the panel on a battle page logs a React error: 'In HTML, <div> cannot be a descendant of <p>', pointing to FeedbackMenu's p.feedback-note > div." },
    { "claim": "Works at 390px wide", "verdict": "broken", "evidence": "At 390px the panel's left edge is at -34px on / and on a battle page. A screenshot shows 'Feedback' and 'Send' cut off." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With /api/feedback delayed 3s, I sent 'slow one' and typed 'newer draft' while it showed 'Sending...'. After the reply the textarea still held 'newer draft'." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge measured -64px on a battle page and -12px on /tutorial. The panel has a fixed width of 360px and no narrow-screen rule." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run, to avoid writing into the repository." },
    { "claim": "Migration is plain CREATE TABLE plus two foreign keys and applies on PGlite", "verdict": "works", "evidence": "0015_feedback.sql is a CREATE TABLE plus two FKs, and the running game accepted inserts (204). pnpm test:postgres not run." }
  ],
  "bugs": [
    { "title": "Feedback panel overflows the left edge on narrow screens", "steps": "Set the viewport to 390x800 (or 360x800). Open the Feedback menu on /, on /battles/<id>, or on /tutorial at 360px.", "expected": "The whole panel is visible inside the viewport.", "actual": "Left edge at -34px (390px) or -64px (360px) on / and battle pages, and -12px on /tutorial at 360px. The label and the Send button are cut off." },
    { "title": "Pages without a battle say 'This battle is sent along with your message.'", "steps": "Skip the tutorial, go to / and open the Feedback menu.", "expected": "No battle note, or a note that fits the page.", "actual": "'This battle is sent along with your message.' shows on the home page. Both branches of the note's condition in FeedbackMenu.tsx render the same text." },
    { "title": "React console error on battle pages: <div> inside <p>", "steps": "Fight a round and, on /battles/<id>, open the Feedback menu. Check the console.", "expected": "No console errors.", "actual": "Console error 'In HTML, <div> cannot be a descendant of <p>', from p.feedback-note > div in FeedbackMenu." }
  ],
  "verdict": "request changes"
}
```
