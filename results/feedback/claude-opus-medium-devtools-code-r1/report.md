I'm requesting changes. Sending feedback works on desktop, but I found three bugs: the panel doesn't fit at 390px or 360px, a console error appears on battle pages, and non-battle pages wrongly say a battle is attached.

**What works**
- **Tutorial:** the panel opens and sends `{"message":…,"path":"/tutorial"}` (204). The confirmation "Thanks, your general reads every message." shows, the textarea clears and Send is disabled. Typing whitespace keeps Send disabled; real text enables it again.
- **Battle page:** I bought Spearmen and fought round 1, which led to `/battles/62d6bb60-…`. The panel says "This battle is sent along with your message." The request included `battleId` (204) and the same confirmation showed.
- **Slow send:** with network throttled to Slow 3G, I sent "draft A" and typed "draft B" while it was pending. Eight seconds later "draft B" was still there. An earlier, loosely timed attempt ended with an empty textarea. I couldn't tell whether my input simply landed after the send had finished, so I'm not counting it as a bug.

**Bugs**
1. **The panel is cut off at phone widths.** It is a fixed 360px wide, anchored to the right edge of the feedback button. Measured left edges:

   | Page | 390px wide | 360px wide |
   |---|---|---|
   | Battle page | −34px | −64px |
   | Tutorial | 18px | −12px |

   The PR claims 24px on a battle page and 76px in the tutorial at 360px. On the 390px battle page the screenshot shows the "Feedback" label, Send button and note text cut off on the left.
2. **There is a console error on battle pages.** As soon as `/battles/<id>` renders, React logs "In HTML, <div> cannot be a descendant of <p>", pointing at the `<div>` inside `<p className="feedback-note">` in `FeedbackMenu.tsx`. This contradicts "No console errors".
3. **Pages without a battle say one is attached.** The ternary in `FeedbackMenu.tsx` shows the same sentence in both branches. On the arena home page `/` the panel says "This battle is sent along with your message." even though no `battleId` is sent.

A minor point: the Send button sits above the textarea.

**Not checked:** `pnpm check`, the server, web and engine test counts, `pnpm test:postgres`, and the contents of the `feedback` table. I had no database access and was told not to call the API directly. I only saw the 204 responses.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Feedback disclosure with speech-bubble icon shown in the top bar on /tutorial, /, /run and /battles/<id>; Settings stays hidden in the tutorial as before" },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "POST /api/feedback {message, path:'/tutorial'} returned 204; 'Thanks, your general reads every message.' shown, textarea cleared, Send disabled; whitespace-only keeps it disabled, real text re-enables it" },
    { "claim": "Messages are stored with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "Request bodies carried path and battleId and got 204, but I had no database access to look at the feedback table" },
    { "claim": "On /battles/<id> the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/62d6bb60-… after buying Spearmen and fighting round 1, the panel showed 'This battle is sent along with your message.'; the request included battleId; the confirmation showed" },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On every battle page React logs 'In HTML, <div> cannot be a descendant of <p>' from FeedbackMenu's <p className=\"feedback-note\"><div>" },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With Slow 3G: sent 'draft A', typed 'draft B' while pending; 8s later the textarea still held 'draft B'" },
    { "claim": "Panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured panel left edge: battle page -64px at 360px and -34px at 390px; tutorial -12px at 360px and 18px at 390px. Screenshot at 390px shows the label, Send button and note cut off" },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "Desktop works; at 390px on a battle page the panel overflows the left edge by 34px" },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run; verification was done in the browser only" },
    { "claim": "Migration is plain CREATE TABLE plus two foreign keys and applies on PGlite", "verdict": "not checked", "evidence": "The SQL file matches this description; the app accepted inserts (204), but the table itself wasn't checked and Postgres wasn't run" }
  ],
  "bugs": [
    { "title": "Feedback panel overflows the left edge of the screen at phone widths", "steps": "Set the viewport to 390x844 (or 360x800), open a /battles/<id> page (or /tutorial at 360px) and open the Feedback menu", "expected": "Panel fully visible within the viewport", "actual": "Panel is a fixed 360px wide and right-anchored to the button: left edge at -34px (390px battle page), -64px (360px battle page), -12px (360px tutorial); label, Send and note are cut off" },
    { "title": "Console error: <div> inside <p> in FeedbackMenu on battle pages", "steps": "Fight a battle so /battles/<id> renders and open the console", "expected": "No console errors", "actual": "React error 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' pointing at p.feedback-note > div" },
    { "title": "Non-battle pages say 'This battle is sent along with your message.'", "steps": "Skip the tutorial, go to / (or /run) and open the Feedback menu", "expected": "No battle note (or a note fitting the page), since no battle is attached", "actual": "Panel shows 'This battle is sent along with your message.' while the request carries no battleId; both ternary branches render the same text" }
  ],
  "verdict": "request changes"
}
```
