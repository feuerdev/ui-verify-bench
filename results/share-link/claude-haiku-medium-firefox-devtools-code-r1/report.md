I checked the PR in the running game with one owner tab and one stranger tab (a separate guest cookie on `[::1]`). Four of the PR's claims fail: the stranger's result title is wrong, in-progress battles are visible to strangers, and the new CSS clips a button at 390px. I did not run `pnpm check` or the Postgres test, and I did not test a room battle, so those are marked not checked.

**What I observed**

- **Copy link (owner, finished run battle):** the button is in the result dialog. Clicking it changes it to "Copied" with the status text "Link copied. Anyone with it can watch this battle." The URL is `/battles/<id>`.
- **Stranger view:** the link replays the battle to the end. The dialog shows both sides' orders and a "Play Two Generals" link to `/`. There is no arena record and no room score. The page also requests `/api/rooms/null`, which returns 404. Nothing renders from that request, but it is a stray call.
- **Wrong winner for strangers:** the replay ends 0–46 for The Bronze Wall, and the header reads "Round 1 · The Bronze Wall won". The dialog title reads "Anonymous won". In the code, `battleDetail` gives every non-participant `viewerArmy = 0`, and `Result.tsx` decides the title with `won = winner === sides.viewer`. A stranger therefore always gets the opposite side's name in the title.
- **In-progress battles:** round 2 was at 0:00 when I opened its link as a stranger. The stranger page loaded the battle and showed "The battle is ongoing" with the live field, not a 404.
- **Layout:** the stranger dialog fits at 390px with no horizontal overflow. The owner's dialog at 390px clips "Watch again" off the left edge (left edge at −41px, showing "h again"), and it cannot be scrolled to.
- **Console:** no error-level messages on either page.

**Not checked**

- `pnpm check` and `pnpm test:postgres`: I did not run them.
- Room battles (two players, countdown, Copy link during countdown): I did not test them, so the 404-during-countdown claim is only covered by the in-progress finding above.
- `runId` hidden from spectators: the arena record is absent from the stranger dialog, but I did not inspect the data.
- Battles from older engine versions: not tested.
- I did not inspect API response bodies. Observations come from the rendered pages and the request list.

**Other notes**

- The owner's dialog said "Without orders the troops just charged" after I submitted orders in both rounds. I did not investigate this, and it may be fixture-related rather than part of this PR.
- I set the owner tab's viewport to 390×844 for the layout check and did not restore it. I closed the stranger tab I opened. The owner tab was already open before I started.

```json
{
  "claims": [
    { "claim": "A \"Copy link\" button sits in the result dialog", "verdict": "works", "evidence": "Finished run battle result dialog (desktop and 390px) shows Watch again, Copy link, and the Continue button." },
    { "claim": "Clicking Copy link shows \"Copied\"", "verdict": "works", "evidence": "After click the button reads \"Copied\" and the status text reads \"Link copied. Anyone with it can watch this battle.\" Clipboard write was not separately verified." },
    { "claim": "Strangers with the link can watch the battle once it is finished, and the replay plays", "verdict": "works", "evidence": "Stranger guest on [::1]:5173 opened /battles/e4ce6593-... and the replay played from 0:00 to 0:45 and ended on the result dialog." },
    { "claim": "Stranger dialog is neutral: \"The Red Axes won\"-style title naming the winning general", "verdict": "broken", "evidence": "Replay and header say The Bronze Wall won (0–46), but the dialog title says \"Anonymous won\". Same at 390px. Cause: viewerArmy is 0 for every non-participant, so the title names the wrong side." },
    { "claim": "Stranger dialog shows both sides' orders", "verdict": "works", "evidence": "Dialog shows \"Anonymous wrote\" with the owner's orders and \"The Bronze Wall wrote\" with the opponent's orders." },
    { "claim": "Stranger dialog has a \"Play Two Generals\" button", "verdict": "works", "evidence": "Link \"Play Two Generals\" with href to the home page, present at desktop and 390px." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "No room score, arena record, or compile result is shown in the stranger dialog. A stray request to /api/rooms/null returned 404 (not visible)." },
    { "claim": "Battles still in progress stay private (strangers get a 404 until live playback has ended)", "verdict": "broken", "evidence": "Round 2 owner fight started at 0:00. Stranger opened the battle URL and saw the battle page with \"Round 2 · The battle is ongoing\" and the live field, not a 404." },
    { "claim": "Result dialog works at desktop and 390px wide for strangers", "verdict": "works", "evidence": "Stranger dialog fits at 390px with no horizontal overflow (scrollWidth 390). Layout is fine, though the title is wrong (see above)." },
    { "claim": "No console errors", "verdict": "works", "evidence": "list_console_messages at level error returned no messages on either page during the checks." },
    { "claim": "Spectators no longer receive runId", "verdict": "not checked", "evidence": "No ArenaRecord is shown to the stranger, but I did not inspect the data, to avoid calling the API directly." },
    { "claim": "Room battle Copy link during countdown gives strangers a 404 until playback ends (battles.test.ts)", "verdict": "not checked", "evidence": "Needs a room with two players. The in-progress run battle was visible to strangers (see the in-progress claim)." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed, engine/web 119 passed)", "verdict": "not checked", "evidence": "Not run in this read-only session." },
    { "claim": "pnpm test:postgres: OR status = 'complete' query", "verdict": "not checked", "evidence": "No Docker/Postgres; not run." },
    { "claim": "Battles from older engine versions show no orders to anyone (not fixed)", "verdict": "not checked", "evidence": "No older-engine battle was available to test." }
  ],
  "bugs": [
    {
      "title": "Stranger result dialog names the wrong winner",
      "steps": "1) As guest A, finish a run battle (Arena > Start a run > take an item > recruit > Next: Tactics > Fight > Skip to result). 2) Copy the battle URL from the URL bar. 3) Open it as guest B (a different cookie, e.g. the same app on [::1]:5173 instead of localhost). 4) Let the replay finish.",
      "expected": "Dialog title names the winning general, e.g. \"The Bronze Wall won\", matching the header \"Round 1 · The Bronze Wall won\".",
      "actual": "Dialog title reads \"Anonymous won\" while the header reads \"The Bronze Wall won\" (army 1 won). The title is always wrong for strangers because viewerArmy is 0 for non-participants and Result.tsx compares winner to sides.viewer."
    },
    {
      "title": "Battles still in progress are visible to strangers",
      "steps": "1) As guest A, start a battle and click Fight (round 2 of a run). 2) Copy the battle URL while the replay is at 0:00. 3) Open the URL as guest B before the battle ends.",
      "expected": "Stranger gets a 404 until live playback has ended (per the PR's stated fix).",
      "actual": "Stranger sees the battle page with \"Round 2 · The battle is ongoing\" and the live field playing."
    },
    {
      "title": "Result dialog's Watch again button is clipped off-screen at 390px",
      "steps": "1) As the owner, finish a run battle. 2) Set the viewport to 390px wide. 3) Look at the result dialog's action row.",
      "expected": "Watch again, Copy link, and Prepare round N are all visible and reachable.",
      "actual": "Watch again starts at x = -41px, so the screenshot shows \"h again\" cut off at the left edge. The nowrap flex row from controls.css overflows the dialog and the button cannot be scrolled to."
    },
    {
      "title": "Stranger page requests /api/rooms/null",
      "steps": "1) Open a finished non-room battle link as a stranger. 2) Check the network log for /api/rooms/null.",
      "expected": "No room request when the battle has no room.",
      "actual": "RoomScore renders whenever battle.round !== null and is called with code=`${battle.roomCode}`, which becomes the string \"null\", so GET /api/rooms/null returns 404. No visible effect."
    }
  ],
  "verdict": "request changes"
}
```
