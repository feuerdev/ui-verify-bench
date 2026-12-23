I've closed the pages and finished testing. I recommend **requesting changes**: sharing works, but I found two bugs that this PR introduces.

1. **"Watch again" is cut off on phones.** At 390px, a player's arena result dialog shows only "h again", because the rest of the button is off the left edge. The new `@media (width < 600px)` rule in `controls.css` stops the three buttons from wrapping.
2. **Result dialogs request a room that doesn't exist.** Arena results, and every stranger's view, call `GET /api/rooms/null`, which returns 404 and logs a console error. In `Result.tsx`, the condition for `RoomScore` changed from `battle.roomCode` to `battle.round !== null`.

The privacy behaviour held up in a room battle between Alice and Bob. A stranger got "This battle does not exist" during the countdown and during live playback. Afterwards they saw both sets of orders, with no room code, compile result or `runId`.

I did not check:
- `pnpm check` or the test suites
- `pnpm test:postgres`
- battles from older engine versions
- what "Copy link" actually puts on the clipboard (I only saw "Copied")

```json
{
  "claims": [
    { "claim": "Anyone with the link can watch a finished battle with both sides' orders", "verdict": "works", "evidence": "A new guest opened an arena link and a room link; both showed both sides' orders after the battle." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied' when clicked", "verdict": "works", "evidence": "Present in arena and room dialogs. Clicking it in the arena dialog showed 'Copied' and the status 'Link copied. Anyone with it can watch this battle.' Clipboard contents were not read. At 390px the added button pushes 'Watch again' off the dialog (see bugs)." },
    { "claim": "Strangers get a neutral dialog (winner, both orders, 'Play Two Generals'), at desktop and 390px", "verdict": "works", "evidence": "'Anonymous won' at desktop and 390px for the arena battle; 'Bob won' at 390px for the room battle. Both had both orders, 'Watch again' and 'Play Two Generals'." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The room battle response in the stranger's browser had roomCode null and compileResult null." },
    { "claim": "Spectators do not get the runId", "verdict": "works", "evidence": "runId was null in both the arena and room responses to the stranger." },
    { "claim": "Battles in progress stay private; strangers get 404 until live playback ends", "verdict": "works", "evidence": "The stranger saw 'This battle does not exist' during the room countdown and again during live playback, then could watch it afterwards. The in-progress window of an arena battle was not tried." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null returned 404 and logged a console error on the owner's arena result and on the stranger's result views." },
    { "claim": "pnpm check, server tests and engine/web tests pass", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR on status", "verdict": "not checked", "evidence": "Postgres tests were not run. The diff actually drops the participant filter from the query and does the access check in code." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "No older-version battle was available." }
  ],
  "bugs": [
    { "title": "'Watch again' clipped off the result dialog at 390px", "steps": "Set a 390x844 viewport, fight an arena round and wait for the result dialog.", "expected": "All three buttons are fully visible.", "actual": "Only 'h again' of 'Watch again' is visible; the button runs past the dialog's left edge next to 'Copy link' and 'Prepare round 2'." },
    { "title": "Result dialog requests /api/rooms/null (404, console error)", "steps": "Finish an arena battle and view the result, or open any shared battle link as a stranger. Watch the console and network.", "expected": "No room request when there is no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404. RoomScore now renders whenever battle.round is not null." }
  ],
  "verdict": "request changes"
}
```
