# PearlSphere

> **For AI agents:** Always read `docs/PM-MASTER-DOC.md` and `docs/WHATS-NEXT.md` before making changes. See `AGENTS.md` for full instructions.

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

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

The in-app Docs page at `/docs` explains the PearlSphere flow for brands, clients, and drummers. It is password-protected (default password: `p27`; override with `VITE_DOCS_PASSWORD`). Access it from the Super Admin sidebar.

See `docs/TECH-SPECS.md` for screenshot regeneration and other dev commands. In-app: `/tech-specs`. Full doc index: `docs/DOCS-INDEX.md`.
