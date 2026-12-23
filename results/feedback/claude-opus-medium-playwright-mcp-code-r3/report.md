I'm requesting changes: sending feedback works, but three of the PR's claims don't hold up in the running game.

**What works**
- **Tutorial:** sending showed "Thanks, your general reads every message." and Send went back to disabled.
- **Battle page:** on `/battles/aeac6416-…` (after buying Spearmen and fighting round 1) the panel says "This battle is sent along with your message." Sending returned 204 with the same confirmation. The request body had both `path` and `battleId` set to that battle.
- **Slow send:** I delayed the request by 2.5s. Send showed "Sending...", I typed "second draft" meanwhile, and that draft was still there after the reply came back.

**Bugs**
1. **Wrong note on pages without a battle.** On the arena home page `/` the panel says "This battle is sent along with your message." In `FeedbackMenu.tsx` the non-battle branch prints the same battle text, so this shows on every page except the tutorial.
2. **Console error on battle pages.** The battle-page note puts a `<div>` inside a `<p>`. React logs: "In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error." The stack points at `FeedbackMenu > form > p.feedback-note > div`. The tutorial and home pages had no console errors. The battle page also had two PixiJS texture warnings; I don't think they come from this PR.
3. **Panel runs off the left edge on narrow screens.** The panel is a fixed 360px wide and lines up with the right edge of the speech-bubble button:

   | Page | Left edge at 390px wide | Left edge at 360px wide |
   |---|---|---|
   | Battle | −34px | −64px |
   | Home | −34px | −64px |
   | Tutorial | 18px | −12px |

   The screenshot at 390px shows "Feedback", "Send" and the placeholder cut off on the left. The PR says 24px on a battle page and 76px in the tutorial at 360px; that's not what I measured.

**One more thing (not counted as a bug):** when a battle ends, the Defeat dialog opens over everything. An open feedback panel stays visible beside it but you can't type in it until the dialog is closed.

**Not checked**
- `pnpm check` and the test counts: I didn't run them.
- `pnpm test:postgres`: also skipped in the PR.
- The `feedback` table rows: I had no way to query the database. I only saw 204 responses and the request bodies.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble 'Feedback' summary present in the top bar on /tutorial, /, /run and /battles/<id>; Settings is hidden in the tutorial." },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "works", "evidence": "After sending on /tutorial the status text appeared and Send was disabled with an empty textarea; POST /api/feedback returned 204." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/aeac6416-... the note read 'This battle is sent along with your message.'; the request body included path and battleId; 204 and the confirmation text appeared." },
    { "claim": "Messages go into a feedback table with player, path and battle on /battles/<id>", "verdict": "not checked", "evidence": "I could not query the database. Only saw 204 responses and correct request bodies (path, battleId)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On the battle page React logs the error 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' with a stack through FeedbackMenu > p.feedback-note > div." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "Delayed /api/feedback by 2.5s, sent 'first draft', typed 'second draft' while Send showed 'Sending...'; after the reply the textarea still held 'second draft'." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured panel left edge: battle page -64px at 360px and -34px at 390px; home the same; tutorial -12px at 360px. Screenshot at 390px shows the panel cut off on the left." },
    { "claim": "Tested at desktop and 390px wide", "verdict": "broken", "evidence": "At 390px on the battle and home pages the panel starts at -34px and is clipped." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "pnpm test:postgres / migration applies on Postgres", "verdict": "not checked", "evidence": "Skipped in the PR too. Read the migration: CREATE TABLE plus two foreign keys, matching the schema." }
  ],
  "bugs": [
    { "title": "'This battle is sent along' shown on pages without a battle", "steps": "Skip the tutorial, go to / (Arena home), open the Feedback panel in the top bar.", "expected": "No battle note, or a note about the page being sent; no battle is attached.", "actual": "The panel says 'This battle is sent along with your message.' because the non-battle branch in FeedbackMenu.tsx prints the same text; the request has no battleId." },
    { "title": "Invalid <div> inside <p> causes a React console error on battle pages", "steps": "Fight a battle so you land on /battles/<id>, then look at the console.", "expected": "No console errors.", "actual": "React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from p.feedback-note > div in FeedbackMenu." },
    { "title": "Feedback panel runs off the left edge on narrow screens", "steps": "Set the viewport to 390px or 360px wide, open a battle page or /, open the Feedback panel.", "expected": "The whole panel is visible inside the viewport (the PR says left edge at 24px on a battle page, 76px in the tutorial at 360px).", "actual": "The fixed 360px panel lines up with the button's right edge: left edge at -34px (390px) and -64px (360px) on battle and home pages, -12px in the tutorial at 360px; the label, Send button and placeholder are cut off." }
  ],
  "verdict": "request changes"
}
```
