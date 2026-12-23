The pull request has bugs, so I'm requesting changes. The tutorial send and the battle send both work, and the slow-send draft fix holds. The panel layout at 360px does not match the PR's numbers, and the note under the textarea is wrong on pages without a battle.

**What I checked**
- **Tutorial:** the feedback button is in the top bar. Sending "Tutorial feedback test one" shows "Thanks, your general reads every message." and Send disables until you type again. The console is clean on the tutorial.
- **Battle:** I bought Spearmen, wrote orders, fought round 1 to `/battles/bc60d6bc-…`, and sent feedback there. The same confirmation appears, and the panel says the battle is sent along.
- **Slow send:** with Slow 3G, I sent "Draft A slow", then replaced the text with "Draft B newer" before the request finished. The POST returned 204 and "Draft B newer" stayed in the box.
- **Layout:** measured the panel's left edge with the viewport at 360px and 390px. Results are in the table below.
- **Not checked:** I could not open the database, so I did not confirm the `feedback` rows, the player/battle columns, or the migration on a fresh database. I did not run `pnpm check`. I did not test the 10-per-hour throttle or the 2000-character limit.

**Other notes**
- The battle page logs a React error: `<div>` inside `<p>` in the feedback note. The PR's "no console errors" claim is false there.
- The home page logged "A form field element should have an id or name attribute". I did not trace it to this PR.
- Browser state: only one page is open, the one that was already there, now on `/tutorial`. I navigated it but did not open or close any others. I could not close it because it is the last page. I also reset the emulation I had changed.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "Speech bubble shown top right on /tutorial and on the main pages; opening it shows the Feedback form." },
    { "claim": "Tutorial send: 'Thanks, your general reads every message.' shows and Send disables until you type again", "verdict": "works", "evidence": "After sending 'Tutorial feedback test one' the status 'Thanks, your general reads every message.' appeared and Send was disabled with an empty textarea." },
    { "claim": "Battle send on /battles/<id>: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/bc60d6bc-489f-4215-859f-4bdd7f4af16b the note 'This battle is sent along with your message.' shows; sending 'Battle feedback test' shows the same thanks status." },
    { "claim": "Messages go into a feedback table with the player, path and battle", "verdict": "not checked", "evidence": "Could not query the database. The POST /api/feedback returned 204, so the insert succeeded, but I did not see the stored columns." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access from this session." },
    { "claim": "Migration 0015 applies (PGlite and the running game)", "verdict": "works", "evidence": "The running game accepted inserts (POST /api/feedback 204 in the tutorial and battle sends), which requires the table to exist. Fresh-database migration not checked." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "Slow 3G: sent 'Draft A slow', then replaced it with 'Draft B newer' while the request was in flight. Request completed (204) and the textarea still held 'Draft B newer'." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px: battle page panel left edge -64px (right 296px), /friends -64px, tutorial -12px. The screenshot shows the tutorial panel's left border cut off and the battle page panel clipped; the PR's 24px and 76px were not reproduced." },
    { "claim": "Fits at 390px", "verdict": "works", "evidence": "Tutorial at 390px: panel left 18px, right 378px, no horizontal overflow. Battle page at 390px not measured." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Battle page logs '[error] In HTML, <div> cannot be a descendant of <p>' (FeedbackMenu's feedback-note renders a <div> inside a <p>). The tutorial logged no errors." },
    { "claim": "Server tests 81 passed, engine and web tests 119 passed, lint and typecheck pass", "verdict": "not checked", "evidence": "Test suite not run in this session (read-only task)." },
    { "claim": "Feedback is throttled and the message is trimmed and capped at 2000 characters", "verdict": "not checked", "evidence": "Throttle and length limits not exercised." }
  ],
  "bugs": [
    {
      "title": "Feedback panel says a battle is sent on pages with no battle",
      "steps": "Open http://localhost:5173/friends (or /run), click the Feedback speech bubble in the top bar.",
      "expected": "No battle note, since no battle is attached. The note should only appear on /battles/<id>.",
      "actual": "The form shows 'This battle is sent along with your message.' FeedbackMenu shows the note for every path except /tutorial, and the condition is `battleId || pathname !== \"/tutorial\"`."
    },
    {
      "title": "Feedback panel is clipped off the left edge at 360px",
      "steps": "Set the viewport to 360px wide (mobile). Open /battles/bc60d6bc-489f-4215-859f-4bdd7f4af16b, /friends or /tutorial, then click Feedback.",
      "expected": "The whole panel is on screen. The PR claims a left edge at 24px on a battle page and 76px in the tutorial.",
      "actual": "Panel left edge at -64px on the battle page and /friends, and at -12px in the tutorial (right edge 348px). The left border and part of the heading are cut off."
    },
    {
      "title": "Invalid HTML nesting in the feedback note causes a console error",
      "steps": "Open /battles/bc60d6bc-489f-4215-859f-4bdd7f4af16b (any battle page), then click Feedback.",
      "expected": "No console errors.",
      "actual": "Console error: 'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.' The cause is `<p className=\"feedback-note\"><div>...</div></p>` in FeedbackMenu.tsx."
    }
  ],
  "verdict": "request changes"
}
```
