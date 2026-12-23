I found two bugs, so I'm requesting changes. I could not check whether feedback rows reach the `feedback` table, because I'm not allowed to query the database or call the API directly.

- **Wrong note on other pages:** on pages that are neither the tutorial nor a battle, such as the Arena home page, the panel says "This battle is sent along with your message." No battle is sent there. The component shows that text whenever the page isn't the tutorial.
- **Panel clipped at 390px:** on a battle page the panel's left edge is at -34px, so "Feedback", "Send" and the text cut off at the screen edge. This also holds after a reload. The PR says the panel fits at 360px, with its left edge at 24px on a battle page. In the tutorial at 390px the panel fits (left 18px, right 378px).

I also saw that on battle pages the note renders as `<p><div>…</div></p>`, which is invalid HTML. There were no console errors, only two PixiJS texture warnings.

I used the one existing browser tab, so there was no extra page to close. I set it back to `about:blank` at the end. I did not run `pnpm check` or the Postgres tests.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "The speech-bubble icon shows in the top bar on /tutorial, the Arena home page, and the run and battle pages." },
    { "claim": "Sent feedback from the tutorial: confirmation shows, Send disables until you type again", "verdict": "works", "evidence": "Typed a message and sent it. 'Thanks, your general reads every message.' appeared and the Send button looked disabled with an empty textarea. I did not retype to re-enable it." },
    { "claim": "Feedback sent on /battles/<id> says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Bought Spearmen, fought round 1, and sent from /battles/ba7cc5e0-…. The panel said 'This battle is sent along with your message.' and showed the same thanks text." },
    { "claim": "Messages are stored in a new feedback table with player, path and battle", "verdict": "not checked", "evidence": "I may not query the database or call the API, so I could only see the UI confirmation. The code diff shows the insert with those fields." },
    { "claim": "No console errors", "verdict": "works", "evidence": "No error-level console messages. Only two PixiJS texture warnings." },
    { "claim": "Panel fits at 360px; works at 390px wide", "verdict": "broken", "evidence": "At 390px on a battle page the panel's left edge is at -34px (right edge 326px), clipping its left side. It was still -34px after a reload. In the tutorial at 390px it is at 18px." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "not checked", "evidence": "I did not test a delayed request." },
    { "claim": "pnpm check, server tests and web tests pass; pnpm test:postgres skipped", "verdict": "not checked", "evidence": "I did not run the test suites." }
  ],
  "bugs": [
    {
      "title": "Feedback panel says a battle is sent on non-battle, non-tutorial pages",
      "steps": "Open http://localhost:5173/ (Arena) outside the tutorial, click the Feedback icon in the top bar, and read the note under the textarea. The same note shows on /run.",
      "expected": "No battle note, since no battle is attached on these pages.",
      "actual": "The panel says 'This battle is sent along with your message.' The component shows the note whenever the path is not /tutorial, and only the wording of the note depends on the battle."
    },
    {
      "title": "Feedback panel is clipped off the left edge at 390px on battle pages",
      "steps": "Set the viewport to 390px wide, open /battles/<id> and open the Feedback panel. Check the panel's left edge with getBoundingClientRect.",
      "expected": "The whole panel is visible, with its left edge at 0 or more.",
      "actual": "The left edge is at -34px, so the 'Feedback' label, 'Send' and the textarea start are cut off. The PR claims the panel fits at 360px."
    }
  ],
  "verdict": "request changes"
}
```
