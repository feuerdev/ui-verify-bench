I found a bug, so I'm requesting changes. I only checked the feedback panel on the arena page, and the code shows how the bug happens. I did not send any feedback or open a battle or tutorial page, so I didn't verify the other claims. I closed the tab I opened.

**Bug:** On `/` (the arena page), the feedback panel says "This battle is sent along with your message." No battle is sent there. In `FeedbackMenu.tsx`, the note shows when `battleId || pathname !== "/tutorial"`. Its fallback text is the same battle sentence, so every non-tutorial page without a battle gets the wrong note.

Two smaller code issues:
- The note puts a `<div>` inside a `<p>`, which is invalid HTML.
- The server silently drops a `battleId` that isn't the player's own.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "not checked", "evidence": "I saw the button in the top bar on the arena page. I did not open the tutorial." },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "not checked", "evidence": "I did not send any feedback or open the tutorial." },
    { "claim": "On a battle page the panel says the battle is sent along, with the same confirmation", "verdict": "not checked", "evidence": "I did not open a battle page. The code shows the right note there, but the note is wrong on other pages (see bugs)." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "I read the diff, which looks consistent with this. I could not query the database." },
    { "claim": "The panel fits at 360px and 390px wide", "verdict": "not checked", "evidence": "I only saw the panel in the browser's default narrow window, where it fit." },
    { "claim": "pnpm check, server tests and web tests pass", "verdict": "not checked", "evidence": "I did not run them." }
  ],
  "bugs": [
    {
      "title": "Feedback panel claims a battle is sent on non-battle pages",
      "steps": "Open http://localhost:5173/ (arena). Click the speech-bubble feedback button in the top bar.",
      "expected": "No battle note, as in the tutorial, since no battle is attached on this page.",
      "actual": "The panel shows 'This battle is sent along with your message.' on the arena page, where no battle is sent."
    }
  ],
  "verdict": "request changes"
}
```
