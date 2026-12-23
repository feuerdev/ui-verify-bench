**Request changes.** Sending works, but the panel is cut off on phones, the "battle is sent along" note appears where no battle is sent, and battle pages log a console error.

**Bugs, most serious first**

1. **The panel runs off the left edge on phones.** Its left edge sits at -64px at 360px wide on `/` and `/friends`, -34px at 390px on a battle page and -12px at 360px in the tutorial. Labels and typed text are cut off. The PR says it fits at 360px, with the left edge at 24px or 76px.
2. **False "This battle is sent along with your message."** It shows on `/`, `/run`, `/friends` and `/lab`. The request from `/friends` carried no `battleId`. The condition at `apps/web/src/components/FeedbackMenu.tsx:47` only excludes the tutorial.
3. **Console error on battle pages:** `<div> cannot be a descendant of <p>`, from the same block in `FeedbackMenu.tsx`.
4. **A slow send can be submitted twice.** Typing while "Sending..." shows turns the button back into an enabled "Send", and clicking it sends a second request. `send.reset()` in `onChange` causes this.

**Smaller observations, not counted as bugs**
- The Send button sits above the text box, which looks unintended.
- After a battle, the Defeat dialog blocks the top bar, so you have to dismiss it (for example with "Watch again") before sending feedback about that battle.

**About my run:** `pnpm check` passed, but it also installed 239 packages into the repository's `node_modules` first, while the game was running from that checkout. `git status` showed no changes afterwards. The test messages I sent are still in the game's feedback table. I closed the browser.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Present and opens in the tutorial and on normal and battle pages." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle; readable with the given SELECT", "verdict": "not checked", "evidence": "Requests carried the path, plus battleId on a battle page, and returned 204. I did not query the database, so stored rows and the player column are unverified." },
    { "claim": "pnpm check: lint and typecheck pass, server 81 passed (1 skipped), engine and web 119 passed", "verdict": "works", "evidence": "Lint and typecheck passed; 200 tests passed and 1 skipped in total, matching 81 + 119. I did not break the total down by package or use --maxWorkers=1." },
    { "claim": "Tutorial send shows the thanks message and Send disables until you type again", "verdict": "works", "evidence": "Saw the message and a disabled Send; typing enabled it again." },
    { "claim": "On /battles/<id> after round 1 the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "Bought Spearmen and fought round 1; the note showed, battleId was sent, the response was 204 and the thanks message appeared." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On the battle page: '<div> cannot be a descendant of <p>' hydration error." },
    { "claim": "pnpm test:postgres skipped: no Docker", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "Migration is a plain CREATE TABLE plus two foreign keys, applied by PGlite in tests and the running game", "verdict": "works", "evidence": "0015_feedback.sql matches the description; server tests passed and feedback posts returned 204. Real Postgres was not checked." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a delayed request, 'second draft' stayed in the box. The double-send problem in the same flow is listed under bugs." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Left edge -64px at 360px on battle, home and friends pages, and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "The PR gives 119 for engine and web together elsewhere; I only confirmed the overall total of 200 passed." }
  ],
  "bugs": [
    { "title": "Feedback panel is clipped off-screen on phones", "steps": "Set the width to 360px (or 390px on a battle page) and open Feedback.", "expected": "The whole panel is visible.", "actual": "Left edge at -64px (360px, home, friends, battle), -34px (390px, battle), -12px (360px, tutorial)." },
    { "title": "Note claims a battle is attached on non-battle pages", "steps": "Open Feedback on /, /run, /friends or /lab.", "expected": "No battle note.", "actual": "'This battle is sent along with your message.' is shown, though no battleId is sent." },
    { "title": "Invalid DOM nesting logs a console error on battle pages", "steps": "Open any /battles/<id> page with the console open.", "expected": "No errors.", "actual": "'<div> cannot be a descendant of <p>' from FeedbackMenu." },
    { "title": "Typing during a slow send allows a second submission", "steps": "Delay POST /api/feedback, click Send, type one more character, click Send again.", "expected": "Send stays disabled while a request is pending.", "actual": "The button shows an enabled 'Send' and a second request is sent." }
  ],
  "verdict": "request changes"
}
```
