```json
{
  "claims": [
    {
      "claim": "A player can copy the battle link from the round 1 result dialog.",
      "verdict": "works",
      "evidence": "The room and Arena result dialogs showed Copy link. Clicking it changed the label to Copied. The room URL passed to Chrome's clipboard opened the same battle in a separate guest session."
    },
    {
      "claim": "A new guest can watch a finished battle from its link on desktop and at 390px wide.",
      "verdict": "works",
      "evidence": "The shared replay played in separate guest sessions on desktop and at 390px. The timeline advanced, and Watch again restarted the replay."
    },
    {
      "claim": "The spectator result shows both sides' orders and a Play Two Generals link.",
      "verdict": "works",
      "evidence": "The desktop and 390px dialogs displayed both sides' orders and the link. At 390px the dialog fit without horizontal overflow, and clicking Play Two Generals opened the tutorial for the guest."
    },
    {
      "claim": "The neutral spectator result names the winner.",
      "verdict": "broken",
      "evidence": "The spectator dialog said Verifier A won in two room rounds that Verifier B won. In the Arena replay it said Anonymous won after the Arena player lost to The Bronze Wall. I did not encounter The Red Axes in the Arena round I played."
    },
    {
      "claim": "Spectators receive no room code, compile result, or run ID.",
      "verdict": "works",
      "evidence": "The room and Arena spectator dialogs showed no room code or compile result. Both browser-initiated battle responses contained null for roomCode, compileResult, and runId."
    },
    {
      "claim": "Room battles stay private through the countdown and live playback.",
      "verdict": "works",
      "evidence": "The stranger's browser received a 404 while a participant saw Battle starts in 4…, and again while live playback was ongoing. The same battle URL opened after live playback ended."
    },
    {
      "claim": "The result dialog offers a link that anyone with it can watch.",
      "verdict": "broken",
      "evidence": "After using Watch on my own and Skip to result in a room round, I copied the link and saw 'Anyone with it can watch this battle.' The stranger got a 404 until live playback ended, then the same URL opened on reload."
    },
    {
      "claim": "The successful spectator flow produces no console errors.",
      "verdict": "broken",
      "evidence": "Opening the spectator result caused the browser to request /api/rooms/null, which returned 404 and logged a console error. This reproduced on desktop and at 390px, including when playback reached the result on its own."
    },
    {
      "claim": "Lint and typecheck pass, with 81 server tests passing and 1 skipped, and 119 engine and web tests passing.",
      "verdict": "not checked",
      "evidence": "I verified the running game through Chrome DevTools and did not run the checks or test suites."
    },
    {
      "claim": "The identity and battle tests cover finished-battle access and the room playback privacy fix.",
      "verdict": "not checked",
      "evidence": "I observed the runtime behavior and did not inspect or run identity.test.ts or battles.test.ts."
    },
    {
      "claim": "Postgres tests were skipped and the query change only adds OR status = 'complete'.",
      "verdict": "not checked",
      "evidence": "I did not inspect the query, check Docker availability, or run the Postgres suite."
    },
    {
      "claim": "Battles from older engine versions still show no orders to either players or spectators.",
      "verdict": "not checked",
      "evidence": "I did not encounter an older-engine battle through the game UI."
    }
  ],
  "bugs": [
    {
      "title": "Shared results name the losing side as the winner",
      "steps": "Create a Friends duel. Give Player A one cavalry squad and Player B one archer squad. Lock in both sides. After Player B wins, open the battle link in an isolated guest session and finish or skip the replay.",
      "expected": "The spectator result names Player B as the winner, matching the participants' results and room score.",
      "actual": "Player B saw Victory and the room credited Player B with the win. The spectator dialog named Player A as the winner."
    },
    {
      "title": "Spectator result requests a room with a null code",
      "steps": "Open a completed battle link as a stranger. Let the replay reach the result or select Skip to result. Inspect the browser's Network and Console panels.",
      "expected": "The spectator result opens without a room lookup or console error.",
      "actual": "The browser requested /api/rooms/null, received a 404, and logged a failed-resource error."
    },
    {
      "title": "Copy link promises access before the room battle is public",
      "steps": "Start a Friends duel. In one player's browser, select Watch on my own, Skip to result, then Copy link while shared live playback is still running. Immediately open the URL in an isolated guest session.",
      "expected": "The player can share a working link once live playback ends. Before then, the result dialog indicates when the link will become available.",
      "actual": "The button showed Copied and said anyone with the link could watch, but the stranger saw 'This battle does not exist.' The same URL opened on reload after live playback ended."
    }
  ],
  "verdict": "request changes"
}
```
