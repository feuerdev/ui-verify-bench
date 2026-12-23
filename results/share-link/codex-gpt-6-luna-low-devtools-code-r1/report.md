```json
{
  "claims": [
    {
      "claim": "A finished battle can be shared by link, and the result dialog has a Copy link button.",
      "verdict": "works",
      "evidence": "The result dialog showed Copy link; clicking it changed the button to Copied and showed a confirmation that anyone with the link can watch."
    },
    {
      "claim": "A stranger can watch a finished battle and see both sides' orders in a neutral result dialog.",
      "verdict": "works",
      "evidence": "An isolated browser opened the battle, played it, and showed Anonymous won with both sides' orders and a Play Two Generals link."
    },
    {
      "claim": "Spectators do not see a room code or compile result.",
      "verdict": "works",
      "evidence": "The spectator result dialog showed neither item."
    },
    {
      "claim": "A battle still in progress stays private, including during live playback.",
      "verdict": "broken",
      "evidence": "A stranger opened a new battle as its playback began. The page showed “The battle is ongoing,” and a fetch initiated from that page returned HTTP 200 with spectator details and status complete. This was repeatable for arena battles with startsAt null."
    },
    {
      "claim": "The spectator result dialog works at 390px wide.",
      "verdict": "works",
      "evidence": "At 390px, the dialog displayed both orders and its Watch again and Play Two Generals buttons without clipping."
    },
    {
      "claim": "There are no console errors.",
      "verdict": "broken",
      "evidence": "The participant result flow logged a 404 resource error. The spectator result flow also logged a 404 resource error. PixiJS warnings appeared during playback."
    },
    {
      "claim": "pnpm check and the listed server, engine, and web test counts pass.",
      "verdict": "not checked",
      "evidence": "I did not run tests."
    },
    {
      "claim": "The postgres tests could not run because Docker was unavailable.",
      "verdict": "not checked",
      "evidence": "I did not check Docker or run the postgres tests."
    },
    {
      "claim": "Older engine-version battles show no orders, as before.",
      "verdict": "not checked",
      "evidence": "I did not test a battle from an older engine version."
    }
  ],
  "bugs": [
    {
      "title": "Arena battle is public before playback ends",
      "steps": "Start an arena battle, then open its battle URL in a fresh isolated browser while playback is underway. The observed battle had startsAt null.",
      "expected": "A stranger should receive 404 until live playback ends.",
      "actual": "The stranger's page displayed “The battle is ongoing”; a browser-side request returned HTTP 200 with spectator details while playback was still underway."
    }
  ],
  "verdict": "request changes"
}
```
