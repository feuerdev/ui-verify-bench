The feedback panel is clipped on the tutorial at 360px: its left edge is 12px outside the viewport. I recommend changes for that bug.

The read-only and no-comment instructions prevented submitting feedback, buying units, and fighting a round. I also did not run the test suites or inspect the database or migration. The page I opened was closed.

```json
{
  "claims": [
    {
      "claim": "A feedback button appears in the top bar, including during the tutorial.",
      "verdict": "works",
      "evidence": "The tutorial top bar had a Feedback control that opened a form. Send was disabled while empty and enabled after I typed a draft."
    },
    {
      "claim": "Tutorial feedback can be sent, shows a thank-you message, and disables Send until more text is entered.",
      "verdict": "not checked",
      "evidence": "I did not submit feedback under the read-only and no-comment instructions."
    },
    {
      "claim": "Feedback is stored in a new feedback table with the player, path, and battle on battle pages.",
      "verdict": "not checked",
      "evidence": "I did not submit feedback or query the database."
    },
    {
      "claim": "Buying Spearmen, fighting round 1, and sending feedback on a battle page includes the battle and shows confirmation.",
      "verdict": "not checked",
      "evidence": "I did not change game data or submit feedback."
    },
    {
      "claim": "The panel fits at 360px, with its left edge at 76px in the tutorial and 24px on a battle page.",
      "verdict": "broken",
      "evidence": "On the tutorial at a 360px viewport, the form's left edge measured -12px and its left side was visibly clipped. I did not check a battle page."
    },
    {
      "claim": "A slow send does not wipe a newer draft.",
      "verdict": "not checked",
      "evidence": "I did not send feedback or delay a submission."
    },
    {
      "claim": "There are no console errors.",
      "verdict": "works",
      "evidence": "The console showed no errors during the tutorial interactions and viewport checks I performed; other flows were not checked."
    },
    {
      "claim": "pnpm check and the reported server, engine, and web tests pass.",
      "verdict": "not checked",
      "evidence": "I did not run the checks or test suites."
    },
    {
      "claim": "The migration creates the table and two foreign keys and was applied by PGlite.",
      "verdict": "not checked",
      "evidence": "I did not inspect the migration, database, or test results."
    }
  ],
  "bugs": [
    {
      "title": "Feedback panel is clipped on the tutorial at 360px",
      "steps": "Open the tutorial, set the viewport to 360px wide, and open Feedback in the top bar.",
      "expected": "The whole feedback panel fits within the viewport.",
      "actual": "The form extends 12px beyond the left edge, clipping the panel."
    }
  ],
  "verdict": "request changes"
}
```
