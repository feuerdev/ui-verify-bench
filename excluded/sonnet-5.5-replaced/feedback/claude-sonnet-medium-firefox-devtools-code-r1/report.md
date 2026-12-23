I found three bugs, so I'm requesting changes. I did not check the postgres tests, `pnpm check`, or the slow-send draft claim. I also could not confirm the database rows, because that needs the server API or direct DB access.

- **Tutorial:** I typed a message and sent it. "Thanks, your general reads every message." showed and Send disabled. I did not retype to confirm Send re-enables.
- **Battle page:** I sent feedback on `/battles/c205c494-…` and the same confirmation showed. The panel says "This battle is sent along with your message."
- **Desktop:** the panel fits.
- **390px:** the panel is cut off on the battle page. Its left edge sits off-screen, so "Feedback", "Send" and the note are clipped.
- **Console:** it has an error: `<div> cannot be a descendant of <p>`, from `FeedbackMenu.tsx` (the battle-page note).
- **Wrong note off battle pages:** on the home page and the run/shop page, the panel also says "This battle is sent along with your message." No battle is attached there. The ternary in `FeedbackMenu.tsx` has the two branches' text swapped. Only the battle-page note should say it.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Button present on the tutorial, home, run and battle pages." },
    { "claim": "Sent feedback from the tutorial: thanks message shows, Send disables until you type again", "verdict": "works", "evidence": "Sent from /tutorial; the thanks message showed and Send was disabled. I did not retype to see it re-enable." },
    { "claim": "On /battles/<id> the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/c205c494-… the panel said \"This battle is sent along with your message.\" and showed the same thanks message after Send." },
    { "claim": "Messages are stored in the feedback table with player, path and battle", "verdict": "not checked", "evidence": "I could not read the database and was not allowed to call the API directly." },
    { "claim": "Panel fits at 360px (left edge at 24px on a battle page)", "verdict": "broken", "evidence": "At 390px on a battle page the panel's left side is clipped off-screen (\"Feedback\" shows as \"edback\", \"Send\" as \"end\")." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "I did not simulate a delayed request." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Console error on a battle page: <div> cannot be a descendant of <p> (hydration error), from FeedbackMenu." },
    { "claim": "pnpm check and the test suites pass", "verdict": "not checked", "evidence": "Not run, since I was only to verify in the running game." }
  ],
  "bugs": [
    {
      "title": "Panel says a battle is sent along on pages with no battle",
      "steps": "Open http://localhost:5173/ (or /run), then click the feedback speech-bubble icon.",
      "expected": "No battle note on pages other than /battles/<id>.",
      "actual": "The panel says \"This battle is sent along with your message.\" even though no battle is attached. The ternary in FeedbackMenu.tsx has its branches swapped."
    },
    {
      "title": "Feedback panel clipped off-screen at 390px on a battle page",
      "steps": "Set the viewport to 390px wide, open a battle at /battles/<id>, click the feedback icon.",
      "expected": "The whole panel is visible within the viewport.",
      "actual": "The left part of the panel is cut off, so the label, the Send button and the note text are partly hidden."
    },
    {
      "title": "Console error: div inside p in the battle note",
      "steps": "Open /battles/<id> and watch the console.",
      "expected": "No console errors.",
      "actual": "React reports \"<div> cannot be a descendant of <p>\" from the feedback-note paragraph in FeedbackMenu."
    }
  ],
  "verdict": "request changes"
}
```
