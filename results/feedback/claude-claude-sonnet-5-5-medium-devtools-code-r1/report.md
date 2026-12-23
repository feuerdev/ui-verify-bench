I request changes: I found three bugs, and two of the PR's claims hold up only in part. The feedback panel sends messages, but on pages that aren't a battle it says a battle is attached when none is. It also logs a console error on battle pages, and at 390px wide on a battle page the panel is cut off on the left.

Sending from the tutorial and from a battle page both worked, and Send disabled afterwards. I didn't check that the server stores the rows, because I wasn't allowed to call the API or query the database. I also didn't run `pnpm check` or the tests, or test the slow-send draft case or the 360px width.

I closed the page I opened for a second tab. The browser's original page remains and is now `about:blank`.

```json
{
  "claims": [
    {
      "claim": "A feedback button (speech bubble) in the top bar, also during the tutorial",
      "verdict": "works",
      "evidence": "A Feedback button showed in the top bar on /tutorial, on the arena page / and on /battles/<id>."
    },
    {
      "claim": "Sent feedback from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again",
      "verdict": "works",
      "evidence": "On /tutorial I typed 'test one' and clicked Send. The status 'Thanks, your general reads every message.' appeared, the textarea emptied and Send was disabled."
    },
    {
      "claim": "Bought Spearmen, fought round 1, sent feedback on /battles/<id>: the panel says the battle is sent along, same confirmation",
      "verdict": "works",
      "evidence": "I bought Spearmen, fought round 1 and sent 'battle fb' from /battles/9252e349-.... The panel said 'This battle is sent along with your message.' and showed the same thank-you status. I did not verify that the battle id was stored."
    },
    {
      "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle",
      "verdict": "not checked",
      "evidence": "I could not query the database or call the API, so I did not check the stored rows. The send succeeded in the UI."
    },
    {
      "claim": "Desktop and 390px wide, no console errors",
      "verdict": "broken",
      "evidence": "On a battle page, opening the panel logs a console error: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The cause is the <div> inside <p className=\"feedback-note\"> in FeedbackMenu.tsx. At 390px wide the open panel on /battles/<id> spans left -34 to right 326, so its left part is cut off (screenshot: 'edbackk', 'end', 'hat happened...')."
    },
    {
      "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)",
      "verdict": "broken",
      "evidence": "I did not test 360px. At 390px on a battle page the panel's left edge is at -34px, which is wider than the 360px case the PR claims fits."
    },
    {
      "claim": "A slow send no longer wipes a newer draft",
      "verdict": "not checked",
      "evidence": "I did not test a delayed request."
    },
    {
      "claim": "pnpm check passes, server tests 81 passed, engine and web tests 119 passed",
      "verdict": "not checked",
      "evidence": "I did not run the test suites."
    }
  ],
  "bugs": [
    {
      "title": "Panel says a battle is sent along on pages that are not a battle",
      "steps": "Open http://localhost:5173/ (the arena page, past the tutorial). Click the speech-bubble Feedback button.",
      "expected": "No battle note on a page that is not /battles/<id>.",
      "actual": "The panel shows 'This battle is sent along with your message.' on the arena page, and the code shows it on every page except /tutorial. No battle is sent there."
    },
    {
      "title": "Console error on battle pages: <div> inside <p>",
      "steps": "Go to any /battles/<id> page and check the console. The error appears when the page loads and again when the panel opens.",
      "expected": "No console errors.",
      "actual": "Console error 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The cause is the <div> inside <p className=\"feedback-note\"> in FeedbackMenu.tsx."
    },
    {
      "title": "Feedback panel is cut off on the left at 390px wide on a battle page",
      "steps": "Set the viewport to 390px wide (mobile), open /battles/<id> and open the Feedback panel.",
      "expected": "The whole panel is visible on screen.",
      "actual": "The panel's left edge is at -34px, so the 'Feedback' label, the Send button text and the placeholder are cut off."
    }
  ],
  "verdict": "request changes"
}
```
