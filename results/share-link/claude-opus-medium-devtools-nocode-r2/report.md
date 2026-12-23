I'm requesting changes. Sharing a finished battle works, but strangers are told the wrong winner, and the share page logs a console error.

**Wrong winner for strangers.**
- **Arena battle:** the Iron Lances won. The player saw "Defeat", and the battle data says side 1 won. A stranger got "Anonymous won", and Anonymous is the player who lost.
- **Room duel:** Alpha won. Alpha saw "Victory", Bravo saw "Defeat", and the battle data says side 0 won. A stranger's dialog says "Bravo won", while the header above it says "Round 1 · Alpha won" with the score at 9 to 0. The dialog names the loser in both cases.

**Console error.** At the end of playback the page requests `/api/rooms/null` and gets a 404, which logs "Failed to load resource … 404". It happens for strangers on both kinds of battle and for the player on their own arena battle. A room player watching their own battle got no error. So the claim of no console errors doesn't hold.

**What works:**
- **Copy link:** it shows "Copied" plus "Link copied. Anyone with it can watch this battle." The browser blocked reading the clipboard, so I couldn't check the copied URL.
- **Stranger view:** the replay plays and the dialog lists both sides' orders, with "Watch again" and "Play Two Generals". The layout is fine at desktop and 390px wide.
- **Hidden data:** the data a stranger receives has no room code, no compile result and no run ID. The player still gets their own.
- **Countdown privacy:** during a room battle's countdown a stranger got "This battle does not exist". After playback ended the battle opened.

**Notes and gaps:**
- An arena battle against mercenaries opened for a stranger while its owner was only 3 seconds into watching it. The fix only covers room battles, so this may be intended. I didn't count it as a bug.
- I didn't recheck a stranger during room playback after the countdown, only during the countdown itself.
- Not checked: `pnpm check`, the test counts and the battles from older engine versions.
- I closed the pages I opened. The blank tab was already there.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Arena defeat dialog and room victory dialog both had 'Copy link'; clicking changed it to 'Copied' with status 'Link copied. Anyone with it can watch this battle.' Clipboard contents could not be read (read permission denied)." },
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest in an isolated browser context opened both an arena battle and a room battle link; replay played and the dialog listed '<side> WROTE' orders for both sides; 'Watch again' restarted the replay." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "Dialog is neutral and has both orders and 'Play Two Generals', but the winner is wrong: room battle won by Alpha (summary winner 0; Alpha saw Victory, Bravo saw Defeat, header 'Round 1 · Alpha won', 9 vs 0) showed 'Bravo won'; arena battle won by The Iron Lances (winner 1, owner saw Defeat) showed 'Anonymous won'." },
    { "claim": "Strangers get no room code or compile result; spectators no longer get the runId", "verdict": "works", "evidence": "Stranger's battle response had roomCode null, compileResult null, runId null, spectator true. Owner's response still had runId and compileResult." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended (room countdown fix)", "verdict": "works", "evidence": "Stranger opening the room battle during the 'Battle starts in 5…' countdown got 'This battle does not exist'; after playback ended the same link loaded. A stranger was not checked during playback after the countdown. An arena battle against mercenaries was visible to a stranger while its owner was 3s into watching it." },
    { "claim": "Works at desktop and 390px wide", "verdict": "works", "evidence": "Stranger dialog at a 390x844 mobile viewport: orders and buttons fit, no overflow." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "GET /api/rooms/null -> 404 ('This room does not exist.') logged 'Failed to load resource ... 404' for the stranger on arena and room battles and for the owner of an arena battle." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "Only verified in the browser." },
    { "claim": "Updated privacy test in identity.test.ts; countdown fix covered in battles.test.ts", "verdict": "not checked", "evidence": "Source code not read." },
    { "claim": "Battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No old-engine battle available." }
  ],
  "bugs": [
    {
      "title": "Shared battle dialog names the loser as the winner",
      "steps": "Player A creates a Friends room and player B joins. A (shield infantry + archers) and B (2 cavalry) lock in; Alpha wins. After playback, open /battles/<id> in a new guest browser and click 'Skip to result'. Same with an arena battle lost to The Iron Lances.",
      "expected": "Dialog says 'Alpha won' (or 'The Iron Lances won'), matching the summary winner and the header",
      "actual": "Dialog says 'Bravo won' while the header shows 'Round 1 · Alpha won' (9 vs 0); the arena battle says 'Anonymous won' though the owner saw Defeat"
    },
    {
      "title": "Battle page requests /api/rooms/null and logs a 404",
      "steps": "Open a finished battle link as a stranger (arena or room battle), or watch your own arena battle to the result",
      "expected": "No request for a room when roomCode is null; no console errors",
      "actual": "GET /api/rooms/null returns 404 {\"error\":\"This room does not exist.\"} and the console logs 'Failed to load resource: ... 404'"
    }
  ],
  "verdict": "request changes"
}
```
