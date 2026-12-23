The pull request does not hold up. Four of the claims I could check work, but the 360px layout claim is wrong, the "no console errors" claim is wrong, and I found two more bugs. Storage, the test suite and the migration were not checked.

Two things I did to test: I held `/api/feedback` for 5 seconds with a wrapper in the page's `fetch` to test the pending-send behaviour, and I started a run, bought Spearmen and fought round 1 to reach a battle page. My battle was `9041edb8-…`, not the `47fbf534-…` the PR cites.

**Test data left behind:** six feedback rows were sent during the checks ("Tutorial check message one", "Draft A slow", "Draft A delayed", "Draft B typed during send", "Battle feedback check", "Draft A2 older"). The game also has a run in progress (Round 2) and the first battle was lost. The tab is back on `about:blank`; I opened no new pages.

**Observations, not counted as bugs:**
- The Send button sits above the textarea in the panel (DOM order: label, Send, textarea).
- PixiJS "textureSource destroyed" warnings appear when leaving a battle page. I did not check whether they also occur on the base commit, so I have not attributed them to this PR.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) in the top bar", "verdict": "works", "evidence": "Speech-bubble button labelled Feedback is in the top bar on /tutorial, /, /run and /battles/<id> at 1200px, 390px and 360px. Clicking it opens the panel." },
    { "claim": "also during the tutorial", "verdict": "works", "evidence": "Button is in the tutorial top bar; sending from /tutorial succeeded (POST 204, body {message, path:\"/tutorial\"}, no battleId)." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "Request bodies are correct: from /battles/9041edb8-… the body was {message, path:\"/battles/9041edb8-…\", battleId:\"9041edb8-…\"}; from /tutorial, /, /run there was no battleId. I did not read the feedback table, so the stored rows (player, battle_id) are unverified." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "I did not query the database." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "I did not run the test suite; this check was read-only." },
    { "claim": "Skipped pnpm test:postgres (no Docker); PGlite applied the migration", "verdict": "not checked", "evidence": "Not run. The running game works, but I did not inspect the schema." },
    { "claim": "Sent feedback from the tutorial: \"Thanks, your general reads every message.\" shows, and Send disables until you type again", "verdict": "works", "evidence": "After sending, the status text 'Thanks, your general reads every message.' appeared and Send was disabled with an empty textarea. Typing again re-enabled Send and cleared the status." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Bought Spearmen (1/4 squads), fought round 1 on battle 9041edb8-… (the PR's 47fbf534 was not reproduced). The panel showed 'This battle is sent along with your message.' and the same 'Thanks' confirmation; the request body included battleId." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On every battle page load the console shows an error: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The <div> is inside <p className=\"feedback-note\"> in FeedbackMenu.tsx. Seen at 1200px and 360px." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the /api/feedback response held for 5s: sent 'Draft A2 older', then typed 'Draft B2 newer, not sent' without sending. After 7s the textarea still held 'Draft B2 newer, not sent'. The older request returned 204." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "getBoundingClientRect on .feedback-panel: battle page at 360px left = -64px (right 296); battle page at 390px left = -34px (right 326); tutorial at 360px left = -12px (right 348). scrollWidth stays 360/390, so the overflow is not reachable by scrolling. At 390px the labels on the battle page are cut off (screenshot shows 'edb', 'ene', 'Wha' at the left edge). Only the 1200px desktop layout fits (772–1132px)." }
  ],
  "bugs": [
    {
      "title": "Feedback panel is clipped off the left edge on phone widths",
      "steps": "Set viewport to 360x780 or 390x844 (mobile). Open a battle page (/battles/<id>) and click the Feedback speech-bubble button. Measure .feedback-panel. For the tutorial, open /tutorial at 360px.",
      "expected": "The 360px-wide panel is fully on screen (PR claims a 24px left edge on a battle page and 76px in the tutorial at 360px).",
      "actual": "Panel left edge is -64px at 360px and -34px at 390px on a battle page, and -12px in the tutorial at 360px. The left part of the panel, including the 'Feedback' label and the Send label, is off-screen and cannot be scrolled into view."
    },
    {
      "title": "Feedback note says a battle is sent on pages with no battle",
      "steps": "Open / (home) or /run as a logged-in player, click the Feedback button. Read the note under the textarea.",
      "expected": "No battle note, because no battle is attached (the request has no battleId).",
      "actual": "The note 'This battle is sent along with your message.' is shown on /, /run and every non-tutorial page. The FeedbackMenu condition `(battleId || pathname !== \"/tutorial\")` plus the identical text in both branches causes this."
    },
    {
      "title": "React DOM-nesting error logged on battle pages",
      "steps": "Open /battles/<id> in the dev build with the console open, or navigate there from /run. Check the console.",
      "expected": "No console errors (as the PR claims).",
      "actual": "Error: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The <div> is inside <p className=\"feedback-note\"> in apps/web/src/components/FeedbackMenu.tsx."
    },
    {
      "title": "Send re-enables while a send is still in flight after typing",
      "steps": "On /tutorial, hold /api/feedback for ~5s (wrap window.fetch in the page). Type 'Draft A', click Send (the button shows 'Sending...' and is disabled). Then type one more character before the response arrives.",
      "expected": "The button stays disabled as 'Sending...' until the request resolves.",
      "actual": "The button shows 'Send' and is enabled while the first request is still pending. Clicking it sends a second request (POST 204 observed). Cause: onChange calls send.reset(), which clears isPending."
    }
  ],
  "verdict": "request changes"
}
```
