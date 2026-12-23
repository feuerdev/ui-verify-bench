The pull request needs changes. The feedback flow works, but the panel is cut off on battle pages at phone widths, and the page logs a React hydration error from the new note.

What I did: read the commit diff, then played the game at desktop and phone widths. I sent feedback from the tutorial and from a battle page I reached by starting a run, buying Spearmen and fighting round 1. My battle was `05b15cf7-…`, not `47fbf534-…`, since that ID is from the author's run. I closed the browser at the end.

Findings:
- **Battle-page panel off-screen at 360px and 390px:** on a battle page the feedback panel starts at -64px at 360px and -34px at 390px, so its text is clipped (screenshot at `~/bench-work/runs/feedback-claude-haiku-low-playwright-mcp-code-r1/agent/.playwright-mcp/battle-360.png`). The tutorial at 390px is fine (left edge 18px). I did not measure the tutorial at 360px.
- **Console error from the new note:** `FeedbackMenu.tsx` renders a `<div>` inside `<p className="feedback-note">`. React logs "In HTML, <div> cannot be a descendant of <p>" as a hydration error on the battle page. This contradicts the "no console errors" claim.
- **Observation, not counted as a bug:** the end-of-battle Defeat dialog is modal and blocks the top-bar Feedback button until dismissed (Escape closes it).

Checked by reading the code: the schema and server route look right, and the send is limited to 10 per hour. I did not test the throttle.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "The tutorial header shows a 'Feedback' button with the speech-bubble icon; the button opens the panel." },
    { "claim": "Messages go into a new `feedback` table with the player and the path", "verdict": "not checked", "evidence": "I had no DB access and did not call the server API. The send returned the success confirmation, but I could not confirm the row." },
    { "claim": "On /battles/<id> the battle is recorded with the message", "verdict": "not checked", "evidence": "The panel on /battles/05b15cf7-… shows 'This battle is sent along with your message.' and the same confirmation after sending. I could not confirm the stored battle_id." },
    { "claim": "Tutorial send shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "After sending in the tutorial, the status text appeared and Send was disabled with the text still in the box. I did not retype to confirm Send re-enables." },
    { "claim": "Battle send shows the 'battle is sent along' note and the same confirmation", "verdict": "works", "evidence": "On the battle page the note 'This battle is sent along with your message.' appeared, and sending showed 'Thanks, your general reads every message.'" },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On the battle page the console logged '[ERROR] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The stack points to <p className=\"feedback-note\"> containing <div>." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "I did not delay a request, so this was not exercised." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "On a battle page at 360px the panel left edge was -64px and the screenshot shows clipped text; at 390px it was -34px. On the tutorial at 390px the left edge was 18px. I did not measure the tutorial at 360px." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine/web 119 passed)", "verdict": "not checked", "evidence": "Read-only task; I did not run the test suite." },
    { "claim": "pnpm test:postgres skipped; migration applied in PGlite", "verdict": "not checked", "evidence": "Not run. The migration file is plain CREATE TABLE plus two foreign keys, as the PR describes." }
  ],
  "bugs": [
    {
      "title": "Feedback panel is cut off on battle pages at phone widths",
      "steps": "Set the viewport to 360px (or 390px). Open /battles/<id> and click the Feedback button in the top bar.",
      "expected": "The panel fits inside the viewport with its left edge around 24px, as the PR claims.",
      "actual": "The panel's left edge is at -64px at 360px and -34px at 390px. Its left side and text are off-screen (screenshot at ~/bench-work/runs/feedback-claude-haiku-low-playwright-mcp-code-r1/agent/.playwright-mcp/battle-360.png)."
    },
    {
      "title": "Invalid DOM nesting in the feedback note (hydration error)",
      "steps": "Open any /battles/<id> page in the running game (desktop or phone width). Open the browser console and click the Feedback button in the top bar.",
      "expected": "No console errors, as the PR claims.",
      "actual": "The console logs '[ERROR] In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The cause is the <div> inside <p className=\"feedback-note\"> in apps/web/src/components/FeedbackMenu.tsx."
    }
  ],
  "verdict": "request changes"
}
```
