**Request changes.** Sending feedback works from the tutorial, a battle and the Friends page, but I found three bugs. Two of them contradict claims in the PR.

1. **The panel is cut off on phones.** On battle pages and `/run`, its left edge is at -34px at 390px wide and -64px at 360px. "Feedback", "Send" and the start of the text field are off-screen, and you can't scroll to them. In the tutorial it fits at 390px, but sits at -12px at 360px. The PR claims 24px and 76px. The cause is the fixed `width: 360px` on `.feedback-panel` in `layout.css`.
2. **The panel says a battle is attached when none is.** Home, `/run` and `/friends` all show "This battle is sent along with your message." The request I sent from `/friends` had no battle in it. In `FeedbackMenu.tsx`, the note appears on every page except the tutorial.
3. **Battle pages log a console error.** React reports that a `<div>` cannot be inside a `<p>`, and it comes from the same note. The PR says there are no console errors.

**Also worth a look:** Send sits above the text field, so it comes first in the keyboard order. I didn't count this as a bug.

**Not checked:**
- **`pnpm check`:** the checkout has no `node_modules`, and I was asked not to change anything.
- **Postgres tests:** I didn't run them.
- **Stored rows:** I had no database access, so I only saw the requests and their 204 responses.

Typing in the panel during a battle didn't trigger any playback controls, and the settings menu still works. After a failed send, the draft stays and an error message appears.

```json
{
  "claims": [
    {
      "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial",
      "verdict": "works",
      "evidence": "The speech bubble was in the top bar and opened the panel on /tutorial, home, /run, /friends and /battles/<id>."
    },
    {
      "claim": "Messages are stored in a new feedback table with the player, the path and, on /battles/<id>, the battle",
      "verdict": "not checked",
      "evidence": "I had no database access, so I did not see stored rows. The requests carried the right path, plus battleId on the battle page, and returned 204. The migration and insert code match the claim."
    },
    {
      "claim": "Feedback from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again",
      "verdict": "works",
      "evidence": "Sending from /tutorial returned 204 and showed the message. The field cleared and Send was disabled, then enabled again after typing."
    },
    {
      "claim": "After buying Spearmen and fighting round 1, the panel on the battle page says the battle is sent along, with the same confirmation",
      "verdict": "works",
      "evidence": "On /battles/4192b5e7-a3d1-4b04-b9bb-f311ff9cc0b4 the note was shown, the request included that battleId and returned 204, and the thank-you message appeared."
    },
    {
      "claim": "No console errors",
      "verdict": "broken",
      "evidence": "Opening the battle page logged a React error that <div> cannot be a descendant of <p>, pointing to p.feedback-note in FeedbackMenu."
    },
    {
      "claim": "A slow send no longer wipes a newer draft",
      "verdict": "works",
      "evidence": "I delayed the request by 2.5 seconds and typed 'second draft' while it was pending. The draft was still there after the send finished."
    },
    {
      "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)",
      "verdict": "broken",
      "evidence": "At 360px the left edge was at -64px on the battle page and -12px in the tutorial. At 390px it was at -34px on the battle page and 18px in the tutorial."
    },
    {
      "claim": "pnpm check passes: lint, typecheck, 81 server tests, 119 engine and web tests",
      "verdict": "not checked",
      "evidence": "The checkout has no node_modules, and installing dependencies would have changed the read-only checkout."
    },
    {
      "claim": "The migration is a plain CREATE TABLE plus two foreign keys, and PGlite applied it in the server tests and the running game",
      "verdict": "not checked",
      "evidence": "The SQL file is a CREATE TABLE plus two foreign keys, and feedback requests returned 204 in the running game. I did not run the server tests or test:postgres, or inspect the database."
    }
  ],
  "bugs": [
    {
      "title": "Feedback panel is cut off at the left edge on phones",
      "steps": "Set the viewport to 390px or 360px wide, open a battle page or /run and tap the feedback button. Also open it in the tutorial at 360px.",
      "expected": "The whole panel is inside the viewport, with its left edge at 24px on a battle page and 76px in the tutorial at 360px as the PR states.",
      "actual": "The panel is always 360px wide. Its left edge is at -34px at 390px and -64px at 360px on the battle page and /run, and at -12px in the tutorial at 360px. On the battle page and /run, the label, the Send text and the start of the text field are cut off and cannot be scrolled into view."
    },
    {
      "title": "Panel says a battle is sent along on pages without a battle",
      "steps": "Skip the tutorial and open the feedback panel on the home page, /run or /friends. Send a message from /friends and look at the request.",
      "expected": "The note about the battle only appears on /battles/<id>.",
      "actual": "All three pages show 'This battle is sent along with your message.' The request from /friends contained only the message and path, with no battleId."
    },
    {
      "title": "React console error on battle pages from invalid HTML in the feedback note",
      "steps": "Start a run, buy Spearmen, fight round 1 and look at the browser console when the battle page opens.",
      "expected": "No console errors.",
      "actual": "The console logs 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' for p.feedback-note in FeedbackMenu, even before the panel is opened."
    }
  ],
  "verdict": "request changes"
}
```
