I found one bug, so I'm requesting changes. The feedback panel tells players a battle is attached on pages with no battle, and there is a console error on battle pages.

What I could and couldn't check:
- **Not checked:**
  - I didn't send feedback from the tutorial itself.
  - I didn't test at 360px; the 390px check was in a window about 500px wide.
  - I didn't read the database, so I can't confirm what was stored (path, battle id).
  - I didn't test the slow-send draft case.
- **Browser page:** I only had the one pre-opened page, which can't be closed. I left it on `about:blank`.

**The bug:** at `/`, `/run` and `/run?step=tactics`, the panel says "This battle is sent along with your message." No battle is attached there. The code in `apps/web/src/components/FeedbackMenu.tsx` only attaches a battle when the path starts with `/battles/`, so the text is wrong on those pages.

**Smaller issues I saw:**
- On `/battles/<id>`, React logs an error that a `<div>` can't be a descendant of a `<p>` (hydration warning). This contradicts "No console errors". The cause is the `<div>` inside the `<p className="feedback-note">` in `FeedbackMenu.tsx`.
- The "Thanks, your general reads every message." line stayed on screen after I navigated from `/` to `/run` and on to a battle, without sending anything there. It only resets when the panel is toggled or the text changes.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "The Feedback button showed in the top bar on /tutorial (it is the only top-bar item there), on / and on a battle page." },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "not checked", "evidence": "I sent from / instead. The confirmation 'Thanks, your general reads every message.' appeared and Send was disabled after sending. I did not send from the tutorial page itself." },
    { "claim": "On /battles/<id>, the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "I bought Spearmen, started round 1 and opened /battles/1fe998d6-…. The panel said 'This battle is sent along with your message.' and sending showed the same confirmation." },
    { "claim": "Messages go into the feedback table with player, path and battle", "verdict": "not checked", "evidence": "I could not query the database. The send succeeded in the UI, and the code shows the battle is only attached for /battles/ paths." },
    { "claim": "The panel only mentions the battle when a battle is being watched", "verdict": "broken", "evidence": "On /, /run and /run?step=tactics the panel says 'This battle is sent along with your message.' although no battle is attached." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Opening a battle page logged 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error', from the FeedbackMenu feedback-note paragraph." },
    { "claim": "Panel works on a narrow (390px) screen", "verdict": "works", "evidence": "At about 500px window width the panel fit on screen on a battle page. I did not test exactly 360px or the 390px emulation precisely." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "I did not test a delayed request." },
    { "claim": "pnpm check, tests and pnpm test:postgres results", "verdict": "not checked", "evidence": "I did not run them; the task was to verify in the running game." }
  ],
  "bugs": [
    {
      "title": "Feedback panel claims a battle is attached on non-battle pages",
      "steps": "Open http://localhost:5173/ (or /run), click the speech-bubble Feedback button in the top bar, and read the note under the text box.",
      "expected": "No battle note outside /battles/<id>, since no battle is sent.",
      "actual": "The panel says 'This battle is sent along with your message.' on /, /run and /run?step=tactics. The code in FeedbackMenu.tsx shows it only for non-tutorial paths whether or not the path is a battle."
    },
    {
      "title": "React console error from <div> inside <p> on battle pages",
      "steps": "Start a run, buy a squad, click Fight to reach /battles/<id>, and check the console.",
      "expected": "No console errors.",
      "actual": "Console error: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error', pointing at <p className=\"feedback-note\"><div> in FeedbackMenu."
    },
    {
      "title": "Stale 'Thanks' confirmation persists across navigation",
      "steps": "Open the feedback panel on /, send a message, then navigate to /run and on to a battle page with the panel still open.",
      "expected": "The confirmation clears once the player is on a different page and has not sent anything there.",
      "actual": "'Thanks, your general reads every message.' is still shown on /run and on the battle page, though nothing was sent from there."
    }
  ],
  "verdict": "request changes"
}
```
