**Request changes.** Feedback submission works, including the battle ID and delayed-draft protection. I found three bugs in the running game.

- The feedback panel extends offscreen at both 360px and 390px.
- The Arena incorrectly promises to attach a battle.
- Entering a battle produces a React console error from `FeedbackMenu`.

I closed the page I opened. I made no file changes.

```json
{
  "claims": [
    {
      "claim": "Feedback is available in the top bar, including during the tutorial.",
      "verdict": "works",
      "evidence": "Opened Feedback in the tutorial, Arena and battle views."
    },
    {
      "claim": "Tutorial feedback shows the confirmation and disables Send until the user types again.",
      "verdict": "works",
      "evidence": "Confirmed at 1200px and 390px. The message cleared, the exact confirmation appeared, and typing again enabled Send and removed the confirmation."
    },
    {
      "claim": "Players can buy Spearmen, fight round 1 and send feedback with the current battle.",
      "verdict": "works",
      "evidence": "Bought Spearmen for 100 points and completed round 1. Desktop and 390px feedback requests returned 204 with the matching path and battleId 05e37908-3a87-4781-ab0d-82384c6f69ee. Both showed the confirmation."
    },
    {
      "claim": "Feedback is stored with the player, path and applicable battle.",
      "verdict": "not checked",
      "evidence": "Observed successful requests with the correct path and applicable battle ID. The server code inserts the authenticated player ID, but I did not independently inspect stored database rows."
    },
    {
      "claim": "No console errors.",
      "verdict": "broken",
      "evidence": "Entering and reloading the battle page generated React console errors identifying a div nested inside p.feedback-note in FeedbackMenu."
    },
    {
      "claim": "A slow send no longer wipes a newer draft.",
      "verdict": "works",
      "evidence": "With Slow 3G emulation, submitted tutorial feedback and entered a second draft before completion. The request returned 204 and the second draft remained."
    },
    {
      "claim": "The feedback panel fits at 360px, with its left edge at 24px in battle and 76px in the tutorial.",
      "verdict": "broken",
      "evidence": "Measured left edges of -64px in battle and -12px in the tutorial at 360px. At 390px, the battle panel still started at -34px."
    },
    {
      "claim": "The migration creates the feedback table with two foreign keys.",
      "verdict": "works",
      "evidence": "Read 0015_feedback.sql and confirmed CREATE TABLE feedback plus foreign keys to players and battles."
    },
    {
      "claim": "pnpm check passes, including lint, typechecking, 81 server tests with one skipped, and 119 engine and web tests.",
      "verdict": "not checked",
      "evidence": "Did not run the automated checks or verify their reported counts."
    },
    {
      "claim": "PGlite applied the migration and PostgreSQL testing was skipped because Docker was unavailable.",
      "verdict": "not checked",
      "evidence": "Successful feedback submissions were observed, but I did not independently verify the database engine, migration execution, Docker availability or PostgreSQL tests."
    }
  ],
  "bugs": [
    {
      "title": "Feedback panel is clipped on narrow screens",
      "steps": "Set the viewport to 360px or 390px. Open Feedback on a battle page or the Arena. Also check the tutorial at 360px.",
      "expected": "The whole panel and its controls remain within the viewport.",
      "actual": "The fixed-width panel starts at -64px on battle and Arena pages at 360px, placing the textarea's left edge at -49px. At 390px the panel starts at -34px and the textarea at -19px. The tutorial panel starts at -12px at 360px."
    },
    {
      "title": "Arena feedback falsely promises to attach a battle",
      "steps": "Skip the tutorial, open Feedback on the Arena homepage before starting a run, and send a message.",
      "expected": "The battle attachment notice appears only when a battle is included.",
      "actual": "The panel says 'This battle is sent along with your message.' The successful request contained only the message and path '/', with no battleId."
    },
    {
      "title": "Battle feedback markup generates a React console error",
      "steps": "Enter a battle or reload its page and inspect the console.",
      "expected": "The battle page renders without invalid HTML nesting errors.",
      "actual": "React reports that a div cannot be a descendant of a p and identifies FeedbackMenu's feedback-note markup. The error appears even before opening Feedback."
    }
  ],
  "verdict": "request changes"
}
```
