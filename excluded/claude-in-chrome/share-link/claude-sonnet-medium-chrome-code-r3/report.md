I'm requesting changes. The stranger's result dialog names the wrong winner, and a stranger could open an arena battle while its owner was still watching it. The sharing flow otherwise works.

I ran one arena round 1 as player A and opened the battle link in a second tab on `http://[::1]:5173`. That origin has its own guest session. `127.0.0.1` wouldn't load. I viewed the stranger dialog at 390px wide but not at desktop width. I didn't run `pnpm check` or the Postgres tests, and I didn't test a room battle.

- **Copy link:** the button is in the owner's result dialog. My first click showed no change, which I couldn't explain. A second click changed the button to "Copied".
- **Stranger replay and dialog:** the replay played and the dialog listed both sides' orders with a "Play Two Generals" button. There was no room code or compile result. The dialog fits at 390px.
- **Winner in the dialog:** the stranger's dialog said "Anonymous won", but the scoreboard read 0 vs 31 and the page heading read "Round 1 · The Thornhedge won". The owner's dialog said "Defeat". The title code in `Result.tsx` picks the winner's name backwards (`won ? opponentName : viewerName`).
- **In-progress battles stay private:** this is broken. The stranger's tab loaded the battle while the owner's playback was at about 0:15 of 1:01, and it started playing the replay.
- **Room battle countdown:** not checked.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog and clicking it shows \"Copied\"", "verdict": "works", "evidence": "The owner's Defeat dialog showed \"Copy link\". The second click changed the button to \"Copied\". My first click showed no change, and I don't know why. I did not read the clipboard." },
    { "claim": "A second browser (new guest) opening the link sees the replay and a neutral dialog with both orders and \"Play Two Generals\", at desktop and 390px wide", "verdict": "broken", "evidence": "The replay plays and the dialog lists both orders (mine and The Thornhedge's) with \"Play Two Generals\". It fits at 390px, which I saw at 390px only. But the dialog title says \"Anonymous won\" when The Thornhedge won (score 0 vs 31, and the page heading says \"The Thornhedge won\")." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger dialog showed only the title, both orders and the action buttons. No room code, compile result or run record was visible. This was an arena battle, so there was no room code to leak, and I did not check the compile result in the data." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "A new guest opened the battle URL while the owner's playback was at about 0:15 of 1:01. The stranger got the replay and scoreboard instead of a not-found page." },
    { "claim": "A room battle no longer goes public during the countdown (404 until live playback ends)", "verdict": "not checked", "evidence": "I only ran an arena run battle and did not set up a friends room battle." },
    { "claim": "Lint, typecheck, server/engine/web tests pass; Postgres tests skipped", "verdict": "not checked", "evidence": "I did not run the test suites." },
    { "claim": "No console errors", "verdict": "not checked", "evidence": "I did not read the console." }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the loser as the winner",
      "steps": "1. Start an arena run, pick an item, recruit a squad and fight round 1 so that you lose. 2. Open the battle link as a different guest (new session). 3. Let the replay finish, or click Skip to result.",
      "expected": "The dialog title names the winner, \"The Thornhedge won\" (or \"The Red Axes won\" as in the PR). The scoreboard and page heading agree.",
      "actual": "The title says \"Anonymous won\" while the scoreboard shows 0 vs 31 and the heading says \"Round 1 · The Thornhedge won\". The title logic in Result.tsx is inverted: `won ? opponentName : viewerName`."
    },
    {
      "title": "Stranger can open a battle while the owner is still watching it",
      "steps": "1. As player A, fight an arena round. 2. While A's playback is still running (about 0:15 of 1:01), open the battle URL as a different guest.",
      "expected": "The stranger gets a not-found page until the battle has finished.",
      "actual": "The stranger sees the live replay and scoreboard immediately and can skip to the result, which spoils the outcome. The server's playedOut check returns true whenever startsAt or summary is null, and this arena battle seems to be in that case (I did not read the stored values)."
    }
  ],
  "verdict": "request changes"
}
```
