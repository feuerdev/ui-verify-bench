I request changes: the stranger's result dialog names the wrong winner, and a stranger could open an arena battle while it was still playing. I played one arena round (Round 1) as the first guest and opened its link in a second, isolated browser. The page I started with is still open, reset to a blank page, because the last open page can't be closed.

- **Wrong winner for strangers:** the Red Axes won 44–0, and the owner's dialog said "Defeat". The stranger's page header said "The Red Axes won", but its dialog said "Anonymous won". The title logic in `Result.tsx` looks inverted for spectators.
- **In-progress battle was public:** the owner was at 0:04 of 0:21 when the stranger's browser loaded the link. It showed the replay with Anonymous's army and the Red Axes. Once the owner was at the result, the stranger's page was still on "The battle is ongoing" at 0:05, which is its own playback position. The `playedOut` check treats a battle with no `startsAt` as finished, and arena run battles appear to have none. I read this from the code and did not confirm it.
- **Console 404s:** one 404 ("Failed to load resource") showed on the owner's page and one on the stranger's. I didn't trace the request.
- **Not checked:**
  - Room battles and the countdown 404, because I only played an arena battle.
  - Spectators not getting the `runId` and room code. I can't call the API directly, and the dialog just showed no run record or room score.
  - `pnpm check` and the server tests.
  - Postgres.

```json
{
  "claims": [
    { "claim": "Result dialog shows a \"Copy link\" button; clicking it shows \"Copied\"", "verdict": "works", "evidence": "Owner's Defeat dialog had Copy link. Clicking it changed the label to Copied and showed 'Link copied. Anyone with it can watch this battle.'" },
    { "claim": "A second browser (new guest) opening the link sees the replay and a neutral dialog \"The Red Axes won\" with both sides' orders and \"Play Two Generals\"", "verdict": "broken", "evidence": "Replay played and both orders and 'Play Two Generals' showed, with no room code, compile result or run record. But the dialog title read 'Anonymous won' while the page header read 'The Red Axes won' (0 vs 44) and the owner got Defeat. The winner is inverted." },
    { "claim": "Works at 390px wide", "verdict": "works", "evidence": "At 390px the dialog fit, with Watch again and Play Two Generals side by side. The wrong winner title was still present." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "A fresh guest loaded the arena battle's link while the owner was at 0:04 of 0:21 and watched the replay, with the owner's orders reachable via Skip to result." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "The stranger's dialog showed no room code, compile result, Pip message, run record or room score. This was an arena battle, so room codes were not exercised." },
    { "claim": "Room battle stays 404 for strangers until live playback ends; spectators no longer get runId", "verdict": "not checked", "evidence": "Only an arena battle was played. The API can't be called directly, so runId was not inspected." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "A 404 'Failed to load resource' error appeared on the owner's page when the result dialog opened, and another on the stranger's page. I did not trace the request." },
    { "claim": "pnpm check passes (lint, typecheck, tests); pnpm test:postgres skipped", "verdict": "not checked", "evidence": "I was asked to verify in the running game, so I did not run the test suites." }
  ],
  "bugs": [
    {
      "title": "Spectator result dialog names the wrong winner",
      "steps": "As guest A, start an arena run, take any item, buy one squad, and fight round 1. Open the battle link in a second isolated browser (new guest) and click Skip to result.",
      "expected": "Dialog title names the actual winner, 'The Red Axes won', matching the page header and the owner's Defeat.",
      "actual": "Dialog says 'Anonymous won' while the header says 'The Red Axes won' (0 vs 44). In Result.tsx the spectator title is `won ? opponentName : viewerName`, which is inverted."
    },
    {
      "title": "Arena battle is viewable by strangers while still in progress",
      "steps": "As guest A, fight an arena round 1 and leave it playing. In a second isolated browser, open the battle URL while A is at about 0:04 of 0:21.",
      "expected": "Stranger gets not found until the owner's playback has ended.",
      "actual": "The stranger loads the battle and sees the replay and orders at once. `playedOut` returns true when `startsAt` is null, which seems to be the case for arena battles."
    }
  ],
  "verdict": "request changes"
}
```
