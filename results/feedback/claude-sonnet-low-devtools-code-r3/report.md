I'm requesting changes. Sending works, but the panel runs off the left edge on phones, and I found several other bugs.

**Main problems**
1. **Panel is cut off on phones.** On a battle page its left edge is at -34px at 390 wide and -64px at 360 wide, so the labels and text are clipped. The PR says it fits at 360px with 24px to spare. In the tutorial at 360 it's at -12px, not the claimed 76px.
2. **Wrong note outside battles.** The home and run pages say "This battle is sent along with your message."
3. **Console error.** `<div> cannot be a descendant of <p>` appears on battle pages, even with the panel closed. It comes from `FeedbackMenu.tsx`.
4. **Duplicate messages.** If you close and reopen the panel while a send is in flight, Send is enabled again, and clicking it posts the same message twice. Typing during a send also re-enables Send.
5. **Silent failures.** If you type while a send is in flight and it then fails, no error appears.
6. **Send sits above the message box.** This is minor.

For the delayed and failed sends (bugs 4 and 5, and the kept-draft check), I wrapped `fetch` inside the page to slow it down or make it fail.

I didn't run `pnpm check`, the test suites or `pnpm test:postgres`, and I didn't query the `feedback` table, so stored rows are unverified. I closed the page I opened and edited no files.

```json
{
  "claims": [
    { "claim": "Feedback speech-bubble button in the top bar, also during the tutorial", "verdict": "works", "evidence": "The button was there on the tutorial, home, run and battle pages." },
    { "claim": "Messages go into a new feedback table with player, path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and the battle-page body carried path and battleId. I did not query the table." },
    { "claim": "pnpm check passes; server tests 81 passed (1 skipped); engine and web tests 119 passed", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Tutorial send shows the thank-you line and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' shown, Send disabled afterwards." },
    { "claim": "On a battle page the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "After buying Spearmen and fighting round 1, the note showed, the request included battleId and the confirmation appeared. The same note also shows wrongly on non-battle pages." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'<div> cannot be a descendant of <p>' hydration error on the battle page." },
    { "claim": "pnpm test:postgres skipped; migration is plain CREATE TABLE plus two foreign keys, applied by PGlite", "verdict": "not checked", "evidence": "The SQL in the diff is one CREATE TABLE and two foreign keys, and feedback sends returned 204 in the running game. Postgres was not tested." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 3s delay, 'Second draft' stayed in the box after the first send finished." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360 wide the left edge was -64px on a battle page and -12px in the tutorial. At 390 wide it was -34px on a battle page." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on phone widths", "steps": "Set the viewport to 360x780 or 390x844, open a battle page and tap the feedback button.", "expected": "The whole panel is on screen.", "actual": "Left edge is -64px at 360 and -34px at 390, clipping labels and text. In the tutorial at 360 it is -12px." },
    { "title": "Non-battle pages say the battle is sent along", "steps": "Open / or /run and open Feedback.", "expected": "No battle note.", "actual": "'This battle is sent along with your message.' is shown." },
    { "title": "Invalid <div> inside <p> logs a console error", "steps": "Open a /battles/<id> page with the console open.", "expected": "No console errors.", "actual": "React error: <div> cannot be a descendant of <p>; this will cause a hydration error." },
    { "title": "The same feedback can be sent twice", "steps": "With a slow request, click Send, close and reopen the panel before it finishes, then click Send again.", "expected": "Send stays disabled while the request is in flight.", "actual": "Send is enabled and two identical POSTs go out, both 204." },
    { "title": "Send failure is hidden if you type or reopen during the request", "steps": "With a delayed, failing request, click Send, then type more before it fails.", "expected": "An error says the message was not sent.", "actual": "No error and no status. Without typing, 'The server did not answer. Check your connection.' appears. Reopening during a send also clears the 'Sending...' state." },
    { "title": "Send button is above the message box", "steps": "Open Feedback.", "expected": "Message box first, then Send.", "actual": "Label, then Send, then the textarea, in both visual and DOM order." }
  ],
  "verdict": "request changes"
}
```
