I found one bug, and I checked only part of the PR in the browser. I didn't send any feedback, and I didn't test the tutorial or a battle page. The bug is enough to request changes.

**Bug:** On the Arena page (`/`), the feedback panel says "This battle is sent along with your message." No battle is attached there. The cause is in `apps/web/src/components/FeedbackMenu.tsx`. The note's condition is `battleId || pathname !== "/tutorial"`, so it shows on every non-tutorial page. Its fallback text is the battle wording. The note is also a `<div>` inside a `<p>`, which is invalid HTML.

**Checked:**
- The speech-bubble button is in the top bar on the Arena page.
- The panel opens with a Feedback label, a Send button and a textarea.
- I did this at a narrow window of about 500px, not at 390px or desktop width.

**Not checked in the game:**
- The tutorial flow, the thank-you message, and Send disabling until you type again.
- Sending from a battle page.
- The slow-send draft fix.
- The 360px layout.
- Console errors.
- The `pnpm check` and Postgres claims.

I read the diff for the server route and migration but didn't run them.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "not checked", "evidence": "The button is visible in the top bar on the Arena page. I did not open the tutorial." },
    { "claim": "Sent feedback from the tutorial: thanks message shows, Send disables until you type again", "verdict": "not checked", "evidence": "I did not send any feedback or visit the tutorial." },
    { "claim": "On /battles/<id> the panel says the battle is sent along, same confirmation", "verdict": "not checked", "evidence": "I did not open a battle page. I only saw the note on the Arena page, where it is wrong." },
    { "claim": "Messages are stored with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "I did not send anything and did not query the database. The route and schema in the diff look consistent with the claim." },
    { "claim": "Panel fits at 390px/360px; a slow send does not wipe a newer draft; no console errors; pnpm check and tests pass", "verdict": "not checked", "evidence": "I did not test these." }
  ],
  "bugs": [
    {
      "title": "Feedback panel says a battle is sent along on non-battle pages",
      "steps": "Open http://localhost:5173/ (the Arena page). Click the speech-bubble feedback button in the top bar.",
      "expected": "No battle note on the Arena page. It should appear only on /battles/<id>.",
      "actual": "The panel shows 'This battle is sent along with your message.' even though no battle is attached. The cause is the condition `battleId || pathname !== \"/tutorial\"` in FeedbackMenu.tsx, which shows the battle wording on every non-tutorial page."
    }
  ],
  "verdict": "request changes"
}
```
