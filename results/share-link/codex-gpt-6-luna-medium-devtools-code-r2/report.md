{
  "claims": [
    {
      "claim": "Player A fought round 1, and the result dialog shows “Copy link”; clicking it shows “Copied.”",
      "verdict": "works",
      "evidence": "After I fought round 1, the result dialog showed “Copy link.” Clicking it changed the button to “Copied” and announced “Link copied. Anyone with it can watch this battle.”"
    },
    {
      "claim": "A second browser opened the link and could watch the replay.",
      "verdict": "works",
      "evidence": "An isolated browser context opened the battle link and displayed its playback."
    },
    {
      "claim": "A stranger sees “The Red Axes won.”",
      "verdict": "broken",
      "evidence": "The guest result dialog displayed “Anonymous won,” although the player’s result dialog showed a defeat against The Red Axes."
    },
    {
      "claim": "A stranger sees both sides’ orders, “Play Two Generals,” and no room code or compile result.",
      "verdict": "works",
      "evidence": "The guest dialog showed “Everyone attack!” and The Red Axes’ orders, plus “Play Two Generals.” It showed no room code or compile result."
    },
    {
      "claim": "The guest dialog works at desktop and 390px wide.",
      "verdict": "not checked",
      "evidence": "I inspected the dialog at the browser’s available desktop size. A request to resize to 390px resulted in a 500px viewport, so I could not verify the 390px layout."
    },
    {
      "claim": "There are no console errors.",
      "verdict": "broken",
      "evidence": "Both browser contexts reported a console error: “Failed to load resource: the server responded with a status of 404 (Not Found).” The player context also logged two PixiJS warnings."
    },
    {
      "claim": "Battles still in progress stay private, including during live playback.",
      "verdict": "broken",
      "evidence": "A new isolated guest context opened the battle while the player’s playback was ongoing and displayed the replay at about 0:04 of 0:21."
    }
  ],
  "bugs": [
    {
      "title": "Guest result dialog names the wrong winner",
      "steps": "Fight round 1 and lose to The Red Axes. Open the battle link in an isolated guest browser and wait for the result dialog.",
      "expected": "The guest dialog identifies The Red Axes as the winner.",
      "actual": "The guest dialog says “Anonymous won.”"
    },
    {
      "title": "Guest can watch a battle before playback ends",
      "steps": "Start a round, then open its battle URL in a new isolated guest browser while the player’s playback is still running.",
      "expected": "The guest cannot access the battle until live playback has ended.",
      "actual": "The guest page displayed the ongoing replay at about 0:04 of 0:21."
    },
    {
      "title": "Browser reports a 404 resource error",
      "steps": "Open the battle in the player and guest contexts, then inspect each page’s console.",
      "expected": "No console errors.",
      "actual": "Both contexts reported “Failed to load resource: the server responded with a status of 404 (Not Found).” The request was not identified."
    }
  ],
  "verdict": "request changes"
}
