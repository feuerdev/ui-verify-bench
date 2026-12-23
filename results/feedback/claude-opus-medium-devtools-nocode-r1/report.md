Sending feedback works, but I'm requesting changes because of three bugs. Two of them go against what the PR says: the console is not error-free, and the panel doesn't fit on narrow screens.

**What works**
- **Tutorial (desktop):** sending showed "Thanks, your general reads every message." and Send greyed out. Typing one character turned it back on, and a message of only spaces kept it off. The request sent was `{"message":…, "path":"/tutorial"}` and came back 204.
- **Battle page:** I took the Pike Wall item, bought Spearmen, fought round 1 and got sent to `/battles/266c074d-…`. The panel said "This battle is sent along with your message." Sending showed the same thank-you, and the request included `battleId`.
- **Slow send:** on a throttled connection I sent one draft, then typed a second while it was still sending. The second draft was still there after the send finished. Clicking Send twice quickly made only one request, and the button showed "Sending...".

**Bugs**
1. **Console error on every battle page.** React logs "In HTML, `<div>` cannot be a descendant of `<p>`. This will cause a hydration error." It points at the feedback form's `<p class="feedback-note"><div>…</div></p>` and comes back on each load.
2. **The panel runs off the left edge of the screen on phones.** It is 360px wide, so on a 360px screen it can't fit the 24px margin the PR describes.
   - Tutorial at 360px: left edge at −12px, where the PR says 76px. The "Feedback" label is cut off.
   - Battle page at 360px: left edge at −64px, where the PR says 24px.
   - Battle page at 390px (one of the widths the PR says it tested): left edge at −34px. The label, Send button and note are all cut off.
   - The existing Settings panel fits fine at 390px (218px to 378px).
3. **"This battle is sent along" stays after you leave the battle.** I went from the battle page to `/run` with the Arena link and the note was still showing. The message I sent from there had no `battleId` in it, so the text is wrong and tells the player something untrue.

**Not checked**
- `pnpm check`, `pnpm test:postgres` and the database rows: I wasn't allowed to read code or run the server, so I couldn't query the `feedback` table.
- How the panel handles a failed send. Turning the network off in the browser only made the request wait, and it went through once I turned the network back on, so I never saw an error message.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Feedback toggle with speech-bubble icon in the top bar on /tutorial, /, /run and /battles/<id>" },
    { "claim": "Messages are stored with the player, the path and, on /battles/<id>, the battle", "verdict": "works", "evidence": "POST /api/feedback bodies: {message,path:'/tutorial'} and {message,path:'/battles/266c…',battleId:'266c…'}, both 204 with the player cookie. Database rows themselves not inspected" },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "works", "evidence": "Thank-you status shown, textarea cleared, Send disabled; typing 'x' re-enabled it; spaces only keep it disabled" },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Note 'This battle is sent along with your message.' shown, same thank-you, request included battleId" },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On every /battles/<id> load React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' pointing at FeedbackMenu > p.feedback-note > div" },
    { "claim": "Tested in the game at desktop and 390px wide", "verdict": "broken", "evidence": "Desktop fine and tutorial at 390px fine (left 18px), but on the battle page at 390px the panel's left edge is at -34px and the label, Send button and note are cut off" },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With Slow 3G, sent a draft, typed a second while the request was in flight; second draft still present after the 204. A double click sends only one POST" },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the panel is 360px wide; left edge -12px in the tutorial and -64px on a battle page, content clipped in screenshots" },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run (browser-only verification, no source access)" },
    { "claim": "Migration applies (pnpm test:postgres skipped; PGlite applied it)", "verdict": "not checked", "evidence": "The table accepted inserts (204 responses) in the running game, but the migration and Postgres were not checked" }
  ],
  "bugs": [
    { "title": "Invalid <div> inside <p> in the feedback note causes a console error on battle pages", "steps": "Start a run, buy Spearmen, Fight; watch the console when /battles/<id> loads", "expected": "No console errors", "actual": "React error 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from FeedbackMenu > p.feedback-note > div, on every battle page load" },
    { "title": "Feedback panel runs off the left edge on narrow screens", "steps": "Set viewport to 390px (or 360px), open /battles/<id> (or /tutorial at 360px), click the speech-bubble Feedback button", "expected": "Panel fully on screen (PR: left edge 24px on a battle page, 76px in the tutorial at 360px)", "actual": "Panel is 360px wide and starts off screen: -34px on the battle page at 390px, -64px on the battle page at 360px, -12px in the tutorial at 360px; label, Send button and note are clipped" },
    { "title": "'This battle is sent along' note stays after leaving the battle page", "steps": "On /battles/<id>, click the Arena link to go to /run, open Feedback", "expected": "No battle note on /run, since no battle is attached", "actual": "Note 'This battle is sent along with your message.' still shown, but the sent request is {message, path:'/run'} with no battleId, so the note is wrong" }
  ],
  "verdict": "request changes"
}
```
