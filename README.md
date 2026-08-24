# PearlSphere

> **For AI agents:** Always read `docs/PM-MASTER-DOC.md` and `docs/WHATS-NEXT.md` before making changes. See `AGENTS.md` for full instructions.

## Local development

```sh
git clone <YOUR_GIT_URL>
cd P27-Sphere-
npm ci
cp .env.example .env   # set VITE_SUPABASE_* and VITE_DOCS_PASSWORD
npm run dev            # http://localhost:5174
```

**Agent workflow:** Read `AGENTS.md`, then `docs/WHATS-NEXT.md` and `public/docs/pm-tracker.md` before implementing features.

**Tests:** `npm test` (Vitest), `npm run lint` (ESLint). Playwright screenshot suites need a running dev server and `TEST_EMAIL` / `TEST_PASSWORD`.

## Stack

- Vite + React + TypeScript
- shadcn/ui + Tailwind CSS
- Supabase (hosted auth and data)

## Deploy

Production builds use `npm run build`. Environment variables must be set in your host (Vercel or similar) — see `.env.example`.

## Documentation & Wiki

This project uses an internal wiki to document product behavior, starting with **account types**.  
In the future, this content will be rendered in an in-app `/documentation` page that is password-protected.

### Account Types Wiki

> Keep this section up to date. The `/documentation` page will read from here (or a derived file) once implemented.

#### Account Type – Admin

- **Who it’s for**: People who configure and manage the overall PearlSphere environment.
- **Main responsibilities / use cases**:
  - Onboard organizations and teams.
  - Configure integrations, permissions, and global settings.
- **Key capabilities / permissions**:
  - Full access to all workspaces, settings, and analytics.
  - Manage users, roles, and billing.
- **Screenshot**: _To be added_

#### Account Type – Manager

- **Who it’s for**: Leaders responsible for teams, programs, or business units.
- **Main responsibilities / use cases**:
  - Monitor team activity, outcomes, and learning progress.
  - Review reports and dashboards.
- **Key capabilities / permissions**:
  - Access to team-level dashboards and reports.
  - Manage team memberships and assignments (within their scope).
- **Screenshot**: _To be added_

#### Account Type – Contributor

- **Who it’s for**: Individual contributors using PearlSphere in their day-to-day work.
- **Main responsibilities / use cases**:
  - Complete tasks, trainings, or workflows assigned to them.
  - Interact with AI assistants and tools provided by the organization.
- **Key capabilities / permissions**:
  - Access to their own workspace, tasks, and content.
  - Limited visibility into team metrics, as configured by managers/admins.
- **Screenshot**: _To be added_

### How to extend this wiki

- **To document a new account type**:
  - Add a new `#### Account Type – Name` subsection under **Account Types Wiki**.
  - Fill in who it’s for, use cases, and key capabilities.
  - Add `Screenshot: _To be added_` until a UI screenshot is ready.
- **Future in-app documentation page**:
  - A `/documentation` page will be added later that:
    - Is protected by a shared password stored in an environment variable (e.g. `VITE_DOCS_PASSWORD`).
    - Renders content derived from this section so documentation only needs to be updated in one place.

## Docs Page (`/docs`)

The in-app Docs page at `/docs` explains the PearlSphere flow for brands, clients, and drummers. It is password-protected via `VITE_DOCS_PASSWORD` (no default). Super admins can open Docs from the sidebar.

See `docs/TECH-SPECS.md` for screenshot regeneration and other dev commands. In-app: `/tech-specs`. Full doc index: `docs/DOCS-INDEX.md`.
