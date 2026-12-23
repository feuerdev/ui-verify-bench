**Request changes.** Sending feedback works, but the panel is cut off on phones, battle pages log a console error, and pages with no battle say one is being sent.

**Bugs, most serious first**
1. **The panel runs off the left edge on narrow screens.** On a battle page its left edge is at -64px at 360px wide and -34px at 390px. The label, the start of the placeholder and the note are cut off, as is most of "Send" at 360px. In the tutorial at 360px it is at -12px. The PR says 24px and 76px.
2. **"This battle is sent along with your message." shows where there is no battle.** I saw it on `/` and `/run`. The request from `/run` carried no `battleId`, so the note is false. It is correctly hidden in the tutorial.
3. **Console error on battle pages.** React reports that `<div>` cannot be a descendant of `<p>`, from `FeedbackMenu.tsx`. It appears as soon as the page renders.
4. **Send sits above the message box (minor).** The order is label, Send, text box, so you have to go back up to send.

**Also seen, not counted as a bug:** the new button takes room from the name field. At 390px the field is 80px wide, against 132px with the button hidden. At 360px it shows only "Your n".

**Not checked**
- **Stored rows:** I couldn't read the `feedback` table. I only saw the requests and their 204 responses.
- **Lint, typecheck and tests:** the repository has no `node_modules` at its root, and I didn't install anything.
- **Postgres and the 10-per-hour limit:** I tried neither.

I edited no files and closed both pages I opened. The game now has two test feedback messages from the UI, "Tutorial feedback test" and "Battle feedback test", plus "first draft" from the slow-send check. It also has an arena run with one lost round.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen in the top bar on /tutorial, /, /run and /battles/<id>; it opens the panel." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "The table was not readable. POST /api/feedback returned 204; the battle request carried message, path and the matching battleId, with a player cookie. The /run request had no battleId." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access." },
    { "claim": "pnpm check passes (server 81 passed, 1 skipped; engine and web 119 passed)", "verdict": "not checked", "evidence": "No node_modules at the repository root; nothing was installed or run." },
    { "claim": "Sent from the tutorial: 'Thanks, your general reads every message.' shows, Send disables until you type again", "verdict": "works", "evidence": "204, confirmation shown, Send disabled with the box emptied; typing again later re-enabled it." },
    { "claim": "Sent on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Note shown, 204 with the matching battleId, confirmation shown. The same note also wrongly shows on / and /run." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "React error on battle pages: <div> cannot be a descendant of <p>, in FeedbackMenu. No error seen on the first tutorial send." },
    { "claim": "pnpm test:postgres skipped; the migration was applied by PGlite in server tests and the running game", "verdict": "not checked", "evidence": "Feedback requests returned 204 in the running game; Postgres and the server tests were not run." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 2.5s delay added to the feedback request, 'second draft' typed while sending stayed in the box after the 204." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge is -64px on a battle page and -12px in the tutorial; at 390px it is -34px on a battle page." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Tests were not run." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on the left on narrow screens", "steps": "Set the viewport to 360px or 390px, open a battle page (or the tutorial at 360px), tap the speech bubble.", "expected": "The whole panel is on screen.", "actual": "Left edge at -64px (360px battle), -34px (390px battle), -12px (360px tutorial); text and controls are cut off." },
    { "title": "'This battle is sent along' shows on pages without a battle", "steps": "Open / or /run and click the speech bubble.", "expected": "No battle note.", "actual": "The panel says 'This battle is sent along with your message.' although no battleId is sent (checked on /run)." },
    { "title": "React console error on battle pages: div inside p", "steps": "Open any /battles/<id> page with the console open.", "expected": "No console errors.", "actual": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' from FeedbackMenu." },
    { "title": "Send button is above the message box", "steps": "Open the feedback panel on any page.", "expected": "Send comes after the text box.", "actual": "The order is label, Send, text box." }
  ],
  "verdict": "request changes"
}
```
