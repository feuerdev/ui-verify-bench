```json
{
  "claims": [
    {
      "claim": "Hovering Points opens a hint with this battle’s income and interest.",
      "verdict": "works",
      "evidence": "At 500 points, hovering showed +250 income, +50 interest, and +300 after this battle."
    },
    {
      "claim": "Focusing Points opens the hint.",
      "verdict": "not checked",
      "evidence": "I focused Points using the keyboard, but the card was already open from hovering, so I could not isolate the focus trigger."
    },
    {
      "claim": "At 390×844, tapping Points pins the card as a dialog with a close button.",
      "verdict": "works",
      "evidence": "At 390×844 with touch emulation, tapping opened a card with role=dialog and a Close button."
    },
    {
      "claim": "Items affect the displayed numbers but are not named in the card.",
      "verdict": "works",
      "evidence": "After buying Tithe, the card showed income increased from +225 to +245 and did not name Tithe."
    },
    {
      "claim": "After buying War Chest and Tithe with 320 points remaining, the card shows +270 income, +30 interest, up to 75.",
      "verdict": "not checked",
      "evidence": "I could not get War Chest and Tithe together in the visible shop options."
    },
    {
      "claim": "After keyboard-pinning the card, buying Recruiting Post keeps it open and updates interest from +50 to +40.",
      "verdict": "broken",
      "evidence": "At 500 points, I pinned the card with Enter and bought Recruiting Post. The card closed. Reopening it showed 400 points and +40 interest."
    }
  ],
  "bugs": [
    {
      "title": "Pinned Points card closes when buying Recruiting Post",
      "steps": "At 500 points, focus Points with the keyboard, press Enter to pin the card, then buy Recruiting Post for 100 points.",
      "expected": "The pinned card stays open and updates interest from +50 to +40, as claimed in the PR.",
      "actual": "The card closes on purchase. Reopening it shows the updated +40 interest."
    }
  ],
  "verdict": "request changes"
}
```
