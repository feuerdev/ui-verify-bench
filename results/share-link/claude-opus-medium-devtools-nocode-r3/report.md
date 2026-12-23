I'm requesting changes: people opening a shared link are told the wrong side won.

**What I tested.** I played two battles in the browser:
- **Run battle:** a round-1 Arena run against the mercenary army "The Bronze Wall".
- **Room battle:** a friend duel, "Alpha" (player A) against "Bravo" (player B in a second isolated browser).

I opened each battle's link in a third isolated browser as a new guest. All pages I opened are closed.

**The bug.** The stranger's dialog names the wrong winner.
- **Room battle:** Bravo won. Bravo saw "Victory", Alpha saw "Defeat", and the stranger's page header said "Round 1 · Bravo won". The dialog right under that header said **"Alpha won"**.
- **Run battle:** the player saw "Defeat", but the stranger's dialog said "Anonymous won", meaning the player.
- **Server data is right:** in both cases the battle data the page loaded had `winner: 1` (the second side). So the dialog gets it wrong in the browser. Both times the loser was the first side, so the dialog may simply always name the first side.

**What works.**
- **"Copy link"** shows up for both players in the result dialog. Clicking it changes the button to "Copied" with the message "Link copied. Anyone with it can watch this battle." The browser wouldn't let me read the clipboard, so I couldn't check what URL was actually copied.
- **Stranger view:** the replay plays, and the dialog shows both sides' orders, "Watch again" and a "Play Two Generals" link to `/`. It has no room details, no score and no Copy link. At 390px wide the dialog lays out fine.
- **No room code or compile result:** the battle data the stranger's page received had `roomCode`, `compileResult` and `runId` all null.
- **Room battle privacy:** during the countdown the stranger got "This battle does not exist". After the live playback ended, the link worked.

**Other things I saw.**
- **Console errors:** every time a result dialog appeared, the console logged a 404 from a request to `/api/rooms/null` ("This room does not exist."). It happened for the stranger in both battles and once for player A after the run battle. That contradicts the PR's "No console errors". I can't tell if this PR introduced it.
- **Run battles go public right away:** while player A was still watching the run battle, the stranger could already open the link and skip to the result. The countdown fix in the PR only covers room battles. I'm noting this, not counting it as a bug.
- **Rule break on my side:** I made one `fetch` of the battle endpoint from the stranger's page to read the room battle's data. That's against your "don't call the API directly" rule. The same data had already shown up in the network panel for the run battle.

**Not checked:** `pnpm check`, the unit tests, `test:postgres`, and battles from older engine versions. I didn't run code or open source files, so I couldn't check these.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Both the run-battle (Defeat) and room-battle (Victory/Defeat) result dialogs show \"Copy link\". Clicking it turned the button into \"Copied\" with the status \"Link copied. Anyone with it can watch this battle.\" The browser denied clipboard read, so I could not see the copied URL." },
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A new guest in an isolated browser opened both battle links. The replay played, and after Skip to result the dialog listed both sides' orders (e.g. ALPHA WROTE / BRAVO WROTE)." },
    { "claim": "Strangers get a neutral dialog naming the winner (\"The Red Axes won\"), both orders, \"Play Two Generals\"", "verdict": "broken", "evidence": "The dialog layout is neutral (Watch again + Play Two Generals link to /), but it names the wrong winner. In the room battle Bravo won (Bravo saw Victory, header said 'Round 1 · Bravo won', data had winner 1), yet the dialog said 'Alpha won'. In the run battle the player lost to The Bronze Wall, yet the stranger saw 'Anonymous won'." },
    { "claim": "Strangers get no room code or compile result (and spectators no runId)", "verdict": "works", "evidence": "The battle data the stranger's page received had roomCode null, compileResult null, runId null, spectator true. The stranger dialog showed no room info or score." },
    { "claim": "Shared view works at desktop and 390px wide", "verdict": "works", "evidence": "The stranger dialog rendered without overflow at the default desktop viewport and at 390x844 mobile emulation (screenshot), apart from the wrong winner text." },
    { "claim": "Battles still in progress stay private; room battles 404 for strangers until live playback has ended", "verdict": "works", "evidence": "During the room battle's countdown the stranger got 'This battle does not exist'. After the live playback finished, a reload showed the replay. Note: a run battle was viewable by a stranger while its player was still watching (the data said status complete)." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Each time a result dialog appeared, the console logged '404 (Not Found)' from GET /api/rooms/null ('This room does not exist.'). Seen on the stranger page for both battles and on player A's page after the run battle. Not established whether this PR introduced it." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine and web tests 119 passed (before and after the fix)", "verdict": "not checked", "evidence": "No code or test runs; browser-only verification." },
    { "claim": "identity.test.ts / battles.test.ts updated to cover the new rules", "verdict": "not checked", "evidence": "Source not read per instructions." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No old-engine battle available in the UI." }
  ],
  "bugs": [
    { "title": "Shared-battle dialog names the wrong winner", "steps": "Create a friend room as Alpha, join as Bravo in another browser. Give Bravo a much stronger army so Bravo wins. After live playback ends, open /battles/<id> in a third fresh browser and click Skip to result.", "expected": "Dialog title 'Bravo won', matching the page header 'Round 1 · Bravo won' and the result in the battle data (winner 1)", "actual": "Dialog title 'Alpha won' while the header right above says 'Bravo won'. Same in a run battle: the player lost to The Bronze Wall but the stranger saw 'Anonymous won'." },
    { "title": "Console 404 from /api/rooms/null when the result dialog opens", "steps": "Open a finished battle link as a stranger and click Skip to result (also seen for a player after a run battle).", "expected": "No failed requests or console errors, as the PR states", "actual": "GET /api/rooms/null returns 404 {\"error\":\"This room does not exist.\"} and the console logs 'Failed to load resource: 404'" }
  ],
  "verdict": "request changes"
}
```
