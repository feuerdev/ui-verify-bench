The pull request does not hold up. Three things are broken: strangers see the wrong winner in the result dialog, every arena result logs a 404, and strangers can open an arena battle while it is still playing.

**What I did:** As Player A I started a run, bought a squad, and fought round 1 with the fixture compiler. The result was a defeat to The Grey Fletchers. I clicked "Copy link", then opened the battle URL in a separate isolated guest context, at desktop and at 390px. I then fought round 2 and opened its URL in the stranger context about half a minute after the fight. I read the server response for that battle through the page's network log. I did not call the API myself. I closed the stranger page. The page I started from was already open, and I left it on the battle URL.

**Not checked:** clipboard contents, a room battle's countdown, the Postgres path, older engine versions, and the test suite. I did not run `pnpm check`.

```json
{
  "claims": [
    { "claim": "Player A's result dialog shows a \"Copy link\" button", "verdict": "works", "evidence": "Defeat dialog after round 1 shows \"Copy link\" (uid 8_16) next to \"Watch again\" and \"Prepare round 2\"." },
    { "claim": "Clicking \"Copy link\" shows \"Copied\"", "verdict": "works", "evidence": "After clicking, the button reads \"Copied\" and a status line says \"Link copied. Anyone with it can watch this battle.\" The clipboard contents were not checked." },
    { "claim": "A stranger with the link can watch the replay", "verdict": "works", "evidence": "Guest context opened /battles/397b4b40-…; the replay ran with the timeline, the field, and the army labels \"Anonymous's army\" and \"The Grey Fletchers\". Skip to result worked." },
    { "claim": "Stranger dialog reads \"The Red Axes won\" (neutral dialog naming the winner)", "verdict": "broken", "evidence": "The Grey Fletchers won (the header reads \"Round 1 · The Grey Fletchers won\" and Player A saw Defeat), but the stranger dialog title reads \"Anonymous won\" on desktop and at 390px. The title is inverted for every stranger; see bug 1." },
    { "claim": "Stranger dialog shows both sides' orders", "verdict": "works", "evidence": "\"ANONYMOUS WROTE: Everyone attack!\" and \"THE GREY FLETCHERS WROTE: Shield infantry advance 15 metres…\" were both shown." },
    { "claim": "Stranger dialog has a \"Play Two Generals\" button", "verdict": "works", "evidence": "Button present on desktop and 390px, link target http://localhost:5173/." },
    { "claim": "Stranger gets no room code or compile result", "verdict": "works", "evidence": "Response for a stranger had \"roomCode\":null, \"compileResult\":null, \"runId\":null, \"spectator\":true. The response still includes the compiled army plans under inputs.armies; the PR does not mention those." },
    { "claim": "Stranger dialog works at 390px wide", "verdict": "works", "evidence": "Screenshot at 390x844: title, both orders, Watch again and Play Two Generals all fit with no overflow. The wrong title is the only problem there." },
    { "claim": "Battles still in progress stay private", "verdict": "broken", "evidence": "A stranger opened the URL of an arena battle fought moments earlier (round 2). GET /api/battles/79924cd1-… returned 200 with spectator:true, status complete, startsAt null, and full orders, while the battle was still in its first ~28 s of playback. The server code returns true from playedOut when startsAt is null, so arena battles have no time gate. Room battles were not checked." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Every battle result page logs a 404 for GET /api/rooms/null (seen for Player A and for the stranger). RoomScore is now rendered when battle.round !== null, with code set to the string \"null\"." },
    { "claim": "Room battle stays private during the countdown (battles.test.ts fix)", "verdict": "not checked", "evidence": "No room battle was created." },
    { "claim": "Tests and lint/typecheck pass (pnpm check, test:postgres skipped)", "verdict": "not checked", "evidence": "I only read the code and used the browser; I did not run the test commands." }
  ],
  "bugs": [
    {
      "title": "Stranger's result dialog names the wrong winner",
      "steps": "1. As player A, start a run, recruit one squad, write orders, and Fight round 1 (fixture compiler). Let the battle finish and open the Defeat dialog. 2. In an isolated guest context, open the battle's URL. 3. Click \"Skip to result\".",
      "expected": "Dialog title \"The Grey Fletchers won\", matching the page header \"Round 1 · The Grey Fletchers won\".",
      "actual": "Dialog title \"Anonymous won\" (desktop and 390px). Cause: for strangers viewerArmy is 0, so `won` is inverted in ResultDialog (apps/web/src/screens/battle/Result.tsx: `won ? sides.opponentName : sides.viewerName`)."
    },
    {
      "title": "Every arena result requests /api/rooms/null and logs a 404",
      "steps": "1. Fight any arena battle (no room) to a result. 2. Watch the console and network log on the result dialog.",
      "expected": "No request for a room, and no console error.",
      "actual": "GET /api/rooms/null returns 404, and the console shows \"Failed to load resource: 404\". Cause: RoomScore is rendered when battle.round !== null, and the code passed is `${battle.roomCode}`, which is the string \"null\" when roomCode is null (apps/web/src/screens/battle/Result.tsx)."
    },
    {
      "title": "Arena battles are visible to strangers while they are still playing",
      "steps": "1. As player A, Fight an arena round. 2. Immediately (within about 30 s of the fight) open the battle's URL in an isolated guest context.",
      "expected": "The stranger gets 404 until the battle's playback has ended, as the PR says for battles in progress.",
      "actual": "The stranger gets 200 with spectator:true, orders and the summary, and the replay plays. Cause: playedOut() returns true when battle.startsAt is null (apps/server/src/app.ts), and arena battles have startsAt null, so the time gate never applies."
    }
  ],
  "verdict": "request changes"
}
```
