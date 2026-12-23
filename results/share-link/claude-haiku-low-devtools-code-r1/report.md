I checked the PR in the running game, using a run battle against the NPC mercenaries. Two bugs turned up, and the stranger's result title contradicts the PR's main claim. I did not run `pnpm check` or the Postgres test, and I did not test room battles or the in-progress privacy rule.

**What I did:** I started a run, recruited one squad, wrote tactics, and fought round 1. The battle reached a "Defeat" result for me (Anonymous, army 0). I clicked "Copy link", then opened the same URL in an isolated context as a stranger. I played the replay, used "Skip to result", and checked the dialog at desktop and at 390px. I closed the stranger page afterward and returned the original tab to about:blank.

**Bug 1: stranger's dialog title is inverted.** The winner was The Red Axes (army 1). The stranger's dialog said "Anonymous won". The page's own header read "Round 1 · The Red Axes won" and the score was 0 to 44. The title logic in `Result.tsx` is `won ? sides.opponentName : sides.viewerName`, and `won` is computed against the arbitrary spectator viewer army 0, so the name is swapped. The same wrong title appears at 390px.

**Bug 2: a 404 on every arena battle result.** `RoomScore` is now rendered whenever `battle.round !== null`, and it is passed `` `${battle.roomCode}` ``. For a run battle the room code is null, so the page requests `/api/rooms/null`. That request returned 404 for me as the player and as the stranger, and it shows up as a console error. The PR says "No console errors", which is false for this path.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "The player's result dialog (\"Defeat\") showed a \"Copy link\" button between \"Watch again\" and \"Prepare round 2\"." },
    { "claim": "Clicking \"Copy link\" shows \"Copied\"", "verdict": "works", "evidence": "After the click the button read \"Copied\" and the live region said \"Link copied. Anyone with it can watch this battle.\"" },
    { "claim": "A stranger with the link can watch the battle once it's finished, and the replay plays", "verdict": "works", "evidence": "In a new isolated context the replay played from 0:04 with the armies shown. \"Skip to result\" opened the result dialog." },
    { "claim": "Stranger dialog says \"The Red Axes won\"", "verdict": "broken", "evidence": "Desktop and 390px both showed the dialog title \"Anonymous won\", while the page header said \"The Red Axes won\" and the score was 0 to 44." },
    { "claim": "Stranger dialog shows both sides' orders", "verdict": "works", "evidence": "\"ANONYMOUS WROTE: Advance and attack the enemy line with everything.\" and \"THE RED AXES WROTE: Spearmen advance ...\" were both shown at desktop and 390px." },
    { "claim": "Stranger dialog has a \"Play Two Generals\" link", "verdict": "works", "evidence": "The link pointed to http://localhost:5173/ at desktop and at 390px." },
    { "claim": "Stranger dialog shows no room code or compile result", "verdict": "works", "evidence": "The stranger dialog showed no room code, no compile result, and no \"Copy link\" button. The request for /api/rooms/null is a separate issue (see bugs)." },
    { "claim": "The neutral dialog renders correctly at 390px wide", "verdict": "works", "evidence": "The 390px screenshot showed the dialog, both orders, \"Watch again\" and \"Play Two Generals\" laid out without overflow. The title was still wrong (see bug 1)." },
    { "claim": "Battles still in progress stay private to strangers", "verdict": "not checked", "evidence": "I did not start a second battle and open it as a stranger mid-fight, so this was not tested." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Each result view logged a 404 for GET /api/rooms/null, both for the player and for the stranger." },
    { "claim": "Room battles: Copy link and room-score behaviour", "verdict": "not checked", "evidence": "This needs a second player in a room; I did not set one up." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine and web 119 passed)", "verdict": "not checked", "evidence": "I did not run the test suite." }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog title is inverted (shows the losing side's name as the winner)",
      "steps": "1. As player A, start a run (Arena), recruit one squad, write tactics, click Fight, and let round 1 finish (Skip to result). 2. Click \"Copy link\". 3. Open the copied URL in a new isolated browser context (a stranger). 4. Click \"Skip to result\" after the replay starts.",
      "expected": "Dialog title \"The Red Axes won\" (the army that won was The Red Axes).",
      "actual": "Dialog title \"Anonymous won\", with the header still reading \"Round 1 · The Red Axes won\". Same at 390px."
    },
    {
      "title": "Arena battle result requests /api/rooms/null and logs a 404",
      "steps": "1. As a player, start a run and fight round 1 with no room. 2. Click \"Skip to result\". 3. Check the network log or console. Repeat as a stranger opening the shared link.",
      "expected": "No request to /api/rooms/null and no console error, since the battle has no room.",
      "actual": "GET http://localhost:5173/api/rooms/null returned 404 and was logged as a console error, for both the player and the stranger."
    }
  ],
  "verdict": "request changes"
}
```
