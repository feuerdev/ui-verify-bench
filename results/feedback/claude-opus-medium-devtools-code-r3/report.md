I'm requesting changes. Sending feedback works on desktop, but I found three bugs, and two of the PR's claims don't hold up: "no console errors" and "the panel fits at 360px".

**What works**
- **Tutorial (1200px desktop):** the speech-bubble button shows. Sending "Tutorial feedback test" made `POST /api/feedback` return 204 with `{"message":"Tutorial feedback test","path":"/tutorial"}`. "Thanks, your general reads every message." showed, the textarea cleared and Send stayed disabled until I typed again. The Settings button is hidden in the tutorial, as the code intends.
- **Battle page:** I bought Spearmen, fought round 1 and landed on `/battles/e74a6f52-…`. The panel said "This battle is sent along with your message." The request body had both `path` and `battleId`, the response was 204, and the same confirmation showed.
- **Slow send:** with the network throttled to Slow 3G, I sent "Draft A" and typed "Draft B newer" while it was still sending. "Draft A" went out with a 204 and "Draft B newer" stayed in the box.

**Bugs**
1. **The panel runs off the left edge on narrow screens.** `.feedback-panel` is a fixed `width: 360px`, anchored `right: 0` to the button, with no `max-width`, so the "fits at 360px" fix isn't in the code. Measured left edges:

   | Page | Width | Left edge | PR claims |
   |---|---|---|---|
   | Battle | 390px | -34px | — |
   | Battle | 360px | -64px | 24px |
   | Tutorial | 360px | -12px | 76px |

   At 390px the screenshot shows "Feedback", "Send" and the placeholder cut off on the left.
2. **A console error on battle pages.** On `/battles/<id>` React logs "In HTML, `<div>` cannot be a descendant of `<p>`. This will cause a hydration error." The trace points to `FeedbackMenu` → `p.feedback-note` → `div`.
3. **The wrong note on pages with no battle.** On the Arena page (`/`) the panel says "This battle is sent along with your message." even though nothing is attached. The code shows this text on every page except `/tutorial`; the non-battle branch was probably meant to say something else.

**Smaller things, not counted against the PR**
- The Send button sits above the textarea.
- Typing during a send re-enables Send while the first request is still out, so a message could be sent twice.
- While the end-of-battle Defeat dialog is open, the top bar can't be clicked, so you can't send feedback until you close it.

**Not checked**
- `pnpm check`, the test counts and `pnpm test:postgres`: I didn't run them.
- The `feedback` table contents: I have no database access. I only saw 204 responses.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble 'Feedback' disclosure shown in the top bar on /tutorial, /, /run and /battles/<id>; Settings is hidden in the tutorial" },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "works", "evidence": "POST /api/feedback 204 with {message, path:'/tutorial'}; confirmation shown; textarea cleared; Send disabled" },
    { "claim": "Sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/e74a6f52-… the note 'This battle is sent along with your message.' shows; request body included path and battleId; 204; same confirmation" },
    { "claim": "Messages go into a feedback table with player, path and battle", "verdict": "not checked", "evidence": "No DB access; only saw 204 responses and request bodies containing path and battleId; code inserts playerId/path/battleId" },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On /battles/<id> React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' with the trace in FeedbackMenu > p.feedback-note > div" },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With Slow 3G, sent 'Draft A' then typed 'Draft B newer'; Draft A POST returned 204, textarea still held 'Draft B newer'" },
    { "claim": "Panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured panel left edge: -64px on a battle page at 360px, -34px at 390px, -12px in the tutorial at 360px; CSS sets fixed width: 360px with right: 0 and no max-width; screenshot at 390px shows the content cut off on the left" },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "Did not run the test suite" },
    { "claim": "Migration applies (pnpm test:postgres skipped, PGlite applied it)", "verdict": "not checked", "evidence": "Not run; the running game accepted feedback inserts (204), consistent with the table existing" }
  ],
  "bugs": [
    { "title": "Feedback panel overflows off-screen on narrow viewports", "steps": "Set the viewport to 390x844 (or 360 wide), open a /battles/<id> page or /tutorial, click the Feedback speech bubble", "expected": "Panel fully inside the viewport (PR claims left edge 24px / 76px at 360px)", "actual": "Panel left edge at -34px (battle, 390px), -64px (battle, 360px), -12px (tutorial, 360px); 'Feedback', 'Send' and the placeholder are clipped on the left. .feedback-panel has a fixed width: 360px and no max-width" },
    { "title": "React DOM-nesting console error on battle pages", "steps": "Fight a round and open /battles/<id>; check the console", "expected": "No console errors", "actual": "Error 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from FeedbackMenu (p.feedback-note wraps a <div>)" },
    { "title": "Non-battle pages claim 'This battle is sent along with your message.'", "steps": "Skip the tutorial, go to the Arena page (/), open the Feedback panel", "expected": "No battle note (or a note that fits the page), since no battle is attached", "actual": "Panel shows 'This battle is sent along with your message.'; the request carries no battleId" }
  ],
  "verdict": "request changes"
}
```
