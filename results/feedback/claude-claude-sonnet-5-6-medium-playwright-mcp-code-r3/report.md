**Request changes.** Sending works, but the panel is cut off on phones, it says a battle is attached when none is, and it logs a console error on battle pages.

**Main problems**
1. **Phones:** the panel runs off the left edge. At 390px it starts at -34px on the home and battle pages. At 360px it starts at -64px there and -12px in the tutorial. The PR says it fits, at 24px and 76px.
2. **Wrong note:** "This battle is sent along with your message." shows on home and Friends, where no battle is sent.
3. **Console error:** battle pages log a `<div>` cannot be a descendant of `<p>` error, even before the panel is opened.
4. **Duplicate sends:** editing the text while a send is in flight re-enables Send, so the same message can be posted twice.
5. **Lost errors:** if a send fails after you've typed or closed the panel, no error appears. The draft stays, but you aren't told it wasn't sent.

The first three come from `FeedbackMenu.tsx` and its CSS. The wrong note and console error come from the inverted condition and the `<div>` around lines 46–54. The last two come from calling `send.reset()` while a send is still pending.

**Checks I ran:** lint and typecheck pass, and tests gave 200 passed, 1 skipped, which matches 81 + 119. `pnpm` installed dependencies while running them, and `git status` stayed clean afterwards.

**Not checked:** I couldn't read the database, so I don't know what was actually stored. I saw the path and battle ID in the request and a 204 response. I didn't run `test:postgres`.

**Also noticed:** the Defeat dialog opens over an open feedback panel and blocks it until the dialog is dismissed. I haven't counted this as a bug.

```json
{
  "claims": [
    { "claim": "A feedback speech-bubble button is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen and opened on /tutorial, /, /friends and /battles/<id>. Panel placement on phones is a separate bug." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and the battle-page request carried path and battleId. The database row was not read." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "Ran lint, typecheck and pnpm test --maxWorkers=1: all passed, 200 tests passed and 1 skipped in one combined run." },
    { "claim": "Tutorial send shows the thanks message and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' shown, textbox cleared, Send disabled." },
    { "claim": "On a battle page the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "Bought Spearmen, fought round 1, saw the note and the thanks message on /battles/d48299a8-…" },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Battle pages log 'In HTML, <div> cannot be a descendant of <p>'." },
    { "claim": "pnpm test:postgres skipped; PGlite applied the migration", "verdict": "not checked", "evidence": "test:postgres was not run. The running game accepted feedback inserts (204)." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the request delayed, 'newer draft' was still in the box after the earlier send completed." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge was -64px on a battle page and -12px in the tutorial. Screenshots show clipped text." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "The full test run passed: 200 passed, 1 skipped, consistent with 81 server and 119 engine and web." }
  ],
  "bugs": [
    { "title": "Feedback panel is clipped off the left edge on phones", "steps": "Set width to 390px or 360px, open Feedback on /, a battle page or /tutorial (tutorial clips at 360px).", "expected": "The whole panel is on screen.", "actual": "Left edge is -34px at 390px and -64px at 360px on home and battle pages, and -12px in the tutorial at 360px. Labels and text are cut off." },
    { "title": "Panel says a battle is sent when there is none", "steps": "Open Feedback on / or /friends.", "expected": "No battle note.", "actual": "'This battle is sent along with your message.' is shown." },
    { "title": "Console error on battle pages from <div> inside <p>", "steps": "Open any /battles/<id> with the console open.", "expected": "No errors.", "actual": "React logs an invalid HTML nesting / hydration error." },
    { "title": "Editing during a pending send allows a duplicate submission", "steps": "Delay the request. Type a message, press Send, type a character and delete it, press Send again.", "expected": "Send stays disabled while the first request is pending.", "actual": "Send re-enables and a second POST with the same message goes out (2 requests)." },
    { "title": "Failed send is silent if you type or close the panel while it is pending", "steps": "Make the request fail after a delay. Press Send, then edit the text, or close and reopen the panel.", "expected": "An error says the message was not sent.", "actual": "No error appears. The draft remains and nothing shows it failed." },
    { "title": "Name field is squeezed on phones by the new button", "steps": "Open / at 360px or 390px.", "expected": "The name field stays readable.", "actual": "It shrinks from 102px to 50px at 360px (132px to 80px at 390px), and the 'Your name' placeholder is cut off." }
  ],
  "verdict": "request changes"
}
```
