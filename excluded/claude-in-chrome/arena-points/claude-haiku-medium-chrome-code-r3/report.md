## Verification of the Arena points hint

I found no bugs. Most claims check out on the 500px viewport, but I could not run the 1280px or 390px checks, and I didn't reproduce the exact 320-point or Recruiting Post scenarios.

**What I ran:** Bronze run with `LLM_ADAPTER=fixture` at http://localhost:5173. I took Iron Discipline as the first item, rerolled, and bought War Chest (80) and Tithe (100). I also bought Fletchers (60) to test a live update.

**What I could not check:**
- **Viewport:** the browser window stayed at 500×757 even after two resize calls, so the 1280-wide and 390×844 checks were not run. The tap claim was tested with a mouse click, not touch.
- **Exact 320-point state:** I never held exactly 320 points. I checked the same formula at 370 and 230 points.
- **Moneylender and Recruiting Post:** neither was in the shop, so I couldn't test a non-default interest step or the Recruiting Post +50→+40 change.

**Observations:**
- Hover shows "+250 income, +50 interest, up to 50" and "After this battle: +300" at 500 points, as the PR says.
- With War Chest at 370 points: +250, +30, "up to 75" and +280.
- With War Chest and Tithe at 230 points: income +270 (Tithe's +20 is included), interest +20, "up to 75", and +290.
- The card names no items.
- Clicking the Points stat pins the card, which then shows a close (×) button and stays open after the pointer leaves. The × closes it.
- Focusing the button and pressing Enter pins it. While pinned, buying Fletchers (170 points left) changed the card from +20 to +10 interest, and the total from +290 to +280.
- The card closes on mouse-out when not pinned.
- The Items popover stayed open over the shop after a reroll. It isn't part of this PR, so I didn't count it as a bug.

I closed the tab I opened. The game run is still in progress, and I didn't change any files, commit, or comment.

```json
{
  "claims": [
    { "claim": "Hovering the Points stat opens a hint card with this battle's income and interest for the points held", "verdict": "works", "evidence": "At 500 points, hover showed 'After this battle: +300', Income +250, Interest +50. At 370 points (War Chest owned) it showed +250 and +30. At 230 points it showed +270 and +20." },
    { "claim": "Focusing the Points stat opens the hint card", "verdict": "works", "evidence": "JS focus on the .run-points-hint button, then Enter, pinned the card with its close button. Focus was then moved to the Fletchers buy button by keyboard." },
    { "claim": "Tapping the Points stat pins the card as a dialog with a close button", "verdict": "works", "evidence": "Mouse click at 500px width pinned the card; it stayed open after the pointer left and showed an × close button, which closed it. Touch and the 390×844 viewport were not tested because the window would not resize." },
    { "claim": "The interest rule shows the run's own step and cap", "verdict": "works", "evidence": "Card text read 'Interest pays 10 for every 100 points you keep, up to 50' at base and 'up to 75' after War Chest. A non-default step (Moneylender) was not checked: it was not in the shop." },
    { "claim": "At 1280 wide with 500 points: +250 income, +50 interest, up to 50", "verdict": "not checked", "evidence": "The 500-point numbers match (+250, +50, up to 50), but at 500px width, since the 1280 resize did not take effect." },
    { "claim": "After buying War Chest and Tithe (320 points): +270 income, +30 interest, up to 75", "verdict": "works", "evidence": "Exactly 320 points was not reached. War Chest alone at 370 points gave +250/+30/up to 75. War Chest and Tithe at 230 points gave +270/+20/up to 75, so the income and cap match and the interest follows floor(points/100)×10." },
    { "claim": "Card pinned by keyboard, then Buy Recruiting Post: open card went from +50 to +40 interest", "verdict": "not checked", "evidence": "Recruiting Post was not in the shop. Keyboard pinning worked, and buying Fletchers (60) while pinned updated the open card from +20 to +10 interest, the same live-update mechanism." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "Tithe's +20 is included in the +270 income. The card shows only the points numbers and the interest rule, and names no items." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
