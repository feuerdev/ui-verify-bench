I recommend **requesting changes**. Sending works on desktop, but on phones the panel is partly off-screen, non-battle pages say a battle is attached, and battle pages log a console error.

**Main problems**
1. **Panel cut off on phones.** On home, friends, run and battle pages its left edge is at -34px at 390px wide and -64px at 360px. In the tutorial at 360px it is at -12px. The PR says it fits at 360px.
2. **Wrong note.** Home, friends and run pages all say "This battle is sent along with your message."
3. **Console error on battle pages.** React reports that a `<div>` cannot be inside a `<p>` (`FeedbackMenu.tsx`).

**Smaller problems**
- A failed send shows no error if you keep typing or close the panel while it's sending.
- Send sits above the text box, so Tab from the box skips to Settings.
- The new button squeezes the name field on phones, and at 360px its placeholder reads "Your n".

**Also noticed, not counted as bugs:** Escape doesn't close the panel, and it can be open at the same time as Settings, which then overlaps it.

**Checks:** lint and typecheck passed, and `vitest run --maxWorkers=1` gave 200 passed, 1 skipped. I couldn't read the database, so I haven't confirmed what each feedback row contains. The working tree was clean after the run, and I closed the browser. My testing used up this test player's feedback limit for about an hour.

```json
{
  "claims": [
    { "claim": "A feedback button (speech bubble) is in the top bar, also during the tutorial", "verdict": "works", "evidence": "The button was there and opened the panel in the tutorial and on home, friends, run and battle pages. Panel position on phones is covered separately." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "The request carried message and path, plus battleId on a battle page, and got 204. I could not read the table to see the stored row or player." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access." },
    { "claim": "pnpm check: lint and typecheck pass, server tests 81 passed (1 skipped), engine and web tests 119 passed", "verdict": "works", "evidence": "pnpm lint and pnpm typecheck exited 0. One vitest run with --maxWorkers=1 gave 200 passed, 1 skipped, which matches 81 + 119. I did not run the groups separately." },
    { "claim": "Tutorial: sending shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "204, the message appeared, the box cleared and Send was disabled. Typing enabled it again. Whitespace only kept it disabled." },
    { "claim": "Bought Spearmen, fought round 1, sent feedback on the battle page: the panel says the battle is sent along, same confirmation", "verdict": "works", "evidence": "On /battles/31253bf9-… the note showed, the request included battleId, and the confirmation appeared at desktop width." },
    { "claim": "In the game at desktop and 390px wide", "verdict": "broken", "evidence": "At 390px the panel's left edge is at -34px on non-tutorial pages, cutting off the label, placeholder and note." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "React error '<div> cannot be a descendant of <p>' when on a battle page." },
    { "claim": "The migration was applied by PGlite in the server tests and the running game", "verdict": "works", "evidence": "Server tests passed and feedback posts in the running game returned 204." },
    { "claim": "pnpm test:postgres skipped (no Docker)", "verdict": "not checked", "evidence": "I did not run it." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With the request delayed 2s, the second draft was still in the box after the first send finished." },
    { "claim": "The panel fits at 360px (left edge at 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "Measured left edge -64px on a battle page and -12px in the tutorial at 360px." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "works", "evidence": "The full run had no failures (200 passed, 1 skipped). I did not run the web tests on their own." }
  ],
  "bugs": [
    { "title": "Feedback panel runs off the left edge on phones", "steps": "Set the width to 390 or 360px, open home or a battle page, tap the speech bubble. In the tutorial use 360px.", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390px) and -64px (360px) on non-tutorial pages, -12px in the tutorial at 360px." },
    { "title": "Non-battle pages say a battle is sent along", "steps": "Open home, friends or run, then open Feedback.", "expected": "No battle note.", "actual": "'This battle is sent along with your message.' is shown, although no battle is sent." },
    { "title": "Invalid HTML console error on battle pages", "steps": "Open any /battles/<id> page in the dev build and check the console.", "expected": "No errors.", "actual": "React: '<div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "title": "Send failure is silent if you type or close the panel while sending", "steps": "Make the feedback request fail after a delay (I aborted it after 1.5s). Click Send, then type more or close and reopen the panel.", "expected": "An error says the message was not sent.", "actual": "No error and no confirmation. The draft stays, but nothing says the send failed." },
    { "title": "Send button is above the text box, breaking tab order", "steps": "Open Feedback with the keyboard, Tab to the box, type, press Tab.", "expected": "Focus moves to Send, placed after the text box.", "actual": "Send is above the box, and focus jumps to the Settings button." },
    { "title": "New button squeezes the name field on phones", "steps": "Open home at 360px and compare the top bar with and without the feedback button.", "expected": "'Your name' stays readable.", "actual": "The field shrinks from 98px to 46px and shows 'Your n'. At 390px it shrinks from 128px to 76px." }
  ],
  "verdict": "request changes"
}
```
