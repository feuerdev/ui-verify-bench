I verified the PR in the running game. The send path works, but the panel is clipped at 360px and the console shows an error, so I'm requesting changes.

- **Works:** the feedback button shows in the top bar on the tutorial and battle pages. On the tutorial, a send shows "Thanks, your general reads every message.", Send disables until you type again, and typing again clears the confirmation. On `/battles/402d5079-…` a send posts `POST /api/feedback` (204) with `path` and `battleId` in the body. The panel shows "This battle is sent along with your message." and the same confirmation appears.
- **Broken:** at 360px the open panel is clipped off the left edge. On the battle page its left edge is at -64px, and in the tutorial at -12px. The PR says 24px and 76px. A screenshot of the tutorial shows the "Feedback" label touching the screen edge.
- **Broken:** the battle page logs a hydration error, "In HTML, <div> cannot be a descendant of <p>", from `.feedback-note`. The PR says no console errors.
- **Not checked:** the database row and the `SELECT` query (I did not query the database directly), `pnpm check` and the test suites, the slow-send draft behaviour, the 390px width specifically, and the migration on Postgres.

Pages: I only navigated the pre-existing tab (`about:blank`, now on `/`, `/tutorial`, and the battle page); I opened no new pages. The tab is still open. Its viewport is set to desktop again.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble 'Feedback' disclosure is in the banner on /tutorial, /, and /battles/402d5079-…; the panel opens with a textarea and Send button." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "The client request on /battles/402d5079-… was POST /api/feedback (204) with body {message, path:'/battles/402d5079-…', battleId:'402d5079-…'}. I did not query the feedback table, so the stored row (player, path, battle_id) is unverified." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "Not run; no database access used." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "Test and lint commands were not run in this session." },
    { "claim": "Tutorial: sent feedback shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "After Send on /tutorial the status 'Thanks, your general reads every message.' appeared and Send was disabled. Typing a new draft re-enabled Send and removed the confirmation." },
    { "claim": "Battle page: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/402d5079-… the panel shows 'This battle is sent along with your message.' and after Send the status 'Thanks, your general reads every message.' appeared." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On the battle page: '[error] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The stack points at <p className=\"feedback-note\"> containing a <div>. The same error appears on the tutorial page after resizing." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "Not tested; I did not have a way to delay the request in this session." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px wide with the panel open: battle page panel left = -64px, right = 296px; tutorial panel left = -12px, right = 348px. Screenshots show the panel cut off at the left edge in both." },
    { "claim": "Feedback works at 390px wide (desktop and 390px checked in the game)", "verdict": "not checked", "evidence": "I checked 360px and 1200px, not 390px. At 1200px the closed panel sits inside the viewport (left 824, right 1184)." }
  ],
  "bugs": [
    {
      "title": "Feedback panel is clipped off the left edge at 360px",
      "steps": "Set the viewport to 360x780 (mobile). Open /battles/<any id> or /tutorial, then click the Feedback speech-bubble in the top bar.",
      "expected": "The panel fits within the viewport: left edge at about 24px on a battle page and 76px in the tutorial (per the PR).",
      "actual": "Panel left edge is -64px on a battle page and -12px in the tutorial. Its left side is cut off; the 'Feedback' label sits at the screen edge."
    },
    {
      "title": "Hydration error from <div> inside <p> in the feedback note",
      "steps": "Open any /battles/<id> page (or /tutorial after a resize) and open the Feedback panel.",
      "expected": "No console errors, as the PR claims.",
      "actual": "Console logs: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The offending element is <p className=\"feedback-note\"> wrapping a <div> in FeedbackMenu.tsx."
    }
  ],
  "verdict": "request changes"
}
```
