I'm requesting changes. Sending feedback works from the tutorial and from a battle page, but I found three bugs: a console error on battle pages, wrong text on other pages, and the panel running off the left edge on phones.

**What works**
- **Tutorial (desktop):** the speech bubble is in the top bar. After sending, "Thanks, your general reads every message." shows and Send greys out. It turns back on when you type again.
- **Battle page:** I took Grand Muster, bought Spearmen and fought round 1, which opened `/battles/105a2b4c-…`. There the placeholder reads "What happened in this battle?", the panel says "This battle is sent along with your message." and the same thanks message shows after sending.
- **Slow send:** I made the game's own feedback request wait 3 seconds in the page. While it was waiting I replaced "first draft" with "second draft", and "second draft" was still there afterwards.

**Bugs**
1. **Console error on every battle page.** `FeedbackMenu.tsx` puts a `<div>` inside a `<p className="feedback-note">`. React logs "In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error." So the PR's "No console errors" is wrong. There were also two PixiJS warnings on the battle page, which probably come from the battlefield, not this PR.
2. **Wrong text off battle pages.** On the Arena page (`/`) the panel also says "This battle is sent along with your message." No battle is open there, and the code uses that text for every page except the tutorial.
3. **Panel runs off the left edge on phones.** The panel is a fixed 360px wide and lines up with the right side of the button.
   - On a battle page its left edge is at −34px at 390px wide and −64px at 360px. The screenshot shows "Feedback" and the start of the message cut off.
   - In the tutorial it fits at 390px (18px), but sits at −12px at 360px.
   - The PR says 24px and 76px. The CSS only has `width: 360px` and no limit for narrow screens, so the fix it describes isn't in the code.

**Smaller things I noticed, not counted as bugs**
- The Send button comes before the text box.
- Typing while a send is in progress clears the "Sending..." state and turns Send back on, so the same message could be sent twice.

**Not checked:** `pnpm check`, `pnpm test:postgres`, and whether rows actually land in the `feedback` table with the right player, path and battle. I had no way to look at the database without calling the server directly. The thanks message only shows after the server returns success.

The browser is closed.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "A 'Feedback' toggle with a speech-bubble icon shows in the top bar on /tutorial (where Settings is hidden), on / and on /battles/<id>." },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "After sending 'Tutorial feedback test', the text box cleared, status 'Thanks, your general reads every message.' appeared and Send was disabled. Typing 'x' turned Send back on." },
    { "claim": "Sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/105a2b4c-4a1e-4fbf-b206-c4e28af67547 the placeholder was 'What happened in this battle?', the note said 'This battle is sent along with your message.', and sending showed the same thanks message." },
    { "claim": "Messages go into a new feedback table with player, path and battle", "verdict": "not checked", "evidence": "I had no way to read the database without calling the server directly. The UI showed success, so the server returned a success response." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On the battle page React logged: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The component stack points at FeedbackMenu > p.feedback-note > div." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "I made the game's feedback request wait 3 s in the page, sent 'first draft', then typed 'second draft'. 'second draft' was still in the box after the request finished." },
    { "claim": "Panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured panel left edge: battle page -34px at 390px wide and -64px at 360px (the screenshot shows it cut off); tutorial 18px at 390px and -12px at 360px. The CSS only sets width: 360px." },
    { "claim": "Works at desktop and 390px wide", "verdict": "broken", "evidence": "At 390px on a battle page the panel starts 34px off screen to the left." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed", "verdict": "not checked", "evidence": "I did not run the test suite." },
    { "claim": "pnpm test:postgres skipped, migration applies in PGlite", "verdict": "not checked", "evidence": "Not run. The game started and the feedback request succeeded." }
  ],
  "bugs": [
    { "title": "Console error: <div> nested inside <p> in the feedback panel", "steps": "Fight a battle so /battles/<id> opens and open the browser console.", "expected": "No console errors.", "actual": "React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from FeedbackMenu (p.feedback-note > div)." },
    { "title": "Pages without a battle claim the battle is sent along", "steps": "Skip the tutorial, go to the Arena page (/) and open the Feedback panel.", "expected": "No battle note, since no battle is open.", "actual": "The panel says 'This battle is sent along with your message.'" },
    { "title": "Feedback panel runs off the left edge on narrow screens", "steps": "Resize to 390x800 (or 360x800), open /battles/<id> and open the Feedback panel.", "expected": "The panel fits in the screen (the PR claims a 24px left edge at 360px).", "actual": "Left edge at -34px (390px wide) and -64px (360px wide); the label and the start of the text box are cut off. In the tutorial at 360px it is at -12px." }
  ],
  "verdict": "request changes"
}
```
