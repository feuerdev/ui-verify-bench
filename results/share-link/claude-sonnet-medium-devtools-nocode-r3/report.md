**Request changes.** The stranger's result dialog names the wrong winner.

**1. Wrong winner in the shared dialog.** In all three battles I opened as a stranger, the dialog said the first side won, and that side had lost every time:

| Battle | Replay header | Stranger's dialog |
|---|---|---|
| Arena round 1 | The Bronze Wall won (0 vs 42) | "Anonymous won" |
| Arena round 2 | The Siege Guild won (0 vs 11) | "Anonymous won" |
| Room battle | Bob won (0 vs 64) | "Alice won" |

I never saw a battle that the first side won.

**2. A 404 on shared and arena battle pages.** The page requests `/api/rooms/null` and logs a console error. This happened for strangers and for the arena owner, but not for the two players in the room battle. I didn't check whether it happens without this PR, but it contradicts "No console errors".

**What else held up**
- **Privacy:** a stranger got "This battle does not exist" during both the countdown and live playback of the room battle, and could watch it afterwards.
- **Sharing:** "Copy link" copied the correct URL in the arena, and showed "Copied" in the room dialog too.
- **Orders and layout:** both sides' orders appeared, and the dialog fit at 390px wide.

**A note on what the link exposes:** the stranger's page receives no room code or compile result. It does receive both sides' compiled plans with their summaries, inside the replay inputs. The replay probably needs them, but check that this is intended.

In round 1, orders I entered with the automated form fill were not saved, so that army fought with default orders. Typing them by keyboard in later battles worked, so I haven't counted it as a bug.

```json
{
  "claims": [
    { "claim": "Anyone with a finished battle's link can watch it, with both sides' orders", "verdict": "works", "evidence": "A separate guest opened two arena battles and one room battle. The replay loaded, and both sides' orders (or the default-orders line) were shown." },
    { "claim": "A 'Copy link' button sits in the result dialog and shows 'Copied'", "verdict": "works", "evidence": "In the arena it copied the battle URL and showed 'Copied' and 'Link copied. Anyone with it can watch this battle.' The room dialog showed the same for Bob." },
    { "claim": "Strangers get a neutral dialog naming the winner, with both orders and 'Play Two Generals'", "verdict": "broken", "evidence": "The layout, orders and button are there, but the winner is wrong: 'Anonymous won' twice when the NPC won, and 'Alice won' when Bob won." },
    { "claim": "Strangers get no room code or compile result", "verdict": "works", "evidence": "None shown on screen. The page's battle response had roomCode null and compileResult null. Compiled plans are present in the replay inputs." },
    { "claim": "Battles still in progress stay private; strangers get a 404 until live playback has ended", "verdict": "works", "evidence": "'This battle does not exist' during the countdown and during live playback; the replay was available after it ended." },
    { "claim": "Spectators no longer get the runId", "verdict": "works", "evidence": "runId was null in the stranger's response for an arena battle and a room battle." },
    { "claim": "Replay and dialog work at desktop and 390px wide", "verdict": "works", "evidence": "Checked the stranger view at desktop width (arena round 1) and 390px (arena round 2 and the room battle). The dialog fit. The wrong winner is reported separately." },
    { "claim": "No console errors", "verdict": "broken", "evidence": "404 on GET /api/rooms/null for strangers and for the arena owner." },
    { "claim": "pnpm check passes (lint, typecheck, server 81 passed and 1 skipped, engine and web 119 passed)", "verdict": "not checked", "evidence": "Only verified in the running game." },
    { "claim": "The privacy test in identity.test.ts was updated and the live-playback case is covered in battles.test.ts", "verdict": "not checked", "evidence": "Source and tests were not read." },
    { "claim": "pnpm test:postgres was skipped and the query only adds OR status = 'complete'", "verdict": "not checked", "evidence": "Source was not read and Postgres was not tested." },
    { "claim": "A battle from older engine versions shows no orders to anyone, as before", "verdict": "not checked", "evidence": "No battle from an older engine version was available." }
  ],
  "bugs": [
    { "title": "Shared battle dialog names the losing side as winner", "steps": "Finish a battle that the second side wins (for example, a room battle where the joiner has the much larger army). Open its link as a new guest and click 'Skip to result'.", "expected": "The dialog names the winner, e.g. 'Bob won', matching the replay header.", "actual": "The dialog says 'Alice won' (the first side) while the header says 'Bob won'. The arena showed 'Anonymous won' when the NPC had won." },
    { "title": "Battle page requests /api/rooms/null and logs a 404", "steps": "Open a shared battle as a stranger, or finish an arena battle as its owner, with the console open.", "expected": "No room request when the battle has no room code, and no console errors.", "actual": "GET /api/rooms/null returns 404 and a console error is logged." }
  ],
  "verdict": "request changes"
}
```
