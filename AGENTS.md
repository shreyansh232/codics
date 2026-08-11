# AGENTS.md

Instructions for coding agents working on **Codics** (1v1 coding duels).

## Product

Codics is a responsive web app for friend/stranger coding duels: fix-the-bug races, CS quizzes, system-design rounds. Whoever solves first wins the round.

Monorepo:

- `web/` — TanStack Start + TypeScript + Tailwind + shadcn/ui
- `server/` — Go (owner wants to learn and write this; do not vibe-code a full backend)

## Commands

```bash
pnpm install          # from repo root
pnpm dev              # web on :3000
pnpm build            # web production build
pnpm check            # biome in web
cd server && go run . # Go entry (keep minimal unless asked)
```

Add shadcn components from `web/`:

```bash
pnpm dlx shadcn@latest add <component>
```

## Stack conventions

- Prefer editing `web/` for UI/product work.
- Keep Manrope as the UI font.
- Keep the Cursor marketing palette in `web/src/styles.css` (light/dark + `ember` / `success`).
- Do not introduce Next.js patterns; this is TanStack Start (file routes under `web/src/routes/`).
- Imports in web use `#/*` → `web/src/*`.
- Go lives under `server/` with module `codics/server`. Only add real server code when explicitly asked.

## How to build

- Do not preserve backward compatibility. Remove obsolete paths instead of adding compatibility layers, fallbacks, or migrations.
- Choose the simplest implementation that fully meets the current requirements. Avoid speculative abstractions, configuration, and indirection.
- Grow the system in layers. Start from the smallest version that works end to end, and add each new capability on top of a product that already works. Never trade a working product for unfinished complexity.
- Keep components modular and concerns clearly separated.
- Prefer established, well-maintained libraries when they reduce overall complexity or improve reliability. Do not reimplement common functionality without a clear reason.
- Lean on the dependencies already in the project before writing your own implementation or adding packages. Do not assume a library lacks a capability without checking its documentation and types.
- Make architectural decisions for the long term. Do not accept a stopgap that only works for now and is meant to be replaced later.
- Study how established products solve the problem before designing a solution. Adopt their proven patterns and conventions rather than inventing an approach from scratch.

## Working style

- Match existing file structure, naming, and formatting before inventing new patterns.
- Prefer small, focused diffs over drive-by refactors.
- Do not add markdown docs unless asked.
- Do not commit unless asked.
- Ask before large scope changes (auth providers, DB choice, realtime transport, deploy target).

## Boundaries

- No secrets in the repo. Use `.env` locally; never commit credentials.
- No exploit code, malware, or attack tooling.
- Realtime/matchmaking and judging logic belong on the Go server when built; the web app should not be the source of truth for duel outcomes.
