The PR's core feedback flow works, but the panel runs off-screen on narrow phones, and the page logs a React nesting error. I'm requesting changes.

**Checked in the running game (fixture compiler):**
- The speech-bubble button is in the top bar on the tutorial, home, and battle pages. It opens a Feedback panel.
- Tutorial: sending shows "Thanks, your general reads every message.", and Send disables until you type again.
- Battle: I bought Spearmen, fought round 1 (Bronze Wall won), and sent feedback on `/battles/81257343-a6ca-4ef5-a0b6-82881bf18155`. The panel shows "This battle is sent along with your message.", and the same confirmation appears. The POST to `/api/feedback` returned 204.
- Slow draft: with Slow 3G, I sent draft A and typed draft B before the response. Draft B stayed in the box after the send completed.

**Not checked:** the `feedback` table rows. I have no database tool here and was not going to call the server API. `pnpm check`, the Postgres test, and the test counts were not run.

**Problems found:**
- At 360px, the panel's left edge is at -64px on a battle page (PR says 24px) and -12px in the tutorial (PR says 76px). At 390px on a battle page it is at -34px. The left part of the panel and its text are clipped.
- The console logs a React error on load and navigation: `<div>` inside `<p class="feedback-note">` in `FeedbackMenu`, reported as a hydration error. This contradicts "No console errors".
- Minor: if you type during a send, the "Thanks" confirmation never appears, even though the POST succeeded.

I navigated the one existing tab (`about:blank` at the start) and did not open any new pages, so there was nothing extra to close. I cleared the viewport override at the end.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech-bubble control at the top right of the home, battle and tutorial pages. On /tutorial it opens the Feedback panel." },
    { "claim": "Tutorial: 'Thanks, your general reads every message.' shows after sending; Send disables until you type again", "verdict": "works", "evidence": "After Send on /tutorial the status shows 'Thanks, your general reads every message.' and Send is disabled. Typing again re-enables Send." },
    { "claim": "Battle: after fighting round 1, feedback on /battles/<id> says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "On /battles/81257343-a6ca-4ef5-a0b6-82881bf18155 (round 1 lost, Bronze Wall won) the panel shows 'This battle is sent along with your message.' Sending shows 'Thanks, your general reads every message.' POST /api/feedback returned 204." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Console shows '[error] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The stack points to <p className=\"feedback-note\"> containing a <div> inside FeedbackMenu. It appears on load and on client navigation. Also an '[issue] A form field element should have an id or name attribute' and two PixiJS BindGroup warnings." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With Slow 3G: sent 'Draft A slow one.', then typed 'Draft B newer text.' before the response. After the POST completed (204), the textarea still held 'Draft B newer text.'. Note: the 'Thanks' confirmation did not appear in this case (see bugs)." },
    { "claim": "The panel fits at 360px: left edge at 24px on a battle page, 76px in the tutorial", "verdict": "broken", "evidence": "At 360x800 (mobile) the panel form's getBoundingClientRect().left is -64px on a battle page and -12px in the tutorial. The document scrollWidth is 360, but the panel's left part is off-screen and clipped. At 390px on a battle page the left edge is -34px." },
    { "claim": "Messages go into a new feedback table with player, path and battle; read with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access from this session; I did not call the server API directly." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "Read-only browser verification; test commands were not run." },
    { "claim": "pnpm test:postgres was skipped (no Docker); migration verified only via PGlite", "verdict": "not checked", "evidence": "Not run in this session." }
  ],
  "bugs": [
    {
      "title": "Feedback panel runs off the left edge on narrow screens",
      "steps": "Set the viewport to 360x800 (mobile). Open /battles/81257343-a6ca-4ef5-a0b6-82881bf18155 (or any battle), then click the Feedback disclosure in the top bar. Repeat on /tutorial. Measure the form's left edge.",
      "expected": "The whole panel is inside the viewport; left edge about 24px on a battle page and 76px in the tutorial (as the PR states).",
      "actual": "Left edge at -64px on a battle page and -12px in the tutorial at 360px; -34px on a battle page at 390px. The left part of the panel and its text are clipped (e.g. 'ck', 'happened in this battle?')."
    },
    {
      "title": "Console error from invalid markup in the feedback panel",
      "steps": "Open http://localhost:5173/ and watch the console (or navigate from /run to a battle page). Open the Feedback panel.",
      "expected": "No console errors (as the PR states).",
      "actual": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The <div> is inside <p className=\"feedback-note\"> in FeedbackMenu."
    },
    {
      "title": "No confirmation when a message is sent while the user is typing a new one",
      "steps": "Set network to Slow 3G. Open the Feedback panel on a battle page. Type 'Draft A', click Send, then type 'Draft B' before the response arrives. Wait for the request to finish (POST /api/feedback returns 204).",
      "expected": "The 'Thanks, your general reads every message.' confirmation shows once the send succeeds, and draft B stays in the box.",
      "actual": "Draft B stays in the box and Send is enabled, but the confirmation never appears. It only appears when you send without typing during the request."
    }
  ],
  "verdict": "request changes"
}
```
