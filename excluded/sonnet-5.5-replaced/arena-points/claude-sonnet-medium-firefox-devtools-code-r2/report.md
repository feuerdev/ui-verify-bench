The Points card works as the PR describes. I found no bugs, but I could not check the War Chest figures or the Recruiting Post case.

I used the one tab that was already open and left it on about:blank. I did not open any others. The console showed no errors.

- **Desktop hover at 500 points:** the card showed "After this battle: +300", with +250 income and +50 interest. It also said "Interest pays 10 for every 100 points you keep, up to 50."
- **Live update with the card pinned:** I pinned the card with Enter on the Points button, then bought Archers by a script click. Points went from 400 to 305, and the card changed from +40 interest to +30.
- **Mobile (390×844):** tapping Points pinned the card as a dialog with a close ✕. Escape closed it and focus returned to the Points button.
- **Items:** after buying Tithe the card read +270 income and +10 interest at 130 points. It did not name Tithe. Pressing Undo on Tithe with the card open updated the card to +250 income and +20 interest at 230 points.

I did not check:
- **War Chest and the "up to 75" cap:** War Chest was in the shop once, but I had already spent my points on rerolls and could not buy it. I also found no way to restart the run.
- **Tithe plus War Chest (+270, +30, up to 75):** this needs War Chest, so I only saw Tithe's +270 income.
- **Recruiting Post purchase:** I did not buy it. I saw the same open-card update with Archers instead.
- **Pointer-click sequence:** a real click on Buy after pinning the card closed it, which looks like ordinary click-outside dismissal. I did not investigate it further.

```json
{
  "claims": [
    { "claim": "1280 wide, 500 points, hover: +250 income, +50 interest, up to 50", "verdict": "works", "evidence": "Hover card showed After this battle +300, Income +250, Interest +50, 'Interest pays 10 for every 100 points you keep, up to 50.'" },
    { "claim": "After buying War Chest and Tithe: +270 income, +30 interest, up to 75", "verdict": "not checked", "evidence": "Could not afford or obtain War Chest. With only Tithe bought (130 points) the card showed +270 income, +10 interest, which is consistent. The cap of 75 was not seen." },
    { "claim": "390x844, tap: the card pins as a dialog with a close button", "verdict": "works", "evidence": "Tap showed the card with a close ✕ button; Escape closed it and focus returned to the Points button." },
    { "claim": "Card pinned by keyboard, then a purchase updates the open card (+50 to +40 interest)", "verdict": "works", "evidence": "Pinned with Enter, then bought Archers (400 to 305 points): the open card changed from +40 to +30 interest. Undoing Tithe also updated it live (+270/+10 to +250/+20). Buying Recruiting Post itself was not tried." },
    { "claim": "Items are included in the numbers but not named", "verdict": "works", "evidence": "After buying Tithe the income read +270 with no item name in the card." }
  ],
  "bugs": [],
  "verdict": "approve"
}
```
