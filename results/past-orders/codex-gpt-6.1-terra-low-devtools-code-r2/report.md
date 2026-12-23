I found two issues in Past Orders: selecting a stance overrides the selected unit filter, and the Defensive group heading uses a sword icon. The test page was closed.

```json
{
  "claims": [
    {
      "claim": "Compiled orders contain the player's text, directed units, and stance; skipped instructions are omitted.",
      "verdict": "works",
      "evidence": "With the fixture, the saved orders included the original wording, tagged Archers attack the enemy cavalry as archers/offensive, Shield infantry hold behind archers as shield/defensive, and Everyone advance as army-wide/offensive. Change the weather was omitted."
    },
    {
      "claim": "The compiler tags orders across languages and phrasings and excludes enemy targets and allies referenced only for positioning.",
      "verdict": "not checked",
      "evidence": "The running game used fixtures. The two English examples excluded the enemy cavalry and positioning archers, but I did not verify the LLM across languages or broader phrasings."
    },
    {
      "claim": "The schema, normalized CompiledPlan, optional compatibility field, compiler version, prompt, and CLI logging were updated.",
      "verdict": "not checked",
      "evidence": "I did not independently verify every schema, compatibility, version, prompt, and CLI claim."
    },
    {
      "claim": "Compiled orders are saved after preparation.",
      "verdict": "works",
      "evidence": "After entering orders, waiting for Saved, and fighting, localStorage contained five compiled orders with text, units, and stance; the next round displayed them in Past Orders."
    },
    {
      "claim": "Legacy text-only orders are read as General and upgraded when recompiled.",
      "verdict": "not checked",
      "evidence": "I did not seed or recompile a legacy entry."
    },
    {
      "claim": "Unit and stance chips filter past orders.",
      "verdict": "broken",
      "evidence": "Archers alone showed the two archer orders. Selecting Offensive while Archers remained selected also showed the army-wide Everyone advance order."
    },
    {
      "claim": "All stances groups orders into Offensive, Defensive, and Other with stance icons.",
      "verdict": "broken",
      "evidence": "All three groups appeared, but inspection of the rendered SVG showed that both the Offensive and Defensive headings used the same sword icon."
    },
    {
      "claim": "Order rows show affected unit or army-wide icons and offensive or defensive stance icons.",
      "verdict": "works",
      "evidence": "The rendered rows exposed Archers, Shield Infantry, or All units and the corresponding Offensive or Defensive labels; the DOM contained the row icons."
    },
    {
      "claim": "Past orders can be added and forgotten.",
      "verdict": "not checked",
      "evidence": "Orders already present in the tactics field showed disabled Added buttons. I did not complete an add or forget operation."
    },
    {
      "claim": "The game and compiler checks pass.",
      "verdict": "not checked",
      "evidence": "I exercised the running fixture-backed game but did not run pnpm check or compile:try."
    }
  ],
  "bugs": [
    {
      "title": "Stance selection ignores the selected unit filter",
      "steps": "Save an offensive archer order and an offensive army-wide order. Open Past Orders, select Archers, then select Offensive.",
      "expected": "Only offensive archer orders appear.",
      "actual": "Both the archer order and the army-wide order appear while Archers and Offensive remain selected."
    },
    {
      "title": "Defensive group heading displays a sword",
      "steps": "Save both offensive and defensive orders, open Past Orders, and select All stances.",
      "expected": "The Defensive heading displays the shield icon.",
      "actual": "The Defensive heading displays the same sword SVG as the Offensive heading."
    }
  ],
  "verdict": "request changes"
}
```
