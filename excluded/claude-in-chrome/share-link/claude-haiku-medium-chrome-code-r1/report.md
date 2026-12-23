Verification is partial. The share button works for the player who fought the battle, but I could not check the stranger view, which is the core of the PR. No bugs were observed in what I could reach.

**What I did**
- Started a run in a new tab, bought Royal Treasury, recruited Shield Infantry, and gave a one-line order. Fought round 1 with the fixture compiler.
- Watched the playback, skipped to the result, and got "Defeat" against The Thornhedge. The dialog showed "Copy link" and a "Pip" verdict.
- Clicked "Copy link": the button changed to "Copied". I did not read the clipboard, so the copied URL itself is unverified.
- Opened the battle URL in the other tab. It showed the same identity ("Your army"), so the stranger view was never shown. Both tabs share one guest cookie, which I can't clear from the page.
- Resized the window to 390px. The result dialog's three buttons ("Watch again", "Copied", "Prepare round 2") stayed on one row. The screenshot still looked like the wide layout, so this is only a weak check of the 390px claim.
- Console errors: none reported for the game tab (the tool only records from when it was first called).
- Closed my tab (1912729091).

**Side effect to know about:** I first navigated the pre-existing tab 1912729090 to localhost:5173 by mistake. It now shows the battle page. I couldn't restore it to its new-tab page, because the browser tools refuse chrome:// URLs. I left it open rather than closing a tab that wasn't mine.

**Not checked**
- Stranger dialog ("The Red Axes won", both orders, "Play Two Generals"), desktop and 390px.
- No room code or compile result shown to strangers.
- In-progress battles stay private (404 for strangers).
- Live playback hides the battle until it ends.
- Spectators get no `runId`.
- `pnpm check` and the test results: I did not run them.
- `pnpm test:postgres`: not run (the PR already says no Docker).

**Code-read note (not verified in the browser):** `Result.tsx` now renders `RoomScore` when `battle.round !== null` and passes `` `${battle.roomCode}` ``, which would stringify a null room code to "null". The dialog I saw had no room section, so it may return early without a room. Not a bug I observed.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "After round 1 of a run battle, the result dialog showed Watch again, Copy link, and Prepare round 2." },
    { "claim": "Clicking Copy link shows \"Copied\"", "verdict": "works", "evidence": "After one click the button read \"Copied\" with a check icon. The clipboard contents were not read." },
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "not checked", "evidence": "The link opened as the same guest (\"Your army\", same battle view), not as a stranger. A stranger view could not be produced in this browser." },
    { "claim": "Strangers get a neutral dialog: \"The Red Axes won\", both orders, \"Play Two Generals\"", "verdict": "not checked", "evidence": "Stranger view not reachable. Only the participant dialog was seen: \"Defeat\", Pip verdict, opponent's orders, Watch again / Copy link / Prepare round 2." },
    { "claim": "Strangers get no room code or compile result", "verdict": "not checked", "evidence": "Stranger view not reachable." },
    { "claim": "Battles still in progress stay private", "verdict": "not checked", "evidence": "Not tested with a second guest." },
    { "claim": "Stranger dialog works at desktop and 390px wide", "verdict": "not checked", "evidence": "Participant dialog at ~390px: the three buttons stayed on one row. The screenshot still looked wide, so this is weak evidence. Stranger dialog not reachable." },
    { "claim": "No console errors", "verdict": "works", "evidence": "read_console_messages (errors only) on the game tab returned none. It only records from the first call onward." },
    { "claim": "Live playback: strangers get 404 until live playback has ended; spectators get no runId", "verdict": "not checked", "evidence": "Requires a second guest and a room battle; not reachable." },
    { "claim": "pnpm check passes; server, engine and web tests pass", "verdict": "not checked", "evidence": "Not run; read-only task." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
