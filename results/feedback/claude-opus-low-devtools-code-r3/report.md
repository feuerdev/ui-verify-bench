I found two bugs, so I'm requesting changes. Sending feedback from the tutorial works, but the feedback panel says "This battle is sent along" on pages that have no battle. On battle pages, the same notice puts invalid HTML on the page, and React logs a console error for it.

**What I checked**
- **Tutorial:** the speech-bubble button shows in the top bar. I sent a message and got "Thanks, your general reads every message.", and Send was disabled afterwards.
- **`/rooms`:** the panel says "This battle is sent along with your message." even though no battle is open. In `FeedbackMenu.tsx`, the condition `battleId || pathname !== "/tutorial"` shows that note on every page except the tutorial, and the non-battle branch uses the same battle wording.
- **Battle pages:** on `/battles/<id>`, the note is a `<div>` inside a `<p>`. React logs "In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error." So the "No console errors" claim is false.

**What I didn't check**
- I opened a battle page with a made-up id instead of fighting a real battle. So I didn't see the feedback stored with a battle, or the confirmation on a real battle page.
- I didn't run `pnpm check` or `pnpm test:postgres`, didn't test at 390px or 360px, and didn't test the slow-send fix.
- I couldn't query the `feedback` table, so I haven't confirmed that the tutorial message was saved.

I closed the page I opened.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "The Feedback button is in the top bar on /tutorial, /rooms and /battles/<id>." },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "After sending on /tutorial the panel showed 'Thanks, your general reads every message.' and Send was disabled." },
    { "claim": "On /battles/<id> the panel says the battle is sent along, same confirmation", "verdict": "not checked", "evidence": "I only opened a made-up battle id. The note text shows there, but the markup is invalid (see bugs). I did not send feedback from a real battle or see the confirmation there." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On /battles/<id>, React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The stack points to FeedbackMenu, p.feedback-note > div." },
    { "claim": "Messages stored in feedback table with player, path and battle", "verdict": "not checked", "evidence": "I had no database access, so I did not see any saved rows." },
    { "claim": "pnpm check passes (lint, typecheck, 81 server tests, 119 engine and web tests)", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "I did not test it. The code only clears the draft if it still equals the message that was sent." },
    { "claim": "Panel fits at 360px and 390px wide", "verdict": "not checked", "evidence": "I did not test narrow screens. At desktop width in the tutorial, the panel's left edge was at 824px." },
    { "claim": "pnpm test:postgres skipped, migration applied by PGlite", "verdict": "not checked", "evidence": "The PR itself says this was skipped, and I did not run it either." }
  ],
  "bugs": [
    { "title": "Note says 'This battle is sent along' on pages with no battle", "steps": "Skip the tutorial, open /rooms, then open the Feedback panel.", "expected": "No battle note, or a neutral note, because no battle is open.", "actual": "The panel shows 'This battle is sent along with your message.' The condition `battleId || pathname !== '/tutorial'` shows the note on every page except the tutorial, and both branches use the battle wording." },
    { "title": "Invalid <div> inside <p> in the feedback note causes a React console error", "steps": "Open any /battles/<id> page and check the console.", "expected": "No console errors.", "actual": "React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from FeedbackMenu." }
  ],
  "verdict": "request changes"
}
```
