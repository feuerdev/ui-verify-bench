The feedback button works from the tutorial and from a battle page, but the panel shows a wrong message on other pages. I found one bug.

- **Wrong note on non-battle pages:** On `/` (and any page that isn't `/tutorial` or `/battles/<id>`), the panel says "This battle is sent along with your message." No battle is sent there.
  - The code in `apps/web/src/components/FeedbackMenu.tsx` shows the note when `battleId || pathname !== "/tutorial"`, and falls back to the battle text.
  - The same block puts a `<div>` inside a `<p>`. That logs a React console error ("In HTML, <div> cannot be a descendant of <p>… hydration error") as soon as a battle page renders. This contradicts "No console errors".
- **Not checked:**
  - I could not read the `feedback` table, because I may not call the API or the database directly. So I did not confirm that the player, path and battle are stored.
  - I could not set the viewport below 500px wide, so I did not test 390px or 360px. The panel measured left edge 76px, right edge 436px at 500px wide, with no horizontal overflow.
  - I did not test the delayed-send draft case, `pnpm check`, or `pnpm test:postgres`.
- **Close pages:** Only one tab exists, and the tool won't close the last one, so it is still open.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Feedback button visible in the top bar on /tutorial, / and /battles/<id>; the panel opens." },
    { "claim": "Sending from the tutorial shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "Typed 'test one' on /tutorial and clicked Send. The status text appeared and Send was disabled, with the textbox empty." },
    { "claim": "On a battle page the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "After buying Spearmen and fighting round 1, on /battles/d0c47383-… the panel says 'This battle is sent along with your message.' Sending 'battle msg' showed the same thanks text." },
    { "claim": "Messages are stored in a feedback table with player, path and battle", "verdict": "not checked", "evidence": "I may not call the API or read the database, so I could not see the stored rows. The UI showed success only." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Console error on the battle page: '<div> cannot be a descendant of <p>' from FeedbackMenu's feedback-note paragraph." },
    { "claim": "Panel fits at 390px and 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "not checked", "evidence": "The viewport could not go below 500px wide. At 500px the panel spans 76 to 436px and the page does not overflow horizontally." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "I did not set up a delayed request. The code uses onSuccess: setMessage(current => current === sent ? '' : current), which looks correct." },
    { "claim": "pnpm check passes (lint, typecheck, tests)", "verdict": "not checked", "evidence": "I did not run it, since this was a read-only verification in the running game." }
  ],
  "bugs": [
    {
      "title": "Feedback panel says a battle is sent on pages that are not a battle",
      "steps": "Open http://localhost:5173/ (or any non-tutorial, non-battle page), click the Feedback speech bubble in the top bar, and read the text under the textarea.",
      "expected": "No battle note on non-battle pages. Only /battles/<id> says the battle is sent along.",
      "actual": "It says 'This battle is sent along with your message.' on the Arena page, though no battle is attached. The condition `battleId || pathname !== \"/tutorial\"` in FeedbackMenu.tsx is wrong, and the `<div>` inside `<p>` also logs a React DOM-nesting console error on battle pages."
    }
  ],
  "verdict": "request changes"
}
```
