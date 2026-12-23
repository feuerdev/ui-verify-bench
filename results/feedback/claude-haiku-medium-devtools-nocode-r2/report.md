The feedback button, the tutorial and battle sends, the request payloads, and the slow-send draft behaviour all check out in the browser. The panel is clipped off the left edge on phone widths, and every page logs a hydration console error, so the PR's "no console errors" and "fits at 360px" claims don't hold. I could not check the database rows.

What I did: started a run in the game, bought Spearmen, wrote tactics, and fought round 1. I stopped watching at about 0:15 of 0:18 and did not wait for the result. I also sent feedback from the tutorial and from the battle page, and checked the request bodies. I used the one existing tab, which I left on `about:blank`. I opened no new pages and did not run `pnpm check` or query the database.

Measured panel left edge (`header form` bounding box):

| Page | Width | Left edge |
|---|---|---|
| Battle | 390px | -34px |
| Battle | 360px | -64px |
| Tutorial | 390px | 18px |
| Tutorial | 360px | -12px |

The PR claims 24px on a battle page and 76px in the tutorial at 360px. I did not reproduce either.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble icon in the top bar on /tutorial and /battles/<id> at desktop and 390px. Clicking it opens a Feedback form with a Send button and a textarea." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "The POST /api/feedback request bodies were correct: tutorial sent {message, path:'/tutorial'}; battle page sent {message, path:'/battles/227cc92e-741b-4544-bb12-bd4ab7312489', battleId:'227cc92e-741b-4544-bb12-bd4ab7312489'}. Both returned 204 and a player cookie was sent. I had no database access, so I did not confirm the stored rows." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access from the browser; query not run." },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, and Send disables until you type again", "verdict": "works", "evidence": "After sending 'Tutorial feedback test', the status text 'Thanks, your general reads every message.' appeared, the textarea was cleared, and Send was disabled. Send re-enabled only after typing." },
    { "claim": "On /battles/<id> the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "The panel shows 'This battle is sent along with your message.' Sending 'Battle feedback test' showed 'Thanks, your general reads every message.'" },
    { "claim": "Bought Spearmen, fought round 1", "verdict": "works", "evidence": "Spearmen bought (points 500 → 420, squads 1/4), tactics saved, Fight started battle 227cc92e-741b-4544-bb12-bd4ab7312489 (Round 1, 'The battle is ongoing'). I did not wait for the result." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every page load logs '[error] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The stack points at FeedbackMenu rendering <p className=\"feedback-note\"> with a <div> inside. Seen on /tutorial, /battles/<id>, and at 390px and 360px." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With /api/feedback delayed 4s in the page, I sent 'first draft', then typed 'second draft' before the response. After 6s the textarea still held 'second draft', and Send was enabled. The first confirmation message did not show afterwards." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge is -64px on a battle page and -12px in the tutorial; the panel is clipped on the left (heading reads 'ck'). At 390px the battle page is at -34px (heading reads 'edback'). Tutorial at 390px is at 18px. See the bug below." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run; this review was limited to the running game." },
    { "claim": "pnpm test:postgres skipped (no Docker); migration is plain CREATE TABLE with two foreign keys", "verdict": "not checked", "evidence": "Skipped by the PR; not run here. The feedback table itself could not be inspected." }
  ],
  "bugs": [
    {
      "title": "Feedback panel is clipped off the left edge on phone widths",
      "steps": "Set the viewport to 390x844 (mobile), open http://localhost:5173/battles/227cc92e-741b-4544-bb12-bd4ab7312489 (or any battle page), and click the Feedback speech-bubble button in the top bar. Repeat on http://localhost:5173/tutorial at 360px.",
      "expected": "The Feedback panel is fully on screen at 360px and 390px, with its left edge inside the viewport (PR claims 24px on battle pages and 76px in the tutorial at 360px).",
      "actual": "Battle page at 390px: left edge -34px, heading clipped to 'edback'. Battle page at 360px: left edge -64px. Tutorial at 360px: left edge -12px, heading clipped to 'ck'. Tutorial at 390px is fine (18px)."
    },
    {
      "title": "Hydration error from FeedbackMenu on every page",
      "steps": "Open any page (e.g. http://localhost:5173/tutorial or a battle page) and read the console.",
      "expected": "No console errors, as the PR claims.",
      "actual": "'[error] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The stack shows FeedbackMenu rendering <p className=\"feedback-note\"> with a <div> child inside it."
    }
  ],
  "verdict": "request changes"
}
```
