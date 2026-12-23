The share link mostly works, but strangers are shown the wrong winner, so I'm requesting changes. I tested two battles: an Arena run battle against the computer opponent "The Bronze Wall", and a room duel between two guests, "Alpha" and "Bravo". The stranger was a separate isolated browser session.

**What works**
- **Copy link:** the button is in the owner's result dialog for both battle types. Clicking it changes it to "Copied" with "Link copied. Anyone with it can watch this battle." The browser wouldn't let me read the clipboard, so I couldn't check what was actually copied.
- **Stranger view of a finished battle:** the replay plays. The dialog shows both sides' orders, "Watch again" and "Play Two Generals", and nothing else. The data the page loaded had no room code, no compile result and no run ID. The owner's own data still has all three.
- **Room battles stay private until playback ends:** the stranger got "This battle does not exist" during the countdown and again during live playback. After playback ended the battle opened.
- **390px wide:** the stranger dialog fits and nothing overlaps.

**Bugs**
1. **The stranger dialog names the losing side as the winner.** It happened in both battles:
   - Run battle: the header said "The Bronze Wall won in overtime" (0 to 43), the owner saw "Defeat", and the server data said side 1 won. The stranger dialog said "Anonymous won".
   - Room duel: the header said "Alpha won" (12 to 0), Alpha saw "Victory", and the server data said side 0 won. The stranger dialog said "Bravo won".
2. **Every finished battle logs a console error.** The page requests a room with the code `null` (`GET /api/rooms/null`) and gets a 404. This happens for the owner and the stranger, in run battles and room battles. The PR says there are no console errors. I can't tell whether this started with this PR.

**Also worth knowing:** a run battle can be opened by a stranger while the owner is still watching it for the first time. The stranger can then skip ahead to the result. The PR only says room battles wait, so this may be intended.

**Not checked:** `pnpm check`, the test counts, the Postgres tests, and battles from older engine versions. I didn't run commands or read the source, per your instructions.

To read the server responses I saved two or three of them from the browser into the working folder and deleted them right away; no files there were changed. All pages I opened are closed.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Owner's result dialog for both the run battle and the room duel had \"Copy link\". Clicking it in the run battle changed it to \"Copied\" with \"Link copied. Anyone with it can watch this battle.\" The browser denied clipboard reads, so the copied text itself was not checked." },
    { "claim": "Anyone with a battle's link can watch it once it's finished, with both sides' orders", "verdict": "works", "evidence": "A new guest in a separate isolated session opened both battle links. The replay played and the dialog showed both sides' orders under 'X WROTE' headings." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\")", "verdict": "broken", "evidence": "The dialog layout is neutral, but it names the wrong winner. Run battle: header 'The Bronze Wall won in overtime' (0 to 43), owner saw 'Defeat', server data winner 1, stranger dialog 'Anonymous won'. Room duel: header 'Alpha won' (12 to 0), Alpha saw 'Victory', server data winner 0, stranger dialog 'Bravo won'." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's battle data had roomCode null, compileResult null and spectator true. The owner's data had a compileResult and a runId." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "The stranger's data had runId null for the run battle. The owner's data for the same battle had a runId." },
    { "claim": "Room battles stay private during the countdown and until live playback has ended", "verdict": "works", "evidence": "The stranger got 'This battle does not exist' during the 'Battle starts in 5…' countdown and again during live playback. After playback ended the battle loaded." },
    { "claim": "Stranger view works at desktop and 390px wide", "verdict": "works", "evidence": "At 390x844 (mobile) the dialog fits and the buttons are fully visible. The wrong winner name still shows." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "On every finished battle page, for the owner and the stranger, the page requests GET /api/rooms/null, which returns 404 'This room does not exist.', and the console logs 'Failed to load resource: 404'." },
    { "claim": "pnpm check: lint, typecheck, server tests 81 passed, engine/web 119 passed", "verdict": "not checked", "evidence": "No commands run and no source read, per instructions." },
    { "claim": "Updated privacy test in identity.test.ts; countdown fix covered in battles.test.ts", "verdict": "not checked", "evidence": "Source not read, per instructions." },
    { "claim": "pnpm test:postgres skipped", "verdict": "not checked", "evidence": "Not run." },
    { "claim": "Battles from older engine versions show no orders to anyone, as before", "verdict": "not checked", "evidence": "No older-engine battle was available to open." }
  ],
  "bugs": [
    {
      "title": "Stranger result dialog names the losing side as the winner",
      "steps": "Finish a battle (an Arena round 1, or a room duel between two guests). Open the battle link in a separate isolated browser session as a new guest and click 'Skip to result'.",
      "expected": "The dialog names the real winner, matching the header ('The Bronze Wall won in overtime' / 'Alpha won') and the server's summary.result.winner.",
      "actual": "The dialog names the other side: 'Anonymous won' when The Bronze Wall won (winner 1), and 'Bravo won' when Alpha won (winner 0)."
    },
    {
      "title": "Finished battle page requests /api/rooms/null and logs a 404 console error",
      "steps": "Open any finished battle (run or room) as the owner or a stranger, let it reach the result, and check the console and network.",
      "expected": "No room request when there is no room code, and no console errors.",
      "actual": "GET /api/rooms/null returns 404 {\"error\":\"This room does not exist.\"} and the console logs 'Failed to load resource: the server responded with a status of 404'."
    }
  ],
  "verdict": "request changes"
}
```
