The feature works for sending, but the PR's layout and console claims fail, and I found two more bugs. Verdict: request changes.

- **Works:** the top-bar button appears in the tutorial, on home and on battle pages. Sending from the tutorial shows the "Thanks" message and disables Send until you type again. Sending on a battle page shows the same confirmation, with the "sent along" note. A delayed first send does not wipe a newer draft.
- **Broken:** at 360px the panel is pushed off the left edge (the PR says 24px on a battle page and 76px in the tutorial). The battle page also logs a React nesting error, which contradicts "No console errors".
- **Not checked:** I could not read the `feedback` table, so the row contents and the `/battles/<id>` link are unverified. I used my own battle (`627653a8-…`), not the PR's `47fbf534-…`. I did not run `pnpm check` or the Postgres tests.

Browser is closed. The 390px screenshot is at `/private/tmp/claude-501/s/678193919319/scratchpad/battle-390.png`; it shows the Defeat overlay covering most of the page.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Snapshots show a 'Feedback' summary in the banner on /tutorial, / and /run; clicking it opens the form." },
    { "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "works", "evidence": "On /tutorial, filled 'Tutorial test message one', clicked Send: status 'Thanks, your general reads every message.' shown, textarea cleared, Send disabled. Typing 'Second tutorial draft' re-enabled Send and removed the status. No tutorial note was shown." },
    { "claim": "On /battles/<id>, the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "On /battles/627653a8-6998-4502-8d1e-9cbe49b5b25f (round 1 fought with Spearmen, ended in Defeat), the panel showed 'This battle is sent along with your message.' and 'Thanks, your general reads every message.' after sending. Not the PR's battle ID 47fbf534-…; the row itself was not checked." },
    { "claim": "Messages go into a new feedback table with player, path and battle; read with SELECT * FROM feedback", "verdict": "not checked", "evidence": "POST /api/feedback returned 204 for each send (browser request log), but I had no DB access and did not call the API directly, so row contents were not read." },
    { "claim": "Panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured .feedback-panel (width 360px, position absolute): at 360px on a battle page left = -64px (summary right 296px); in the tutorial at 360px left = -12px. At 390px on a battle page left = -34px. Document scrollWidth stayed at the viewport width, but the panel is clipped off the left edge. Desktop 1280px: left 904, right 1264, inside the viewport." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "With the feedback panel open on a battle page, the console logged [ERROR] 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The stack points at <p className=\"feedback-note\"><div> in FeedbackMenu.tsx. PixiJS BindGroup warnings were also logged (not attributable to this PR)." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "Delayed POST /api/feedback by 4s in the browser. Typed 'first draft', clicked Send, then typed 'second draft'. After 6s the textarea still held 'second draft' and Send was enabled. The request completed with 204." },
    { "claim": "Web tests 119 passed; lint and typecheck pass; server tests 81 passed (1 skipped)", "verdict": "not checked", "evidence": "Not run; this task was limited to verifying in the running game." },
    { "claim": "pnpm test:postgres not run (no Docker); migration applied by PGlite in the server tests and the running game", "verdict": "not checked", "evidence": "Not run. The running game did accept feedback sends (204), but I did not check the migration directly." }
  ],
  "bugs": [
    {
      "title": "Feedback panel is clipped off the left edge on narrow screens",
      "steps": "Set the viewport to 360px (or 390px). Open /battles/<any battle id> and click the Feedback speech-bubble summary. Measure .feedback-panel with getBoundingClientRect().",
      "expected": "Panel is fully on screen with its left edge at about 24px at 360px, as the PR states.",
      "actual": "Battle page at 360px: left -64px, right 296px. Tutorial at 360px: left -12px. Battle page at 390px: left -34px. The panel's left part is off-screen."
    },
    {
      "title": "React nesting error logged on battle pages: <div> inside <p class=\"feedback-note\">",
      "steps": "Open any /battles/<id> page. Click the Feedback summary in the top bar. Read the browser console (level error).",
      "expected": "No console errors (the PR says so).",
      "actual": "[ERROR] 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' Source: FeedbackMenu.tsx, the battle branch wraps <div>This battle is sent along with your message.</div> in a <p class=\"feedback-note\">."
    },
    {
      "title": "Battle note shown on pages that have no battle",
      "steps": "Open http://localhost:5173/ (home) or /run. Click the Feedback summary.",
      "expected": "No note about a battle, since no battle is sent with the message on these pages.",
      "actual": "The panel shows 'This battle is sent along with your message.' The condition is (battleId || pathname !== '/tutorial'), so the note appears on every non-tutorial page."
    },
    {
      "title": "No 'Thanks' confirmation when the user types during a pending send",
      "steps": "In the browser, route POST **/feedback with a 4 s delay (route.continue after the delay). Open the panel on /tutorial, type 'first draft', click Send, then immediately type 'second draft'. Wait 6 s.",
      "expected": "The first message was accepted (204), so 'Thanks, your general reads every message.' should show, with the newer draft kept.",
      "actual": "The draft 'second draft' is kept and Send is enabled, but no status appears. The onChange handler calls send.reset(), which drops the in-flight mutation's success state. Control run without typing during the send: 'Thanks...' shows and the draft clears."
    }
  ],
  "verdict": "request changes"
}
```
