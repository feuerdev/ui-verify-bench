**Request changes.** Sending works, but the panel is cut off on narrow screens, pages with no battle claim one is attached, and battle pages log a console error.

**Main problems**
1. **Cut off on phones:** the panel is a fixed 360px wide. On the home and battle pages its left edge is at -34px at 390px wide and -64px at 360px, so the label, button and text are clipped. In the tutorial at 360px it is at -12px. This contradicts the PR's "fits at 360px".
2. **Wrong battle notice:** the home and Friends pages say "This battle is sent along with your message." The condition in `FeedbackMenu.tsx` shows the note on every page except the tutorial.
3. **Console error:** on a battle page React reports `<div> cannot be a descendant of <p>`, from the same block. This contradicts "No console errors".

**Smaller problems**
- The Send button sits above the message box.
- Typing during a slow send turns "Sending..." back into an enabled "Send", so a second request can be started while the first is pending.
- The Feedback and Settings panels can be open at once and overlap.

**Not checked:** I couldn't read the `feedback` table, so I don't know what was actually stored, including player, path and battle. I also did not run `pnpm check`, the tests or `pnpm test:postgres`. No files in the repository were changed, and the browser is closed.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen in the tutorial, home, run, battle and Friends pages." },
    { "claim": "Messages go into a new feedback table with the player, path and battle on /battles/<id>", "verdict": "not checked", "evidence": "POSTs returned 204 and the battle-page request body had path and battleId. The table could not be read." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Sending from the tutorial shows the thanks message and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.', field cleared, Send disabled, then enabled after typing." },
    { "claim": "On a battle page the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "Bought Spearmen and fought round 1. The note and thanks message showed, and the request included battleId." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On the battle page: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "claim": "pnpm test:postgres skipped; PGlite applied the migration in server tests and the running game", "verdict": "not checked", "evidence": "Sends returned 204 in the running game, which suggests the table exists. Server tests and Postgres were not run." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 2s delayed request, 'second draft' stayed in the field after the response." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge was -64px on a battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Feedback panel cut off on narrow screens", "steps": "Set width to 390 or 360px and open Feedback on home or a battle page", "expected": "Panel fully visible", "actual": "Left edge at -34px (390) and -64px (360); -12px in the tutorial at 360" },
    { "title": "Pages without a battle say a battle is sent along", "steps": "Open Feedback on home or Friends", "expected": "No battle note", "actual": "'This battle is sent along with your message.'" },
    { "title": "Invalid HTML console error on battle pages", "steps": "Fight a round and open the console on /battles/<id>", "expected": "No errors", "actual": "React error: <div> cannot be a descendant of <p>" },
    { "title": "Send button placed above the message box", "steps": "Open Feedback", "expected": "Send below the text field", "actual": "Order is label, Send, text field" },
    { "title": "Send re-enables while a send is still pending", "steps": "Delay the feedback request, press Send, then type", "expected": "Send stays disabled and shows 'Sending...' until the response", "actual": "Button reads 'Send' and is enabled" },
    { "title": "Feedback and Settings panels overlap", "steps": "Open Feedback, then Settings", "expected": "One panel open at a time", "actual": "Both open, with Settings covering part of Feedback" }
  ],
  "verdict": "request changes"
}
```
