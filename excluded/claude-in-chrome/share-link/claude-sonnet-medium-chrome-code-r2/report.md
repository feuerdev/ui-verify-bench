I found one bug: a stranger's result dialog names the wrong winner. I'm requesting changes.

I played an arena round as player A and lost to The Bronze Wall, 0 to 46. I then opened the battle link in a second browser identity, `http://[::1]:5173`. That has a separate cookie jar from `localhost`, so the server treated it as a different guest. The dialog said "Anonymous won". The Bronze Wall won, as the 0–46 scoreboard behind the dialog showed. The cause is in the diff: `Result.tsx` picks `won ? sides.opponentName : sides.viewerName` for the spectator title, which is inverted.

I didn't run the in-progress privacy check or the room-battle claims. I didn't test the 390px layout properly either, because the window resize may not have changed the viewport.

```json
{
  "claims": [
    {
      "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"",
      "verdict": "works",
      "evidence": "As player A the result dialog showed \"Copy link\". After I clicked it the button read \"Copied\". I did not read the clipboard contents."
    },
    {
      "claim": "Anyone with a finished battle's link can watch it, with both sides' orders",
      "verdict": "works",
      "evidence": "A second guest identity (`[::1]:5173`, separate cookies) opened the link and the replay played. After skipping to the result, the dialog showed both sides' orders (\"Charge the enemy\" and the Bronze Wall text)."
    },
    {
      "claim": "Strangers get a neutral dialog (\"The Red Axes won\", both orders, \"Play Two Generals\") and no room code or compile result",
      "verdict": "broken",
      "evidence": "The dialog showed both orders and a \"Play Two Generals\" button, and no room code, compile result or Pip message. But the title said \"Anonymous won\" when the Bronze Wall had won (0 vs 46). The winner name is inverted."
    },
    {
      "claim": "Works at desktop and 390px wide",
      "verdict": "not checked",
      "evidence": "Desktop was fine apart from the title bug. I resized the window to 390px, but the screenshot looked the same width as desktop, so I can't say the narrow layout was exercised."
    },
    {
      "claim": "Battles still in progress stay private; a room battle stays 404 for strangers until live playback ends; spectators no longer get the runId",
      "verdict": "not checked",
      "evidence": "I only tested a finished arena battle. I did not test an in-progress battle, a room battle, or the API response, and I was not allowed to call the API directly."
    },
    {
      "claim": "pnpm check, server/engine/web tests and no console errors; pnpm test:postgres skipped",
      "verdict": "not checked",
      "evidence": "I did not run the test suite and did not read the console."
    }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the loser as the winner",
      "steps": "1. As guest A, start a Bronze arena run, take any item, recruit a squad, write orders and fight round 1. Lose to The Bronze Wall (0 vs 46). 2. Open the battle URL as a different guest (for example `http://[::1]:5173/battles/<id>`, which has separate cookies from `localhost`). 3. Click \"Skip to result\".",
      "expected": "The title names the actual winner, \"The Bronze Wall won\". The scoreboard shows 0 vs 46 in the Bronze Wall's favour.",
      "actual": "The dialog title says \"Anonymous won\", naming the losing side. In `Result.tsx` the spectator title is `won ? sides.opponentName : sides.viewerName`, which is inverted (`won` is true when the winner is `sides.viewer`)."
    }
  ],
  "verdict": "request changes"
}
```
