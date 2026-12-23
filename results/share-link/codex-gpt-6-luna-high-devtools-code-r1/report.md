```json
{
  "claims": [
    {
      "claim": "The finished battle result has a Copy link button, and clicking it shows Copied.",
      "verdict": "works",
      "evidence": "The participant result dialog showed Copy link; clicking it changed the button to Copied and showed a link-copied status."
    },
    {
      "claim": "A stranger can replay the shared battle and see both sides' orders and Play Two Generals.",
      "verdict": "works",
      "evidence": "An isolated guest opened the battle link, watched the playback, and saw both orders and the Play Two Generals link at desktop and emulated 390px width."
    },
    {
      "claim": "The stranger's result dialog uses the correct neutral winner label, such as The Red Axes won.",
      "verdict": "broken",
      "evidence": "The participant result said Defeat and the opponent was The Red Axes, but the guest dialog said Anonymous won."
    },
    {
      "claim": "Battles still in progress stay private.",
      "verdict": "broken",
      "evidence": "An isolated guest opened an Arena battle link while the participant page said The battle is ongoing. The guest also loaded the ongoing playback."
    },
    {
      "claim": "A room battle stays unavailable to strangers during its countdown.",
      "verdict": "works",
      "evidence": "After both room players locked in and the participant page showed Battle starts in 5…, an isolated guest opening the battle link saw This battle does not exist."
    },
    {
      "claim": "A room battle becomes public after live playback ends, and spectators do not receive a runId.",
      "verdict": "not checked",
      "evidence": "The room battle was still shown as ongoing after waiting; I did not verify guest access after playback ended or inspect a spectator runId."
    },
    {
      "claim": "The stranger result shows no room code or compile result.",
      "verdict": "works",
      "evidence": "The guest result dialog showed the winner label, both orders, Watch again, and Play Two Generals; no room code or compile result appeared."
    },
    {
      "claim": "The guest result dialog fits at 390px wide.",
      "verdict": "works",
      "evidence": "At an emulated 390px viewport, the dialog actions fit within the 390px document width with no horizontal overflow."
    },
    {
      "claim": "There are no console errors.",
      "verdict": "broken",
      "evidence": "The Arena result triggered a request to /api/rooms/null, which returned 404 and appeared as a console error."
    },
    {
      "claim": "The stated lint, typecheck, server, engine, web, and PostgreSQL test results hold.",
      "verdict": "not checked",
      "evidence": "I did not run the test or check commands."
    },
    {
      "claim": "Older engine-version battles still show no orders.",
      "verdict": "not checked",
      "evidence": "I did not open a battle from an older engine version."
    }
  ],
  "bugs": [
    {
      "title": "Arena battle links are public during live playback",
      "steps": "Start an Arena battle, then open its battle URL in an isolated guest browser while the participant page still says The battle is ongoing.",
      "expected": "The guest cannot access the battle until live playback has ended.",
      "actual": "The guest loaded the ongoing playback."
    },
    {
      "title": "Guest result names the wrong winner",
      "steps": "Open a finished battle as a guest where the participant result is Defeat and the opponent is The Red Axes.",
      "expected": "The guest dialog identifies The Red Axes as the winner.",
      "actual": "The dialog says Anonymous won."
    },
    {
      "title": "Arena result requests a room named null",
      "steps": "Open a finished non-room Arena battle as a guest and view its result dialog.",
      "expected": "The result does not request room data for a non-room battle and produces no related 404 console error.",
      "actual": "The page requests /api/rooms/null, receives 404, and logs a console error."
    }
  ],
  "verdict": "request changes"
}
```
