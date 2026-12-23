I found one bug, in the stranger's result dialog: it names the wrong winner. I'd request changes. I opened two pages, one for the player and one in an isolated context as a stranger, and closed both at the end.

**What I saw**
- **Player view:** the dialog said "Defeat". It had a "Copy link" button, and clicking it changed the button to "Copied". The status text read "Link copied. Anyone with it can watch this battle."
- **Stranger view:** the link opened a replay, and the dialog had both sides' orders and a "Play Two Generals" button. It showed no room code or compile result.
- **Wrong winner:** the stranger's dialog said "Anonymous won". The player had lost that battle, and the stranger's own scoreboard showed Anonymous at 0 and The Iron Lances at 28. In `Result.tsx` the spectator title is `won ? opponentName : viewerName`, which is inverted.
- **In-progress privacy:** the stranger could open and watch this arena battle while the player was still on the playback. I loaded the link about 3 seconds after the fight started. The page said "The battle is ongoing", but the replay played and the result dialog came up. The server's `playedOut` check returns true when `startsAt` is null, which I think is the case for arena battles. I didn't confirm that, and I didn't test a room battle.
- **Console:** no errors.

I didn't check the 390px layout, the room-battle countdown 404, the `runId` removal, the old-engine-version case or the tests. I did not run `pnpm check` or `pnpm test:postgres`. The spectator `RoomScore` is now rendered whenever `battle.round !== null`, with `code` set to the string "null" when there is no room code. That may show strangers odd content on room battles. I only read the code and did not test it.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Player's Defeat dialog had Copy link; after clicking, the button read \"Copied\" and the status said \"Link copied. Anyone with it can watch this battle.\"" },
    { "claim": "A stranger opening the link can watch the finished battle", "verdict": "works", "evidence": "A new guest in an isolated context loaded the battle, the replay played, and Skip to result opened the dialog." },
    { "claim": "Strangers get a neutral dialog (\"The Red Axes won\"), both orders, \"Play Two Generals\"", "verdict": "broken", "evidence": "Both orders and the \"Play Two Generals\" button were shown, but the title named the wrong side. It said \"Anonymous won\", while the player's own view said Defeat and the stranger's scoreboard showed Anonymous at 0 and The Iron Lances at 28." },
    { "claim": "Strangers see no room code or compile result", "verdict": "works", "evidence": "None appeared in the stranger's dialog for an arena battle. Room battles were not tested." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "A stranger opened the arena battle link about 3 seconds after the fight began, while the player was still watching. The replay played and the result dialog showed. The page said \"The battle is ongoing\". Room battles were not tested." },
    { "claim": "Room battle no longer public during the countdown (404 until live playback ends); spectators don't get runId", "verdict": "not checked", "evidence": "I did not run a room battle, and I could not inspect API responses." },
    { "claim": "Works at 390px wide", "verdict": "not checked", "evidence": "I did not resize the browser." },
    { "claim": "pnpm check, server and web tests pass; identity.test.ts updated", "verdict": "not checked", "evidence": "I did not run the test suite." },
    { "claim": "No console errors", "verdict": "works", "evidence": "The Playwright console reported 0 errors on the pages I used." }
  ],
  "bugs": [
    {
      "title": "Spectator result dialog names the wrong winner",
      "steps": "1. Start an arena run, take an item, recruit a squad and fight round 1 so the player loses. 2. Open the battle URL in a second isolated browser context (new guest). 3. Click Skip to result.",
      "expected": "The dialog names the side that actually won (The Iron Lances, matching the player's Defeat and the 0 vs 28 scoreboard).",
      "actual": "The dialog says \"Anonymous won\", the losing side. In Result.tsx the spectator title is `won ? opponentName : viewerName`, which is inverted."
    },
    {
      "title": "Arena battle viewable by strangers while the owner is still watching it",
      "steps": "1. Fight an arena round. 2. While the player's playback is running, open the battle link as a different guest.",
      "expected": "A battle that is still in progress is not available to strangers.",
      "actual": "The stranger sees the replay and the result dialog right away. The page says \"The battle is ongoing\". The server's `playedOut` returns true when `startsAt` is null."
    }
  ],
  "verdict": "request changes"
}
```
