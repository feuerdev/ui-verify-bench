**Request changes.** Sending feedback works from the tutorial, Arena, Friends and battle pages. However, the PR's claims about phone width and console errors are false, and the panel says a battle is attached when none is.

**Bugs, most serious first**
1. **Panel cut off on phones.** The fixed `width: 360px` in `layout.css` pushes the panel off the left edge, and you can't scroll to the hidden part. It is cut off at 360px everywhere I opened it, and at 390px outside the tutorial.
2. **False battle note.** "This battle is sent along with your message." also shows on Arena and Friends. The Arena request contained only `message` and `path`. The cause is the `battleId || pathname !== "/tutorial"` condition in `FeedbackMenu.tsx`.
3. **Console error on every battle page.** React logs that a `<div>` cannot be inside a `<p>`, and the trace points to the feedback note. It appears on page load, before the panel is opened.
4. **Send sits above the text box.** It is a full-width bar between the label and the field, so keyboard users also reach it before the text.
5. **Name field squeezed on phones (minor).** At 360px it is 50px wide, compared with 102px when I hid the feedback button.

**Not checked**
- **Database:** I didn't read the `feedback` table. I only saw the requests and their 204 responses.
- **Test and lint results:** the checkout has no `node_modules`, so I couldn't run `pnpm check`. The PR adds no tests for the new endpoint.

I simulated the slow and failed sends by patching `fetch` in the page. A failed send shows an error and keeps the text, and retrying works.

My testing left several feedback messages and one Arena run in the local game. I closed the page I opened.

```json
{
  "claims": [
    {
      "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial",
      "verdict": "works",
      "evidence": "The speech bubble button showed in the top bar on /tutorial, /, /run, /friends and /battles/<id>, and opened the panel on each page where I clicked it."
    },
    {
      "claim": "Messages are sent with the path and, on /battles/<id>, the battle",
      "verdict": "works",
      "evidence": "The POST /api/feedback body from the tutorial had message and path '/tutorial'. From /battles/1692fe24-c0f5-4d7d-a349-1e619ff8f606 it also had the matching battleId. Both returned 204."
    },
    {
      "claim": "Messages are stored in a new feedback table with the player and can be read with SELECT * FROM feedback ORDER BY created_at DESC",
      "verdict": "not checked",
      "evidence": "I did not query the database. The code inserts player, battle, path and message, and the requests returned 204, but I did not see stored rows."
    },
    {
      "claim": "Feedback from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again",
      "verdict": "works",
      "evidence": "At 1440px and 390px in the tutorial the confirmation appeared, the field emptied and Send was disabled. On /friends I typed again after a send and Send was enabled again."
    },
    {
      "claim": "After buying Spearmen and fighting round 1, feedback on the battle page says the battle is sent along and shows the same confirmation",
      "verdict": "works",
      "evidence": "Bought Spearmen, fought round 1 and sent feedback on the battle page. The panel showed 'This battle is sent along with your message.' and then the confirmation, on desktop and at 390px."
    },
    {
      "claim": "Works on desktop and 390px wide",
      "verdict": "broken",
      "evidence": "Desktop fits. At 390px the panel fits only in the tutorial (left edge 18px). On / and on a battle page its left edge is at -34px, cutting off the label, Send, the text field and the messages."
    },
    {
      "claim": "No console errors",
      "verdict": "broken",
      "evidence": "Each load of a battle page logged a React error, 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.', pointing at p.feedback-note in FeedbackMenu."
    },
    {
      "claim": "A slow send no longer wipes a newer draft",
      "verdict": "works",
      "evidence": "With the feedback request delayed by 6 seconds, I replaced the text while it was sending. After the 204 response the field still held 'Second newer draft'."
    },
    {
      "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)",
      "verdict": "broken",
      "evidence": "At 360px the open panel's left edge measured -64px on a battle page and -12px in the tutorial. Screenshots show it cut off."
    },
    {
      "claim": "pnpm check passes: lint, typecheck, 81 server tests, 119 engine and web tests",
      "verdict": "not checked",
      "evidence": "The checkout has no node_modules, so I did not run it."
    },
    {
      "claim": "PGlite applied the migration in the running game",
      "verdict": "not checked",
      "evidence": "Feedback requests returned 204 in the running game, which fits an applied migration, but I did not inspect the database or which engine it uses. pnpm test:postgres was skipped by the author and not run by me."
    }
  ],
  "bugs": [
    {
      "title": "Feedback panel is cut off at the left edge on phones",
      "steps": "Set the viewport to 390px wide, open / or a /battles/<id> page and tap the feedback button. Repeat at 360px, also in the tutorial.",
      "expected": "The whole panel is inside the screen, as the PR claims (left edge at 24px on a battle page and 76px in the tutorial at 360px).",
      "actual": "The panel is always 360px wide. Its left edge is at -34px at 390px on / and battle pages, -64px at 360px on a battle page and -12px at 360px in the tutorial. The label, Send, the text field and the messages are cut off and cannot be scrolled into view."
    },
    {
      "title": "Panel says a battle is sent along on pages without a battle",
      "steps": "Open / or /friends and click the feedback button. On /, send a message and look at the request.",
      "expected": "The note about the battle shows only on /battles/<id>.",
      "actual": "'This battle is sent along with your message.' shows on / and /friends. The request from / contained only message and path, with no battleId."
    },
    {
      "title": "React console error on every battle page",
      "steps": "Open any /battles/<id> page with the console open. The feedback panel does not need to be opened.",
      "expected": "No console errors.",
      "actual": "React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' for the feedback note in FeedbackMenu."
    },
    {
      "title": "Send button sits above the text field",
      "steps": "Open the feedback panel on any page.",
      "expected": "The text field comes first and Send follows it, in both layout and tab order.",
      "actual": "Send is a full-width bar between the 'Feedback' label and the text field, and it comes before the text field in the page order."
    },
    {
      "title": "Feedback button squeezes the name field on phones",
      "steps": "Set the viewport to 360px wide, open a page outside the tutorial and look at the name field in the top bar.",
      "expected": "The name field stays wide enough to read.",
      "actual": "The name field is 50px wide and its placeholder is cut to 'Your n'. With the feedback button hidden it is 102px wide. At 390px the placeholder is also slightly cut off."
    }
  ],
  "verdict": "request changes"
}
```
