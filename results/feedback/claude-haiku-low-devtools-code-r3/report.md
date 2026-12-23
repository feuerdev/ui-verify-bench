I checked the PR in the running game on the tutorial, a run's Round 1 battle page, and a 390px mobile viewport. Three things are broken: the battle note also appears on pages with no battle, a hydration console error fires on every page load, and the panel overflows the left edge of the screen at 390px. I did not query the `feedback` table, and I did not run `pnpm check` or the Postgres tests.

- **Tutorial send:** the POST returned 204, "Thanks, your general reads every message." appeared, the textarea cleared, and Send was disabled.
- **Battle send:** the request body was `{"message":"Battle feedback check","path":"/battles/557531a0-…","battleId":"557531a0-…"}` with a 204 response, and the same confirmation appeared.
- **Console:** React logs a hydration error on each page with the panel, because `<div>` is nested inside `<p class="feedback-note">` in `FeedbackMenu.tsx`.
- **Mobile:** at 390px the panel's bounding box starts at x = -34 on the battle page. The screenshot shows its left side cut off. I did not measure at 360px, so the PR's "left edge at 24px" figure is not confirmed.
- **Tab state:** I used the single existing tab and navigated it. I opened no new pages, and I reset the viewport emulation at the end.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) sits in the top bar", "verdict": "works", "evidence": "Top bar shows a 'Feedback' disclosure with a speech-bubble icon on /tutorial, /, /run and the battle page." },
    { "claim": "The feedback button is also available during the tutorial", "verdict": "works", "evidence": "On /tutorial the Feedback disclosure opens a form with a textarea and a Send button." },
    { "claim": "Messages are stored in a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "The client POST to /api/feedback sent message, path and battleId correctly (204 response). I did not read the feedback table, so the stored player, path and battle_id values are unverified." },
    { "claim": "Sending from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "After Send the status text read 'Thanks, your general reads every message.', the textarea was empty and the Send button was disabled. I did not separately re-test typing to re-enable it." },
    { "claim": "On a battle page the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "On /battles/557531a0-… the panel shows 'This battle is sent along with your message.' Sending showed the same thank-you text and the request carried battleId." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Each page that renders the panel logs '[error] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The stack points at <p className=\"feedback-note\"> containing <div>." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At a 390px mobile viewport on the battle page, the panel's getBoundingClientRect() gives left = -34, right = 326, width = 360. The screenshot shows the panel's left edge cut off by the viewport. I did not test 360px or the tutorial position." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "I did not test a delayed request with a second draft typed in between." },
    { "claim": "Web tests 119 passed after the fix; pnpm check passes", "verdict": "not checked", "evidence": "I did not run the test or lint commands." },
    { "claim": "The migration applies to Postgres (pnpm test:postgres)", "verdict": "not checked", "evidence": "I only read the migration SQL in the diff. I did not run it against Postgres." }
  ],
  "bugs": [
    {
      "title": "Feedback panel says a battle is sent when no battle is open",
      "steps": "Open http://localhost:5173/ (or /run). Click the Feedback disclosure in the top bar.",
      "expected": "No note about a battle, because the message is not tied to a battle on this page.",
      "actual": "The panel shows 'This battle is sent along with your message.' The condition in FeedbackMenu.tsx is `(battleId || pathname !== \"/tutorial\")`, so the note appears on every non-tutorial page, including ones with no battle."
    },
    {
      "title": "Invalid HTML nesting logs a hydration error on every page with the feedback panel",
      "steps": "Load any page, e.g. http://localhost:5173/tutorial or /battles/<id>, and read the console (list_console_messages).",
      "expected": "No console errors.",
      "actual": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The cause is `<p className=\"feedback-note\">` wrapping a `<div>` in FeedbackMenu.tsx (the battle branch of the note)."
    },
    {
      "title": "Feedback panel runs off the left edge of a 390px viewport on the battle page",
      "steps": "Set the viewport to 390x844 (mobile). Open /battles/<id> and open the Feedback disclosure in the top bar (the battle-result overlay may need to be dismissed first, or the panel opened via the details element).",
      "expected": "The panel fits on screen, with its left edge at about 24px as the PR claims for 360px.",
      "actual": "The panel's bounding rect is left = -34, right = 326, width = 360. The left part of the panel is clipped by the viewport."
    }
  ],
  "verdict": "request changes"
}
```
