The PR has a bug in the shared-link dialog: it names the loser as the winner. I request changes.

**What I saw**
- **Copy link:** In the result dialog of my round 1 battle, "Copy link" was there. Clicking it changed the button to "Copied" and showed "Link copied. Anyone with it can watch this battle."
- **Shared link, replay:** In a fresh guest browser context, the link played the replay and showed both sides' orders. The dialog had "Watch again" and "Play Two Generals", and no room code or compile result.
- **Shared link, 390px:** The same dialog fit at 390px wide.
- **Wrong winner (bug):**
  - The battle ended 0 vs 46 and the page header said "The Bronze Wall won". The guest's dialog title said "Anonymous won". It looks inverted: the code in `Result.tsx` names the viewer side when the winner isn't the viewer.
  - The PR's "The Red Axes won" example didn't appear in this run, because the opponent here was The Bronze Wall.
- **Console:** No errors in either browser. Warnings only.

**Not checked**
- **In-progress privacy:** I couldn't test that a stranger gets a 404 while a battle is still in progress or during a room countdown. I only opened the link after the battle had finished.
- **Room battles:** I played one arena battle, no room battles.
- **Tests and old battles:** I did not run `pnpm check` or `pnpm test:postgres`. I also didn't check the claim that battles from older engine versions show no orders.
- **Code-only concern:** In `Result.tsx`, `RoomScore` now renders whenever `battle.round !== null`, with `code={`${battle.roomCode}`}`. For a stranger `roomCode` is null, so that would pass the string "null". I did not see this in the game, because my battle showed no room score.

```json
{
  "claims": [
    { "claim": "A 'Copy link' button sits in the result dialog; clicking it shows 'Copied'", "verdict": "works", "evidence": "Round 1 result dialog showed 'Copy link'. Clicking it changed the button to 'Copied' with the status 'Link copied. Anyone with it can watch this battle.'" },
    { "claim": "A second browser (new guest) opening the link plays the replay", "verdict": "works", "evidence": "A guest in an isolated context opened /battles/<id>. The replay played and 'Skip to result' reached the end." },
    { "claim": "Strangers get a neutral dialog ('The Red Axes won'), both orders, 'Play Two Generals'", "verdict": "broken", "evidence": "The guest dialog showed both orders and 'Play Two Generals', but the title said 'Anonymous won' while the header said 'The Bronze Wall won' (0 vs 46). The title names the loser." },
    { "claim": "Strangers see no room code or compile result", "verdict": "works", "evidence": "The guest dialog had no room code, compile result, or Pip message. I only tested an arena battle." },
    { "claim": "The shared dialog works at 390px wide", "verdict": "works", "evidence": "At 390px the dialog fit and showed 'Watch again' and 'Play Two Generals'. The title was still wrong." },
    { "claim": "No console errors", "verdict": "works", "evidence": "0 errors in both browser contexts, warnings only." },
    { "claim": "Battles still in progress stay private; room battles return 404 for strangers until live playback ends", "verdict": "not checked", "evidence": "I only opened the link after the battle had finished and did not test an in-progress or room-countdown battle." },
    { "claim": "pnpm check passes and the tests pass", "verdict": "not checked", "evidence": "I did not run the test suite." },
    { "claim": "pnpm test:postgres skipped; older-engine battles show no orders", "verdict": "not checked", "evidence": "I did not test these." }
  ],
  "bugs": [
    {
      "title": "Shared battle dialog names the loser as the winner",
      "steps": "1. Start a run, recruit one squad, enter orders and fight round 1 (the player lost 0 vs 46 to The Bronze Wall). 2. Open the battle URL in a separate guest browser context. 3. Skip to the result and read the dialog title.",
      "expected": "The title names the winning general, e.g. 'The Bronze Wall won', matching the header 'Round 1 · The Bronze Wall won'.",
      "actual": "The dialog title says 'Anonymous won', which is the losing side. The header on the same page says 'The Bronze Wall won'. Likely cause: `Result.tsx` picks the name with `won ? opponentName : viewerName`, which is inverted for spectators."
    }
  ],
  "verdict": "request changes"
}
```
