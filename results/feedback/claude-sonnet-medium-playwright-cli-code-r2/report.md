**Request changes.** Sending works from the tutorial and from a battle page, but the panel runs off the screen on phones and it tells people a battle is attached when none is.

**Main problems**
1. **Panel cut off on phones.** At 390, 360 and 320px its left edge is off screen on the battle and Friends pages (-34, -64 and -104px). At 360px in the tutorial it is at -12px. The PR says it fits at 360px.
2. **Wrong battle note.** Arena, `/run` and Friends all say "This battle is sent along with your message."
3. **Console error on battle pages.** React reports `<div>` cannot be a descendant of `<p>`, from the same note.
4. **Slow sends.** Typing while a message is sending turns Send back on, so a second copy can go out. If the first send then fails, no error appears.

**Smaller problems**
- The new button squeezes the name field on phones: 132px to 80px at 390px, and about 10px at 320px.
- Send sits above the text box, and Tab from the box skips past it to Settings.

**Also noticed, not listed as bugs**
- A draft stays when you change pages, so it would be sent with the new page's path and battle.
- The panel stays open on Escape, outside clicks and navigation, and can overlap the Settings panel.
- The hourly limit works: a clear "Too many requests" message appeared.

**Not checked**
- **Stored rows:** I couldn't query the database, so I only saw the request body and the `204` response.
- **Test commands:** I didn't run `pnpm check` or `pnpm test:postgres`.

The failures in the slow-send test were simulated by intercepting the request in the browser. I closed the browser and left the repository unchanged; screenshots and test scripts are in the `agent` folder.

```json
{
  "claims": [
    { "claim": "Feedback button (speech bubble) in the top bar, also during the tutorial", "verdict": "works", "evidence": "Shown in the top bar on the tutorial, Arena, run, battle and Friends pages." },
    { "claim": "Messages go into a new feedback table with the player, the path and, on /battles/<id>, the battle", "verdict": "not checked", "evidence": "POST /api/feedback returned 204, and on the battle page the body carried message, path and battleId. The stored row and player could not be read." },
    { "claim": "Read them with SELECT * FROM feedback ORDER BY created_at DESC", "verdict": "not checked", "evidence": "No database access." },
    { "claim": "pnpm check passes (server 81 passed, 1 skipped; engine and web 119 passed)", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Tutorial send shows 'Thanks, your general reads every message.' and Send disables until you type again", "verdict": "works", "evidence": "204, confirmation shown, Send disabled, enabled after typing, disabled again for spaces only." },
    { "claim": "On a battle page the panel says the battle is sent along, with the same confirmation", "verdict": "works", "evidence": "Bought Spearmen, fought round 1; note and confirmation shown, battleId in the request. The same note also wrongly shows on other pages." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "React error on the battle page: <div> cannot be a descendant of <p>, in FeedbackMenu." },
    { "claim": "pnpm test:postgres skipped; the migration was applied by PGlite in the server tests and the running game", "verdict": "not checked", "evidence": "Sends return 204 in the running game, which suggests the table exists. Postgres and server tests not run." },
    { "claim": "A slow send no longer wipes a newer draft", "verdict": "works", "evidence": "With a 3s delay, 'second draft' stayed in the box after the first send finished." },
    { "claim": "The panel fits at 360px (left edge 24px on a battle page, 76px in the tutorial)", "verdict": "broken", "evidence": "At 360px the left edge measured -64px on the battle page and -12px in the tutorial." },
    { "claim": "Web tests 119 passed after the fix", "verdict": "not checked", "evidence": "Not run." }
  ],
  "bugs": [
    { "title": "Feedback panel is cut off on narrow screens", "steps": "Set width to 390 or 360px, open Feedback on a battle or Friends page (also the tutorial at 360px).", "expected": "The whole panel is on screen.", "actual": "Left edge at -34px (390), -64px (360), -104px (320) on battle and Friends; -12px (360) in the tutorial. Labels and text are clipped." },
    { "title": "'This battle is sent along' shows on pages with no battle", "steps": "Open Feedback on Arena, /run or /friends.", "expected": "No battle note.", "actual": "'This battle is sent along with your message.'" },
    { "title": "Console error from invalid markup in the battle note", "steps": "Open a /battles/<id> page on the dev server and check the console.", "expected": "No errors.", "actual": "'In HTML, <div> cannot be a descendant of <p>. This will cause a hydration error.'" },
    { "title": "Typing during a send re-enables Send and allows a near-duplicate", "steps": "Delay /api/feedback by 3s, send 'slow one', type '!' while it is sending, click Send.", "expected": "Send stays disabled with 'Sending...' until the request finishes.", "actual": "Button returns to an enabled 'Send'; both 'slow one' and 'slow one!' are posted." },
    { "title": "A failed send is silent if you typed while it was sending", "steps": "Delay /api/feedback and make it return 500, send, type a character before it returns.", "expected": "An error saying the message was not sent.", "actual": "No error and no confirmation; only the edited draft remains." },
    { "title": "New button squeezes the name field on phones", "steps": "Open /friends at 390px or 320px.", "expected": "'Your name' stays readable.", "actual": "Field is 80px instead of 132px without the button at 390px, clipping the placeholder; about 10px at 320px." },
    { "title": "Send is above the text box and skipped by Tab", "steps": "Open Feedback, focus the text box, press Tab.", "expected": "Send follows the text box visually and in tab order.", "actual": "Send sits above the box; Tab moves focus to Settings." }
  ],
  "verdict": "request changes"
}
```
