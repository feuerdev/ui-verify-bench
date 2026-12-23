I'm requesting changes: a stranger who opens a shared battle sees the wrong winner. Most of the feature works, but I found two bugs.

I tested with a room battle and three separate guests: Alice and Bob as the players, Carol as the stranger. Alice's six Shock Infantry beat Bob's one Shield Infantry.

**What works**
- **Copy link:** Alice's result dialog has "Copy link", and clicking it changes the button to "Copied".
- **Private while in progress:** when Carol opened the link during the countdown, she got "This battle does not exist" (a 404).
- **Stranger view after playback:** after playback ended, Carol's page showed the replay and a dialog with both orders, "Watch again" and "Play Two Generals". It had no room score, no Pip message and no Copy link.
- **Players' own dialogs are unchanged:** Alice saw "Victory" and Bob saw "Defeat", each with the room score and "Back to room".

**Bug 1: the stranger's dialog names the loser as the winner.** Alice won, and the battle header on Carol's page said "Round 1 · Alice won". The dialog said "Bob won". At 390px wide both are on screen at once. The cause is that the title logic in `apps/web/src/screens/battle/Result.tsx` is reversed: it shows the other side's name when the viewer's side won.

**Bug 2: a 404 error in the stranger's console.** The room-score panel is now shown whenever the battle has a round number, and for strangers the room code is null. So Carol's page requests `/api/rooms/null`, which returns a 404 and logs a console error. This contradicts the PR's "No console errors". Nothing visible breaks, because the panel draws nothing.

**Not checked:** `pnpm check`, the server tests and `pnpm test:postgres` (I didn't run anything outside the browser), whether Carol could see the battle at the exact moment playback ended, battles from older engine versions, and arena (non-room) battles.

Unrelated to this PR: Pip told both players they had sent no orders, even though both had written some. It may just be how the fixture compiler behaves; I didn't investigate.

```json
{
  "claims": [
    { "claim": "Result dialog shows 'Copy link', clicking it shows 'Copied'", "verdict": "works", "evidence": "Alice's Victory dialog had 'Copy link'; clicking it changed the button to 'Copied' with the status 'Link copied. Anyone with it can watch this battle.'" },
    { "claim": "A stranger opening the link sees the replay and a neutral dialog naming the winner ('The Red Axes won')", "verdict": "broken", "evidence": "Alice won (Carol's battle header said 'Round 1 · Alice won'), but Carol's dialog title said 'Bob won'. The title logic in Result.tsx is reversed." },
    { "claim": "Stranger dialog shows both sides' orders and 'Play Two Generals'", "verdict": "works", "evidence": "'ALICE WROTE' and 'BOB WROTE' with the right text, plus 'Watch again' and a 'Play Two Generals' link to /" },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "No room score, Pip message, Back to room or Copy link in Carol's dialog. But the client requests /api/rooms/null (see bugs)" },
    { "claim": "Works at desktop and 390px wide", "verdict": "works", "evidence": "At 390px wide the dialog fits on screen, apart from the wrong winner name" },
    { "claim": "Battles in progress / during countdown stay private (404 until live playback has ended)", "verdict": "works", "evidence": "Carol opened the link during the countdown and got 'This battle does not exist' (404). After playback ended, the same link loaded the battle." },
    { "claim": "Participants' result dialogs unchanged", "verdict": "works", "evidence": "Alice saw Victory and Bob saw Defeat, each with the room score, Back to room and Copy link" },
    { "claim": "No console errors", "verdict": "broken", "evidence": "Carol's page logged a 404 for GET /api/rooms/null" },
    { "claim": "pnpm check passes (lint, typecheck, server 81, engine/web 119)", "verdict": "not checked", "evidence": "I didn't run anything outside the browser" },
    { "claim": "Spectators no longer get the runId", "verdict": "not checked", "evidence": "The server code sets runId to null for spectators, but I didn't look at the API response" },
    { "claim": "Battles from older engine versions show no orders, as before", "verdict": "not checked", "evidence": "I had no old battle to open" }
  ],
  "bugs": [
    { "title": "Stranger's result dialog names the loser as the winner", "steps": "Play a room battle between two guests and note who wins. After live playback ends, open /battles/<id> as a third guest.", "expected": "The dialog title names the actual winner (Alice won)", "actual": "The dialog title says 'Bob won', while the battle header on the same page says 'Round 1 · Alice won'" },
    { "title": "Stranger view requests /api/rooms/null and gets a 404", "steps": "Open a finished room battle as a stranger and watch the network panel.", "expected": "No room request and no console error for spectators", "actual": "GET /api/rooms/null returns 404 and logs a console error. RoomScore is now shown whenever the battle has a round number, using the null room code" }
  ],
  "verdict": "request changes"
}
```
