# PearlSphere — Agent Instructions

## Where to Start (every session)

1. Read **`AGENTS.md`** (this file) — mandatory instructions
2. Read **`docs/WHATS-NEXT.md`** — pick a priority
3. Read **`public/docs/pm-tracker.md`** — implementation order and status
4. Read **`docs/PM-MASTER-DOC.md`** — for the feature you are building

## Implementation Order

Work top-to-bottom. Each step unblocks the next. Do not start step N if step N-1 is not done.

See **`public/docs/pm-tracker.md`** for the full sequence (P4 → create client → clients list → assign website → assign report → assign drummers/drum lead → Client Portal views → tracker).

## Backend Readiness

**You are ready to build backend when the API contract is defined.**

The API contract = what data the backend must store and serve, and what operations it must support. That can come from:

- **PM tracker / spec** — Step is described clearly enough (e.g. "Assign website to client" → websites table, client_id, domain)
- **Existing frontend** — UI already exists and shows what data it needs
- **Explicit API doc** — e.g. `docs/BACKEND-CLIENTS.md`, API spec

**You are NOT ready to build backend when:**

- The frontend for the feature is a placeholder and the real data shape is unknown
- The spec is vague (e.g. "assign drummers" — how? multi-select? per-website? which tables?)
- Dependencies are not met (e.g. building "assign website" before clients table exists)

**Decision flow:** Is the API contract clear? → YES + dependencies met → Build backend. NO → Is there a frontend that defines the contract? → YES → Build backend to match. NO → Define contract first (spec, or build frontend with mocks).

---

## Mandatory: Follow the Master Doc & Tasks

Before doing any work, read and follow:

1. **`docs/PM-MASTER-DOC.md`** — Source of truth for what is implemented, documented, and missing
2. **`docs/WHATS-NEXT.md`** — Current priorities and session checklist
3. **`docs/INITIATIVES.md`** — Backlog for new initiatives (when starting something not in P1–P8)
4. **`docs/BUSINESS-LOGIC-AND-PRIORITIES.md`** — Business logic, ideal flow, testing strategy (if present)

## Feature reference & status tracking

| Doc | Role |
|-----|------|
| **`docs/PM-MASTER-DOC.md`** | Feature reference — implementation details, data model, gaps |
| **`public/docs/pm-tracker.md`** | Status tracking — update checkboxes and status when completing work |

Agents should read the feature reference before implementing and update the PM tracker when done.

## Multi-agent acceleration

For parallel development, see **`docs/MULTI-AGENT-GUIDE.md`**. It defines:

- Parallel work streams (CRM, Client Portal, Drummer assignment, etc.)
- Dependency order (foundation first, then parallel streams)
- Protocol: read feature ref → implement → update PM tracker
- How to spawn multiple agents via `mcp_task`

## Doc structure

| Location | Audience | Purpose |
|----------|----------|---------|
| **`docs/`** | Development (agents, devs, PM) | Implementation status, priorities, initiatives |
| **`public/docs/`** | Users (brands, clients, drummers) | In-app docs at `/docs` — product help |
| **`/tech-specs`** | Developers | In-app tech specs — screenshot regen, dev commands |

**Full index:** See `docs/DOCS-INDEX.md` for all doc locations.

## Rules

- Do not implement features that contradict the master doc
- Pick work from the priority list (WHATS-NEXT) unless the user specifies otherwise
- For new initiatives: add to INITIATIVES.md, get approval, then implement
- Run tests before and after changes
- Update docs when completing work: WHATS-NEXT, PM-MASTER-DOC, and public/docs/docs.md if user-facing

## Cursor Rules

Additional rules live in `.cursor/rules/`. Key rules:
- `master-doc-and-tasks.mdc` — Always apply; follow master doc and priorities
- `session-start.mdc` — Session workflow
- `testing.mdc` — Testing conventions

## Cursor Cloud specific instructions

- **Stack:** Vite + React + TypeScript SPA (shadcn/ui, Tailwind). No local server/DB — the backend is a **hosted Supabase** project. Credentials are already present in `.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`); auth and data reads/writes hit that hosted project directly.
- **Commands** (see `package.json` scripts): `npm run dev`, `npm test` (Vitest unit tests), `npm run lint` (ESLint). Playwright screenshot suites (`npm run test:*-screenshots`) require a running dev server plus `TEST_EMAIL`/`TEST_PASSWORD`.
- **Dev server port is 5174, not the Vite default 5173** (`vite.config.ts`). Access the app at `http://localhost:5174`.
- **Demo login (super admin):** `superadmin@pearl27.com` / `pearl266` (the `TEST_*` defaults in `.env.example`). super_admin lands on `/settings`; drummer → `/tasks`; drum_major → `/review`. On localhost the login form only pre-fills when `VITE_DEV_LOGIN_EMAIL`/`VITE_DEV_LOGIN_PASSWORD` are set (unset by default, so type credentials manually).
- **`npm run lint` currently reports pre-existing errors** (mostly `supabase/functions/**` Deno edge functions and `tailwind.config.ts` `require()`), unrelated to environment setup — do not treat these as newly introduced.
