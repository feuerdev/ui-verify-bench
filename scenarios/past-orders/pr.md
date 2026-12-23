**feat: filter past orders by unit and stance with icons**

Adds unit filtering, unit icons, and offensive/defensive stance icons & grouping to the Past Orders menu in the Tactics panel, saving tagged orders after compilation.

Closes #196

### How it works

**1. Compiled order metadata (recognized at compile time)**
- Extended `planSchema` (`packages/engine/src/program/schema.ts`) with `orders: { text, units, stance }[]`, where `units` lists only the directed allied `UnitType`s (`[]` for army-wide orders) and `stance` is `"offensive" | "defensive" | null`.
- Updated the compiler prompt (`apps/server/src/compiler/prompt.ts`, rule 16 + plan format + example) so the LLM tags each compiled order in the player's own wording, omits skipped instructions, excludes enemy targets and allies only referenced for positioning, and works across languages/phrasings.
- Normalized and exposed `orders?: CompiledOrder[]` on `CompiledPlan` (`apps/server/src/compiler/compile.ts`, optional for backwards compatibility with existing DB rows) and bumped `COMPILER_VERSION` to `"14"` (`apps/server/src/compiler/context.ts`).
- Updated `apps/server/src/compiler/fixture.ts` with a simple heuristic so `LLM_ADAPTER=fixture` produces unit and stance tags during local development/testing, and logged `orders` in `apps/server/src/cli/try-compile.ts`.

**2. Saving orders after compilation & `localStorage` migration**
- Updated `FightAction`, `PlanScreen`, and `RunStage` so `rememberOrders` runs right after `plan.prepare()` completes and persists `compiled.orders`.
- Updated `apps/web/src/pastOrders.ts` to store `{ text, units, stance }`, gracefully read legacy `{ text }` entries as `units: [], stance: null` (shown under **All** and **General**), and upgrade them when recompiled.

**3. Past Orders UI**
- Added `sword` and `shield` SVG icons (`apps/web/src/components/icons.tsx`).
- Updated `TacticsField` (`apps/web/src/components/plan.tsx`) and `apps/web/src/styles/controls.css`:
  - **Unit filter chips:** `All`, each unit type present in past orders (with its sprite token), and `General` for army-wide/untagged orders.
  - **Stance filter chips & grouping:** `All stances`, `Offensive` (sword), and `Defensive` (shield); when viewing all stances, orders are grouped into **Offensive**, **Defensive**, and **Other**.
  - **Order row icons:** Shows the affected unit token(s) (or soldiers icon for army-wide orders) plus the sword/shield stance icon next to each order description.

## Verification

- `pnpm check`: not run yet (`node` and `pnpm` are not installed/on `PATH` in this Windows/WSL environment, and Docker is stopped). VS Code TypeScript diagnostics (`problems`) reported 0 errors across the workspace.

In the game: rendered an interactive HTML preview using the repository's real CSS, fonts, paper textures, sprite tokens, and SVG icons in VS Code's integrated browser to review layout, icons, and filtering; live `pnpm dev` / `verify-two-generals` and `pnpm compile:try` have not been run yet.
Skipped: `pnpm check`, `pnpm compile:try`, and live `pnpm dev` browser check — blocked by missing local Node 24 / `pnpm` and `.env` in this environment. Keeping PR in draft until verified.
