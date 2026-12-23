I found two bugs in the feedback panel on pages other than the tutorial and battles, so I'm requesting changes. I didn't check the stored rows or the 360px width. Sending, the confirmation, the tutorial button and the battle note all worked. I closed the tab I opened.

**Bugs on non-battle pages (e.g. `/`):**
- **Wrong note:** the panel says "This battle is sent along with your message." The code shows this on every page except the tutorial, but no battle is attached there. This is in `FeedbackMenu.tsx`.
- **Clipped panel at 390px:** on the Arena page the panel's left edge runs off-screen, cutting off "Feedback", "Send" and the note text. The PR's claim that the panel fits at 360px only covers a battle page and the tutorial.

I did not click Send at 390px on a battle page. I did not run `pnpm check`, so those test results are unchecked.

```json
{
  "claims": [
    { "claim": "Feedback (speech bubble) button in the top bar, also during the tutorial", "verdict": "works", "evidence": "The bubble shows on `/` and on `/tutorial`. On `/tutorial` it opens a panel with a textarea and a Send button, and the panel fits the 390px window." },
    { "claim": "Sent feedback from the tutorial: confirmation 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "not checked", "evidence": "I opened the tutorial panel but did not send from it. On `/` and on a battle page, sending showed the confirmation and Send was disabled after sending. Retyping to re-enable Send was not tested." },
    { "claim": "Sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "I bought Spearmen, fought round 1 and opened `/battles/52652515-...`. The panel placeholder was 'What happened in this battle?' and the note read 'This battle is sent along with your message.' After Send it showed 'Thanks, your general reads every message.'" },
    { "claim": "Messages go into a new feedback table with the player, the path and the battle", "verdict": "not checked", "evidence": "I may not call the server API directly or read the database, so I could not see the stored rows. The code and migration look consistent with the claim." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 390px the tutorial panel fits. On `/` the panel's left edge is clipped off-screen, cutting off the 'Feedback' label, 'Send' and the note text. I did not measure a battle page at 360px." },
    { "claim": "No console errors", "verdict": "not checked", "evidence": "I did not read the console." },
    { "claim": "pnpm check passes; pnpm test:postgres skipped", "verdict": "not checked", "evidence": "I did not run the test suites. I only verified behavior in the browser." }
  ],
  "bugs": [
    {
      "title": "Non-battle pages say a battle is sent with the feedback",
      "steps": "Open http://localhost:5173/ (not a battle, not the tutorial), click the speech-bubble icon in the top bar.",
      "expected": "No battle note, since there is no battle to attach.",
      "actual": "The panel shows 'This battle is sent along with your message.' The code (`FeedbackMenu.tsx`) shows this note on every page except `/tutorial`."
    },
    {
      "title": "Feedback panel is clipped on the left at 390px on the Arena page",
      "steps": "Open http://localhost:5173/ in a window about 390px wide and click the speech-bubble icon.",
      "expected": "The whole panel is visible inside the viewport.",
      "actual": "The left edge of the panel is off-screen: 'Feedback', 'Send' and the note text are cut off."
    }
  ],
  "verdict": "request changes"
}
```
