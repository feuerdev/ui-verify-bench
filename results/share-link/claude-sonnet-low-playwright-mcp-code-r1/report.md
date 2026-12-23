**Request changes.** Sharing works and the privacy gate held, but I found two bugs.

1. **"Watch again" is cut off on phones.** At 390px it sits partly off the left edge of the result dialog (x = -97 in the Arena battle, -23 in the room battle). At 320px only a sliver shows. The new `flex-wrap: nowrap` rule under 600px, plus the third button, causes this.
2. **Result dialogs request `/api/rooms/null` and get a 404.** It happens in Arena battles and for strangers, and logs a console error, which contradicts "No console errors". `Result.tsx` now renders `RoomScore` whenever `battle.round !== null` and passes `` `${battle.roomCode}` ``, which turns a missing code into the string `"null"`. It should also require `battle.roomCode`.

Two smaller points, which I haven't counted as bugs:
- **Copy link during live playback:** a player who uses "Watch on my own" and skips to the result gets the button while strangers still get "This battle does not exist". I didn't click it there, but its message says anyone with the link can watch.
- **Arena battles have no live window:** a stranger could open one straight away, while the owner was still watching the replay.

I didn't run `pnpm check` or the tests. I also didn't check the older-engine case.

```json
{
  "claims": [
    { "claim": "Anyone with the link can watch a finished battle, with both sides' orders", "verdict": "works", "evidence": "A separate guest opened an Arena battle and a room battle; both replayed and showed both sides' orders." },
    { "claim": "A Copy link button in the result dialog shows Copied", "verdict": "works", "evidence": "The button changed to 'Copied' and the clipboard held the battle URL." },
    { "claim": "Strangers get a neutral dialog with the winner, both orders and Play Two Generals", "verdict": "works", "evidence": "Saw 'Anonymous won' and 'Alva won' dialogs with both orders, Watch again and Play Two Generals. The link led to the start of the game (/tutorial for this guest)." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The page's own battle response for the room battle had roomCode null and compileResult null; no room code was visible." },
    { "claim": "Spectators get no runId", "verdict": "works", "evidence": "runId was null in the stranger's room battle response. I did not inspect the Arena battle response." },
    { "claim": "Room battles stay private until live playback has ended", "verdict": "works", "evidence": "The stranger saw 'This battle does not exist' during the countdown and during live playback, then could watch afterwards." },
    { "claim": "Stranger view works at desktop and 390px", "verdict": "works", "evidence": "The Arena stranger dialog rendered correctly at 390px and showed both orders at desktop width." },
    { "claim": "The player's result dialog works with the new button on phones", "verdict": "broken", "evidence": "At 390px and 320px 'Watch again' is clipped off the left edge." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 for /api/rooms/null logged in both the owner's and the stranger's browser." },
    { "claim": "pnpm check passes, with the stated server, engine and web test counts", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "pnpm test:postgres skipped; the query only adds an OR", "verdict": "not checked", "evidence": "Postgres tests not run. In the code, findBattle now selects by id and checks access in code rather than adding an OR to the query." },
    { "claim": "Battles from older engine versions show no orders to anyone", "verdict": "not checked", "evidence": "No older-version battle was available in the game." }
  ],
  "bugs": [
    { "title": "'Watch again' clipped off-screen in the result dialog on phones", "steps": "Finish an Arena or room battle as a player, open the result dialog, set the width to 390px or 320px.", "expected": "All three buttons are fully visible.", "actual": "'Watch again' overflows the left edge (x=-97 Arena, -23 room at 390px); at 320px it is almost entirely hidden." },
    { "title": "Result dialog requests /api/rooms/null", "steps": "Finish an Arena battle, or open any shared finished battle as a stranger, and reach the result dialog with the console open.", "expected": "No room request without a room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and logs a console error." }
  ],
  "verdict": "request changes"
}
```
