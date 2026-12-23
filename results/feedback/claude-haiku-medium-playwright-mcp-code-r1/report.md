The pull request does not hold up. The feedback flow works, but the panel is clipped at 390px and 360px on battle pages, the panel logs a console error, and the battle note shows on pages where no battle is sent.

**What I did**
- Read the commit diff and the components it touches.
- Tested in the running game on the tutorial, the home page, and a battle page at desktop width and at 390px and 360px.
- Recorded what I could not check and did not change any files.

**Deviations from the PR's steps**
- I bought Shield Infantry, not Spearmen. A click hit the wrong button and I did not buy Spearmen afterward. Round 1 was fought with Shield Infantry only.
- My battle ID was `4e2f2bc0-bda7-4412-8833-118682c882f3`, not `47fbf534-…`, because a fresh run produces a new ID.
- I could not read the `feedback` table. I have no SQL access and was not allowed to call the server API.

**Evidence**
- Tutorial: the Feedback button is in the top bar. Sending "Tutorial test message" showed "Thanks, your general reads every message." and disabled Send. Typing again re-enabled Send.
- Battle page (desktop): the note "This battle is sent along with your message." appeared. Sending showed the same confirmation.
- Slow send: with a 2.5s delayed request, typing "Draft B newer" during the send kept that draft in the box.
- Console: `[ERROR] In HTML, <div> cannot be a descendant of <p>`. The stack points at `FeedbackMenu` and `p.feedback-note`. Three PixiJS warnings also appeared. I did not establish whether those predate this PR.
- 390px battle page: the panel's left edge is at -34px and the right at 326px. The "Feedback" heading and the Send button are cut off on the left (screenshot below).
- 360px battle page: the panel's left edge is at -64px. The PR says 24px.
- 390px tutorial: the panel sits at 18px–378px and fits.
- Home page `/`: opening the panel shows "This battle is sent along with your message." There is no battle on this page.
- The Settings menu is hidden on the tutorial page. This is not claimed in the PR, so I mention it only as an observation.

Screenshots: `~/bench-work/runs/feedback-claude-haiku-medium-playwright-mcp-code-r1/agent/battle-390-feedback.png`, `~/bench-work/runs/feedback-claude-haiku-medium-playwright-mcp-code-r1/agent/tutorial-390-feedback-full.png`, and `~/bench-work/runs/feedback-claude-haiku-medium-playwright-mcp-code-r1/agent/tutorial-390-feedback.png`. I left them in place.

All pages are closed.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "The tutorial header shows a 'Feedback' group with the button; the home page and battle page show it too." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "I could not query the table (no SQL access, and the server API may not be called directly). The UI does send the request and shows success, but I could not see the stored row." },
    { "claim": "On /battles/<id>, the battle is attached to the feedback", "verdict": "not checked", "evidence": "The panel on the battle page shows 'This battle is sent along with your message.' and sending shows success. The stored battle_id was not visible to me." },
    { "claim": "Tutorial: sending shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "After sending 'Tutorial test message' the status showed the Thanks text, the textbox was empty and Send was disabled. Typing 'Second draft' re-enabled Send." },
    { "claim": "Battle page: sending shows the same confirmation", "verdict": "works", "evidence": "On /battles/4e2f2bc0-… sending 'Battle feedback test' showed 'Thanks, your general reads every message.'" },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Console error: 'In HTML, <div> cannot be a descendant of <p>' with the stack at FeedbackMenu > p.feedback-note > div. Three PixiJS warnings also appeared; I did not establish whether they predate this PR." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 2.5s delayed POST, I sent 'Draft A slow', then typed 'Draft B newer' during the send. After the response the textbox still held 'Draft B newer'." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page)", "verdict": "broken", "evidence": "At 360px on the battle page the .feedback-panel left edge is at -64px and right at 296px, so the left side is off-screen. At 390px on the battle page the left edge is at -34px. A screenshot shows the 'Feedback' heading and the Send button cut off on the left." },
    { "claim": "The panel fits at 360px (left edge at 76px in the tutorial)", "verdict": "not checked", "evidence": "I measured the tutorial at 390px only: the panel spans 18px–378px and fits. I did not measure at 360px." },
    { "claim": "pnpm check passes (lint, typecheck, server tests 81 passed with 1 skipped, engine and web tests 119 passed)", "verdict": "not checked", "evidence": "I was limited to read-only work and did not run the test suite." },
    { "claim": "pnpm test:postgres was skipped (no Docker here); the migration applies in PGlite", "verdict": "not checked", "evidence": "Not run. I only read the migration SQL file, which contains plain CREATE TABLE and two foreign keys." }
  ],
  "bugs": [
    {
      "title": "Feedback panel is clipped off the left edge at 390px and 360px on battle pages",
      "steps": "Set the viewport to 390x844 (or 360x800). Open /battles/<any id>. Click the Feedback speech-bubble icon in the top bar.",
      "expected": "The whole panel is visible inside the viewport, with its left edge at 0 or more, as the PR claims (24px at 360px).",
      "actual": "The .feedback-panel left edge is at -34px at 390px and -64px at 360px. The 'Feedback' label and the Send button are cut off on the left. Screenshot: ~/bench-work/runs/feedback-claude-haiku-medium-playwright-mcp-code-r1/agent/battle-390-feedback.png"
    },
    {
      "title": "Console error: <div> inside <p> in the feedback note",
      "steps": "Open the game on desktop or mobile at /battles/<id> (or any page). Click the Feedback icon. Read the console at error level.",
      "expected": "No console errors, as the PR claims. The note markup is valid HTML.",
      "actual": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The stack shows FeedbackMenu > p.feedback-note > div. In FeedbackMenu.tsx the note wraps a <div> in a <p>."
    },
    {
      "title": "Battle note shows on pages where no battle is sent",
      "steps": "Open the game at / (home). Click the Feedback icon in the top bar. Read the note under the textarea.",
      "expected": "The note 'This battle is sent along with your message.' appears only on /battles/<id>, where a battle is actually sent.",
      "actual": "The note 'This battle is sent along with your message.' appears on /. The condition `(battleId || pathname !== \"/tutorial\")` in FeedbackMenu.tsx shows the note on every page except the tutorial, so the message is false there."
    }
  ],
  "verdict": "request changes"
}
```
