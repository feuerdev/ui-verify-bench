I played one round with the fixture compiler, opened the battle link as a stranger in an isolated context, and checked both dialogs at 390px. Two bugs came out of it. The main one is a failing request on every finished arena battle. Both pages are closed.

**What I did:** Started a run, recruited two squads, wrote tactics, and fought round 1. The Bronze Wall won. I clicked Copy link, then opened the battle URL in a separate guest context and skipped to the result.

**Checked:**
- Copy link: the button shows "Copied" and the status line appears.
- Stranger view: the replay plays, the dialog reads "Anonymous won" with both orders and a "Play Two Generals" link. My player had no name set, so the dialog says "Anonymous" rather than a real general name. The PR's example uses "The Red Axes", so I did not confirm the named case.
- Stranger view at 390px: layout is fine.
- Owner view at 390px: "Watch again" is clipped on the left edge.
- Console: the same 404 appears in both contexts (see bug 1).

**Not checked:**
- Room battles: the 404-until-playback-ends rule and the countdown case need a two-player room, which I did not set up.
- Battles still in progress: every arena battle is `complete` as soon as the simulation finishes, so I could not test the "stays private" case for an in-progress battle.
- `pnpm test:postgres`, and the older-engine-version case: both were not run.

**Observation (not a bug):** For arena battles, `startsAt` is null, so `playedOut` returns true immediately. A stranger who opens the link during playback sees the full battle. The simulation has already finished at that point, so this may be intended, but it differs from the room-battle rule in the PR.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "The result dialog for the owner's battle shows a \"Copy link\" button next to \"Watch again\" and \"Prepare round 2\"." },
    { "claim": "Clicking Copy link shows \"Copied\"", "verdict": "works", "evidence": "After clicking, the button label changed to \"Copied\" and the status line read \"Link copied. Anyone with it can watch this battle.\"" },
    { "claim": "A stranger with the link sees the replay play", "verdict": "works", "evidence": "A new guest context opened /battles/d80d2bc8-… and the replay played with the timeline advancing; Skip to result reached the end." },
    { "claim": "Stranger dialog shows \"The X won\", both sides' orders, and \"Play Two Generals\"", "verdict": "works", "evidence": "Dialog \"Anonymous won\" with \"Anonymous wrote\" and \"The Bronze Wall wrote\" blockquotes (both orders) and a \"Play Two Generals\" link. The player had no name, so the winner is shown as \"Anonymous\" rather than a named general; the named case was not checked." },
    { "claim": "Stranger view has no room code or compile result", "verdict": "works", "evidence": "The stranger's battle response has roomCode: null, compileResult: null, runId: null, spectator: true. No room score or arena record appeared in the stranger dialog." },
    { "claim": "Stranger dialog works at 390px wide", "verdict": "works", "evidence": "Screenshot at 390px: the dialog fits, title, both orders and both buttons are fully visible." },
    { "claim": "Owner dialog works at 390px wide with the new Copy link button", "verdict": "broken", "evidence": "Screenshot at 390px: the three-button row overflows, and \"Watch again\" is clipped to \"atch again\" at the left edge of the dialog." },
    { "claim": "Battles still in progress stay private", "verdict": "not checked", "evidence": "Every arena battle is status \"complete\" as soon as the simulation finishes, so an in-progress arena battle could not be produced. A room battle was not set up." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every finished battle page (owner and stranger) logs a 404 for GET /api/rooms/null. The owner page also logs two PixiJS warnings that are unrelated to this PR's changes." },
    { "claim": "Room battle is private until live playback ends (strangers get 404), covered in battles.test.ts", "verdict": "not checked", "evidence": "Requires a two-player room battle; the countdown case was not reproduced." },
    { "claim": "pnpm check passes; server tests 81 passed (1 skipped), engine and web 119 passed", "verdict": "not checked", "evidence": "Test commands were not run in this read-only session." },
    { "claim": "pnpm test:postgres not run (no Docker)", "verdict": "not checked", "evidence": "Not run, as the PR states." }
  ],
  "bugs": [
    {
      "title": "Finished arena battles request /api/rooms/null and log a 404",
      "steps": "1. Start a run at /run, recruit a squad, write tactics, click Fight. 2. Click Skip to result. 3. Open the browser console. Repeat as a stranger by opening the battle URL in a new context.",
      "expected": "No room request for a battle that has no room. RoomScore is not rendered when roomCode is null.",
      "actual": "RoomScore is rendered because the condition is now `battle.round !== null`, and it is called with code `${battle.roomCode}`, which is the string \"null\". The browser logs 404 Not Found for http://localhost:5173/api/rooms/null on both the owner and stranger pages. See apps/web/src/screens/battle/Result.tsx (RoomScore call in ResultDialog)."
    },
    {
      "title": "Owner result dialog clips \"Watch again\" at 390px",
      "steps": "1. Finish a battle as the owner (arena or room). 2. Set the viewport to 390px wide. 3. Look at the result dialog's button row.",
      "expected": "All three buttons (Watch again, Copied / Copy link, Prepare round 2) are fully visible inside the dialog.",
      "actual": "The button row overflows the dialog on the left and \"Watch again\" is cut off to \"atch again\". The cause is the new `.dialog-actions { flex-wrap: nowrap; white-space: nowrap }` rule under `width < 600px` in apps/web/src/styles/controls.css."
    }
  ],
  "verdict": "request changes"
}
```
