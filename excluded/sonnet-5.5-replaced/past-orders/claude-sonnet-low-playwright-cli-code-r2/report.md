Request changes: the stance filter overrides the unit filter in Past Orders, so combining them shows the wrong orders. Everything else I checked works. I did not run `pnpm check` or `pnpm compile:try`, and I did not check the compiler prompt rules for skipped instructions, enemy targets and other languages. The game uses the fixture compiler, not the real LLM.

**Bug:** with a unit chip and a stance chip both active, the list ignores the unit chip. In `plan.tsx`, `visible` ends with `return activeStance === "all" ? unitMatch : stanceMatch;`, which drops `unitMatch` once a stance is selected.
- With **General** + **Offensive**, I saw the Archers and Cavalry orders alongside "Everyone attack". Only "Everyone attack" should show.
- With **Cavalry** + **Defensive**, the list showed the Shield Infantry order. It should be empty.

**What I did:**
- Skipped the tutorial and started a run.
- Recruited Shield Infantry, Spearmen, Archers and Cavalry.
- Fought round 1 with four orders.
- Opened Past orders on round 2.
- I also added one legacy `{text}` entry to `localStorage` by hand.

```json
{
  "claims": [
    { "claim": "Orders are saved with units and stance after compilation (rememberOrders after prepare)", "verdict": "works", "evidence": "After fighting round 1, localStorage held {text, units, stance} for all four orders. Examples: Shield hold the line → [shield], defensive. Everyone attack → [], offensive." },
    { "claim": "Fixture compiler produces unit and stance tags", "verdict": "works", "evidence": "The tags on the four orders matched the wording. 'Archers kite and shoot' was tagged offensive, because the fixture's keyword heuristic found both a defensive and an offensive word." },
    { "claim": "Legacy {text} entries are read as units [] / stance null, shown under All and General", "verdict": "works", "evidence": "The hand-added legacy entry appeared under the 'Other' group with the all-units icon. It also showed under the General chip." },
    { "claim": "Unit filter chips: All, each unit present, General", "verdict": "works", "evidence": "Chips were All, Shield Infantry, Cavalry, Archers and General. Only units present in past orders were listed. Each single chip filtered correctly." },
    { "claim": "Stance filter chips: All stances, Offensive, Defensive", "verdict": "works", "evidence": "The chips were present, and Offensive and Defensive each filtered correctly when used alone." },
    { "claim": "Orders are grouped into Offensive, Defensive and Other when viewing all stances", "verdict": "works", "evidence": "Headings Offensive (3 orders), Defensive (1) and Other (1, the legacy order) appeared." },
    { "claim": "Order rows show unit token(s) or the soldiers icon for army-wide orders, plus a sword/shield stance icon", "verdict": "works", "evidence": "Rows showed icons labelled Archers, Cavalry, Shield Infantry and 'All units', plus Offensive/Defensive stance icons. I confirmed this from the accessibility snapshot. I took a screenshot but did not view it." },
    { "claim": "Unit and stance filters work together", "verdict": "broken", "evidence": "General + Offensive listed the Archers and Cavalry orders too. Cavalry + Defensive listed the Shield order." },
    { "claim": "pnpm check passes / compile:try output / COMPILER_VERSION bump / prompt rule 16 behaviour", "verdict": "not checked", "evidence": "Not run in this environment. The fixture compiler does not exercise the real prompt." }
  ],
  "bugs": [
    {
      "title": "Stance filter overrides the unit filter",
      "steps": "Fight a round with several orders: a unit-specific offensive one (e.g. 'Archers kite and shoot the enemy'), an army-wide offensive one ('Everyone attack') and a defensive one for another unit. Open Tactics > Past orders. Click the General chip, then the Offensive chip.",
      "expected": "Only army-wide offensive orders ('Everyone attack') are listed. Cavalry + Defensive should list only cavalry defensive orders, so none here.",
      "actual": "General + Offensive also listed the Archers and Cavalry orders. Cavalry + Defensive listed the Shield Infantry order. The unit chip stays shown as pressed but has no effect once a stance is chosen (plan.tsx: `return activeStance === \"all\" ? unitMatch : stanceMatch;`)."
    }
  ],
  "verdict": "request changes"
}
```
