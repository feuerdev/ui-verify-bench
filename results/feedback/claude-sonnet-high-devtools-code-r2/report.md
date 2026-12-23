**Request changes.** Sending feedback works, but the panel is cut off on phones, claims a battle is attached when there isn't one, and logs a console error on battle pages. I tested at 1200px, 390px and 360px, and didn't edit anything.

**What to fix first**
1. **Cut off on phones:** on the battle and Friends pages, the left side of the panel is off screen. The left edge is at -34px at 390px wide (battle page) and -64px at 360px (both pages). The PR says 24px. The panel is a fixed 360px wide (`layout.css:321`).
2. **False "battle is sent" line:** "This battle is sent along with your message." also shows on Arena and Friends. The condition at `FeedbackMenu.tsx:48` is true on every page except the tutorial.
3. **Console error:** on battle pages React reports that a `<div>` can't be inside a `<p>` (`FeedbackMenu.tsx:51`).

The other three bugs are smaller and listed below.

**Not checked**
- **`pnpm check` and test counts:** the code folder has no `node_modules`, and I didn't install anything.
- **`pnpm test:postgres`:** not run.
- **Saved rows:** I didn't read the `feedback` table. I saw the requests and their 204 responses.

**Also worth knowing:** when a battle ends, the result dialog covers the page, so you have to click "Watch again" before sending feedback from that battle.

I closed the page I opened.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Seen on /tutorial, /, /run, /battles/<id> and /friends. In the tutorial it is the only button on the right." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204. On the battle page the body carried path and battleId 7075b737-6fde-4191-ab7d-160aa31f04f3. I did not read the table, so the stored row and player are unconfirmed." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "not checked", "evidence": "No node_modules in the code folder and I did not install." },
    { "claim": "Sent from the tutorial: the thanks message shows and Send disables until you type again", "verdict": "works", "evidence": "204, 'Thanks, your general reads every message.' appeared, textbox cleared, Send disabled. Typing again enabled it." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on the battle page: panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Did the same on battle 7075b737: the line showed, the request included battleId, and the thanks message appeared. The line also shows where there is no battle (see bugs)." },
    { "claim": "Works at 390px wide", "verdict": "broken", "evidence": "On the battle page at 390px the panel's left edge is at -34px, cutting off the heading, Send label and text. The tutorial panel fits at 390px (left 18px)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "'In HTML, <div> cannot be a descendant of <p>' on battle pages, both after the fight and on reload." },
    { "claim": "pnpm test:postgres was skipped; the migration was applied by PGlite in the server tests and the running game", "verdict": "not checked", "evidence": "Postgres and server tests not run. The running game accepted feedback inserts with 204, which is consistent with the table existing." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With an 8s delay injected into fetch in the page, I typed a second draft while the first was sending. The second draft stayed after the response." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Left edge measured at -64px on the battle page (before the reload to /tutorial, seen in a screenshot) and on /friends, and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Tests not run." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on narrow screens", "steps": "Set the viewport to 360px or 390px, open a battle page or /friends, tap the speech bubble.", "expected": "The whole panel is on screen.", "actual": "Left edge at -64px at 360px (battle and Friends) and -34px at 390px (battle). The tutorial panel is at -12px at 360px." },
    { "title": "Panel says a battle is attached on pages with no battle", "steps": "Open / or /friends and open Feedback.", "expected": "No line about a battle.", "actual": "'This battle is sent along with your message.' is shown. From the code, no battleId is sent from these pages." },
    { "title": "Console error: <div> inside <p> on battle pages", "steps": "Open /battles/<id> with the console open (dev build).", "expected": "No console errors.", "actual": "React logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "title": "Same message can be sent twice while the first send is in flight", "steps": "With a slow connection (I injected an 8s delay), press Send, close and reopen the panel, press Send again.", "expected": "Send stays disabled showing 'Sending...' until the first request finishes.", "actual": "Reopening re-enabled Send with the same draft, and two identical POSTs were made. Typing during a send also switches the button back to an enabled 'Send', and no confirmation appeared for the first message." },
    { "title": "New button squeezes the name field on phones", "steps": "Set the viewport to 360px and look at the top bar on /friends.", "expected": "The name field stays readable.", "actual": "The field is 50px wide and the placeholder reads 'Your n'. With the feedback button hidden it is 102px." },
    { "title": "Send button sits above the message box", "steps": "Open Feedback, type a message, press Tab.", "expected": "Send is below the textbox and is the next Tab stop.", "actual": "Send is between the 'Feedback' label and the textbox, and Tab from the textbox goes to Settings." }
  ],
  "verdict": "request changes"
}
```
