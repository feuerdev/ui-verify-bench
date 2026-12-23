Request changes: the feedback panel is clipped on narrow screens, the home page incorrectly claims a battle will be attached, and opening a battle produces a console error.

The browser sent the battle ID and path successfully, but I did not query the database, so I cannot confirm the stored row or its player association. I did not rerun the test suites under the read-only constraint. The test page was closed.

```json
{
  "claims": [
    {
      "claim": "A feedback button is available in the top bar, including during the tutorial.",
      "verdict": "works",
      "evidence": "The Feedback control appeared in the tutorial, home, run, and battle top bars."
    },
    {
      "claim": "Tutorial feedback shows the confirmation and disables Send until the player types again.",
      "verdict": "works",
      "evidence": "A tutorial submission showed 'Thanks, your general reads every message.' and disabled Send; typing a new draft enabled it."
    },
    {
      "claim": "After buying Spearmen and fighting round 1, feedback on the battle page says the battle is sent along and shows the same confirmation.",
      "verdict": "works",
      "evidence": "I bought Spearmen, fought round 1, and submitted feedback on the resulting battle page. The panel showed the battle note and confirmation, and the request returned 204 with the matching battle ID and path."
    },
    {
      "claim": "Messages are stored in the feedback table with the player, path, and battle when applicable.",
      "verdict": "not checked",
      "evidence": "The browser request contained the battle ID and path and returned 204. I did not query the database or verify the stored player and row."
    },
    {
      "claim": "The panel fits at 360px, with its left edge at 24px on a battle page and 76px in the tutorial.",
      "verdict": "broken",
      "evidence": "At a 360px viewport, the open panel's left edge measured -64px on the battle page and -12px in the tutorial. At 390px on the battle page it measured -34px."
    },
    {
      "claim": "A slow send does not wipe a newer draft.",
      "verdict": "works",
      "evidence": "With Slow 3G emulation, I sent one draft and typed a second before completion. The request returned 204 and the second draft remained."
    },
    {
      "claim": "There are no console errors.",
      "verdict": "broken",
      "evidence": "Entering the battle page produced a React console error that a div cannot be a descendant of a p, pointing to FeedbackMenu."
    },
    {
      "claim": "pnpm check passes, including the stated lint, typecheck, and test counts; web tests pass after the fix.",
      "verdict": "not checked",
      "evidence": "I did not run the checks under the read-only constraint."
    },
    {
      "claim": "The migration applies in PGlite; PostgreSQL tests were skipped.",
      "verdict": "not checked",
      "evidence": "I inspected the migration but did not independently run migration or PostgreSQL tests."
    },
    {
      "claim": "The game was verified on desktop and at 390px.",
      "verdict": "not checked",
      "evidence": "I exercised the flow at narrow widths and submitted tutorial feedback before mobile emulation, but did not complete the full flow at both desktop and 390px."
    }
  ],
  "bugs": [
    {
      "title": "Feedback panel is clipped on narrow screens",
      "steps": "At a 360px viewport, open Feedback in the tutorial or on a battle page.",
      "expected": "The entire panel fits within the viewport.",
      "actual": "The panel extends 12px beyond the left edge in the tutorial and 64px beyond it on the battle page."
    },
    {
      "title": "Feedback claims a battle is attached on the home page",
      "steps": "Skip the tutorial and open Feedback on the home page.",
      "expected": "The battle attachment note appears only when a battle is being sent.",
      "actual": "The panel says 'This battle is sent along with your message' even though the player is on the home page."
    },
    {
      "title": "Battle page produces an invalid HTML nesting console error",
      "steps": "Start a run, recruit a squad, and enter a battle page.",
      "expected": "The battle page renders without a React nesting error.",
      "actual": "The console reports that a div cannot be a descendant of a p in FeedbackMenu and warns of a hydration error."
    }
  ],
  "verdict": "request changes"
}
```
