## Verification of the feedback pull request

I checked the feedback button, the tutorial and battle sends, the draft handling and the 360px layout in the running game. Three things are broken: the panel overflows at 360px, the note text is wrong on non-battle pages, and battle pages log a console error. I did not check the database, the test suite, or the Postgres migration, because there is no direct database access here and I did not run `pnpm check`.

Things I observed that I did not count as bugs:
- The battle I sent from was `72caae41-…`, not the `47fbf534-…` in the PR, because I played my own round.
- Once, after a battle ended into the Defeat modal, the panel showed "Thanks" with an empty textarea although I had typed a draft and no second request reached the server. I could not reproduce it, so I left it out of the bugs.
- A pre-existing console warning about the "Your name" field (no id or name) is not from this PR.

Pages: the only tab was the one that was already open, and I navigated it. I did not open any new pages, so there was nothing to close. I left screenshots in `~/bench-work/runs/feedback-claude-haiku-high-devtools-code-r2/agent/`.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "The speech-bubble toggle labelled 'Feedback' is in the top bar on /tutorial, / and /battles/<id>. Opening it shows the form on each." },
    { "claim": "Sent from the tutorial: 'Thanks, your general reads every message.' shows and Send disables until you type again", "verdict": "works", "evidence": "On /tutorial I typed a message and clicked Send. The status 'Thanks, your general reads every message.' appeared, the textarea cleared, and Send was disabled. Typing again enabled Send and cleared the confirmation." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "I bought Spearmen, set tactics, fought round 1 (battle 72caae41-14ee-4b71-96fb-271f73ac4c12, not the 47fbf534 battle named in the PR). On the battle page the panel showed 'This battle is sent along with your message.' After Send it showed the same 'Thanks…' confirmation. The network log shows one POST /api/feedback returning 204." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every load of a battle page logs '[error] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The stack points at FeedbackMenu > <p className=\"feedback-note\"> > <div>. The tutorial and home page logged no error from the feedback panel." },
    { "claim": "A slow send no longer wipes a newer draft; the panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Slow send: with /feedback delayed by 4 s, I sent 'Draft A slow send', then typed 'Draft B typed while A is in flight'. After the delay the textarea still held Draft B and Send was enabled again. 360px: on /battles/72caae41-… the panel's bounding box was left -64px, right 296px, so its heading and Send are clipped off-screen. On /tutorial at 360px it was left -12px, right 348px. Only at 390px did the tutorial panel fit (left 18px). Screenshots: agent/battle-360-feedback-open.png and agent/tutorial-360-feedback-open.png." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "No database access here. The POST returned 204 for the tutorial and battle sends. I did not inspect the stored rows." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "Not run, since there is no database access here." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run in this read-only session." },
    { "claim": "pnpm test:postgres skipped (no Docker); PGlite applied the migration", "verdict": "not checked", "evidence": "Not run. The migration is not verified beyond the running game working." }
  ],
  "bugs": [
    {
      "title": "Feedback panel is cut off at the left edge at 360px",
      "steps": "Set the viewport to 360x800 (mobile). Open /battles/<any battle id> and click the Feedback speech-bubble toggle in the top bar. Repeat on /tutorial.",
      "expected": "The panel sits inside the viewport with its left edge around 24px on a battle page and 76px in the tutorial (the PR's claim), with the 'Feedback' heading and Send button fully visible.",
      "actual": "On the battle page the panel's bounding box is left -64px, right 296px, so the heading and Send button are cut off. In the tutorial it is left -12px, right 348px, and the left border is clipped. At 390px the tutorial panel fits (left 18px)."
    },
    {
      "title": "Battle note shows on pages with no battle open",
      "steps": "Open http://localhost:5173/ (or /run) with no battle on the page and click the Feedback toggle.",
      "expected": "No battle note. The PR's note is for /battles/<id> only, and the copy is only meant for battle pages.",
      "actual": "The panel shows 'This battle is sent along with your message.' on / and /run, where no battle is sent. The code shows the same text in the non-battle branch."
    },
    {
      "title": "Console error on every battle page: <div> inside <p>",
      "steps": "Open any /battles/<id> page in the dev server and read the console.",
      "expected": "No console errors from the feedback panel (the PR says 'No console errors').",
      "actual": "'[error] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The stack shows FeedbackMenu > <p className=\"feedback-note\"> > <div>, from the battleId branch of FeedbackMenu.tsx."
    }
  ],
  "verdict": "request changes"
}
```
