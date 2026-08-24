# Pearl Sphere — Dev Task Delivery Log

**Sprint:** May 20–29, 2026 (tracker: *Pearl_Sphere Feedback and Dev Task Tracker*)  
**Logged here:** Work **done in PearlSphere** starting May 20, 2026 — one row per tracker ID.

**View:** [/docs/pm/delivery](http://localhost:5174/docs/pm/delivery) · Screenshots: [`screenshots/delivery/`](screenshots/delivery/)

| ID | Category | Description | Type | Dev status | Screenshot |
|----|----------|-------------|------|------------|------------|
| **S5-00** | Mis-Label | Remove numeric values from the roles dropdown (job level labels) | BUG | **Done** | [S5-00](screenshots/delivery/S5-00-roles-dropdown-job-level.png) |
| **S5-03** | Drummer QA — time log | Background task timer on submit/post (`task_time_logs`); invisible to drummers | FEATURE | **Done** | [S5-03](screenshots/delivery/S5-03-task-time-log-on-submit.png) |
| **S5-04** | Drummer QA — shift report | End-of-shift report with cumulative totals + export | FEATURE | **Done** | [S5-04](screenshots/delivery/S5-04-shift-report-dialog.png) |
| **S5-05** | Assignment UI/UX | Drum leads sticky + yellow cards; multi-lead per client; review routing | FEATURE | **Done** | [S5-05](screenshots/delivery/S5-05-drum-lead-assignment-board.png) |
| **S5-06** | User Type — Drum Major | `drum_major` app role; assign major per website (`website_drum_majors`); scoped Drum Major Review Queue | FEATURE | **Done** | [S5-06](screenshots/delivery/S5-06-drum-major-client-assignment.png) |
| **S5-07** | User Type Filters — Drum Major | Client + drum lead filters on major review queue; Drum Major filter on Assignments (super admin) | FEATURE | **Done** | [S5-07](screenshots/delivery/S5-07-drum-major-review-filters.png) |
| **S5-08** | LMS Provision | Country-based training visibility from `profiles.country`; Course Builder country + Rwanda/Africa codes | FEATURE | **Done** | [S5-08](screenshots/delivery/S5-08-country-lms-provision.png) |

---

## S5-00 — Roles dropdown (job level)

![S5-00 — Job level filter without numeric prefixes](/docs/screenshots/delivery/S5-00-roles-dropdown-job-level.png)

**Route:** [/drummers](http://localhost:5174/drummers) — filter **Job level** (e.g. `Intern` not `8-Intern`)

---

## S5-03 — Task time log (background)

![S5-03 — Tasks workspace; time recorded on submit, no visible timer](/docs/screenshots/delivery/S5-03-task-time-log-on-submit.png)

**Route:** [/tasks](http://localhost:5174/tasks)  
Admins/drum majors see per-task duration in **S5-04** shift report (not on drummer UI).

---

## S5-04 — Today's Shift Report

![S5-04 — Shift report dialog with totals, tasks, times, and export](/docs/screenshots/delivery/S5-04-shift-report-dialog.png)

**Routes:**

- Drummer: [/dashboard?slide=6](http://localhost:5174/dashboard?slide=6) → **Today's Shift Report**
- Preview (screenshot): [/dev/screenshots/shift-report](http://localhost:5174/dev/screenshots/shift-report)

---

## S5-05 — Drum lead assignment board

![S5-05 — Yellow drum-lead zone, sticky leads, multi-lead per client](/docs/screenshots/delivery/S5-05-drum-lead-assignment-board.png)

**Route:** [/assignments](http://localhost:5174/assignments)

---

## S5-06 — Drum Major role & client assignment

![S5-06 — Assign drum major per client website](/docs/screenshots/delivery/S5-06-drum-major-client-assignment.png)

**Routes:**

- Super admin: [/settings](http://localhost:5174/settings) → invite or edit user → role **Drum Major**
- CRM: [/clients/:id](http://localhost:5174/clients) → **Team** → **Drum major** per website
- Preview (screenshot): [/dev/screenshots/drum-major-client](http://localhost:5174/dev/screenshots/drum-major-client)

**Data:** `app_role = drum_major`, `website_drum_majors` (one major per website). Drum majors land on [/review](http://localhost:5174/review) with queue scoped to assigned clients.

---

## S5-07 — Drum Major filters (review + assignments)

![S5-07 — Drum Major Review Queue with client and drum lead filters](/docs/screenshots/delivery/S5-07-drum-major-review-filters.png)

**Routes:**

- Drum major: [/review](http://localhost:5174/review) — **Client**, **Drum lead**, **Awaiting review / All statuses**
- Super admin: [/assignments](http://localhost:5174/assignments) — **Drum Major** filter narrows client columns to that major’s websites
- Preview (screenshot): [/dev/screenshots/drum-major-review](http://localhost:5174/dev/screenshots/drum-major-review)
- Assignments filter preview: [/dev/screenshots/drum-major-assignments-filter](http://localhost:5174/dev/screenshots/drum-major-assignments-filter)

---

## S5-08 — Country LMS provision

![S5-08 — Country trainings matched to profile country (e.g. Rwanda)](/docs/screenshots/delivery/S5-08-country-lms-provision.png)

**Routes:**

- Drummer: [/certifications](http://localhost:5174/certifications) — **Trainings for you** filtered by profile country
- Admin create: same page → **Create New** → **Country** (e.g. 🇷🇼 Rwanda)
- Preview (screenshot): [/dev/screenshots/country-lms](http://localhost:5174/dev/screenshots/country-lms)

**Data:** `certification_courses.country_code` + `profiles.country` (onboarding/roster). Matching via `src/lib/countryCodes.ts`.

---

## Sprint — July 14–21, 2026

_Screenshots pending — regenerate with `npm run test:delivery-screenshots` once the routes below are stable._

| ID | Category | Description | Type | Dev status |
|----|----------|-------------|------|------------|
| **J7-01** | Assignment picker | Pending accounts handled across `AssignToPicker` / `AssignmentBacklogPanel` / `DrummerConversationQueue`; author names/avatars everywhere; inline **Add to scope** for roster members not yet on a website | BUG + FEATURE | **Done** |
| **J7-02** | Drum Major | UPDATE/DELETE conversations policies + `user_is_drum_major_for_website`; **Unassign** action in `AssignmentLogPanel` | BUG | **Done** |
| **J7-03** | Draft workspace | `ConversationDraftPanel` — instant localStorage backup + debounced ~1.5s server autosave; no lost work on blur/refresh | BUG | **Done** |
| **J7-04** | Review queue | `Review` + `DraftReviewDrawer` show draft author avatar/name | BUG | **Done** |
| **J7-05** | Roster admin | `bulk-assignment-import` edge function — 59 rows, 22 pending emails renamed, 58 passwords reset in one run | FEATURE | **Done** |
| **J7-06** | Roles | `set-user-role` edge function used by `/settings` Team tab and `EditDrummerDrawer`; `has_role` treats `drum_major` as `super_admin`; role query invalidated on auth change | FEATURE | **Done** |
| **J7-07** | Drummer editor | Persist `preferred_name` + `phone`; UUID cast fix; Drum Lead RLS to edit team profiles | BUG | **Done** |
| **J7-08** | Assignment board | Composite-ID rendering — a drummer shows in every client column; inline create-missing-client/website during drag | FEATURE | **Done** |
| **J7-09** | AEO / SEO | Hidden mock "Top opportunities"; signed-URL screenshot persistence; weighted deterministic scoring in `analyze-seo`; existing `site_reports` rescaled to /100; schema columns added | BUG + FEATURE | **Done** |
| **J7-10** | Conversations | Paused query chips visible with **Resume**; summary counts (active/paused/results) | FEATURE | **Done** |
| **J7-11** | Sidebar | "Brand" → **Drum Lead (Admin)** (Team / Review / Analytics / Conversations / AEO & SEO); Live Sphere moved into Super Admin section | UX | **Done** |
| **J7-12** | Duplicate profiles | Consolidated 14 duplicate groups (FKs repointed across 15 tables); 27 orphan `auth.users` deleted via `admin-delete-orphan-auth-users`; new `find_duplicate_profiles` RPC + `admin-merge-profiles` edge function; **Duplicates** tab in `/settings` (Super Admin only) via `DuplicateProfilesPanel` | FEATURE | **Done** |
| **J7-13** | Deploy | Published to `https://pearlsphere.lovable.app` | RELEASE | **Done** |

---

## J7-01 — Assignment picker: pending accounts + Add to scope

_Screenshot pending._

**Routes:** [/conversations](http://localhost:5174/conversations) · [/assignments](http://localhost:5174/assignments) · [/queue](http://localhost:5174/queue)

Drum Leads can now assign to any global roster member; if the person isn't yet on the current website team, the picker shows **Not on _{site}_ — found in roster** with an inline **Add to _{site}_** button. Names/avatars render everywhere (no more anonymous "drummer" chips). Pending-only accounts are disabled to prevent stranded assignments.

---

## J7-02 — Drum Major unassign

_Screenshot pending._

**Route:** [/review](http://localhost:5174/review) → **Assignment log**

Drum Majors can UPDATE / DELETE conversations via `user_is_drum_major_for_website` policy. `AssignmentLogPanel` now exposes a per-row **Unassign** action so a stuck conversation clears out of the review queue.

---

## J7-03 — Draft autosave (localStorage + debounced server sync)

_Screenshot pending._

**Route:** [/queue](http://localhost:5174/queue) → open a draft

`ConversationDraftPanel` writes to `localStorage` on every keystroke and pushes to the server on a ~1.5s debounce. Tab blur, refresh, and dropped connections no longer wipe drafts. Copy-paste remains blocked per policy.

---

## J7-05 — Bulk assignment import

_Screenshot pending._

**Edge function:** `bulk-assignment-import` (super-admin only)

Ingests a CSV of drummers, drum leads, clients, and temporary passwords. Renames `*@pending.pearl27.com` emails to `@pearl27.com`, merges duplicates by canonical name, updates client/website assignments, and resets passwords. First run processed 59 rows and reset 58 passwords.

---

## J7-06 — Role management via `set-user-role`

_Screenshot pending._

**Routes:** [/settings](http://localhost:5174/settings) → **Team** · [/drummers](http://localhost:5174/drummers) → edit drummer

Direct writes to `user_roles` are blocked by the self-escalation guard. Both entry points now call the `set-user-role` edge function, which validates the caller and writes the role using the service role. `has_role` treats `drum_major` as `super_admin`, and the app-role query is invalidated on auth-state changes so promotions land without a manual refresh.

---

## J7-08 — Multi-column assignment board

_Screenshot pending._

**Route:** [/assignments](http://localhost:5174/assignments)

`assignmentBoard.ts` now uses composite `(user_id, website_id)` IDs so a drummer assigned to multiple clients appears in every relevant column. Dropping onto a client without a website triggers an inline create-website (and create-client if needed) dialog instead of failing with "client has no website."

---

## J7-09 — AEO / SEO scoring & screenshots

_Screenshot pending._

**Routes:** [/aeo-seo](http://localhost:5174/aeo-seo) · [/aeo-seo/:id](http://localhost:5174/aeo-seo)

`analyze-seo` returns a weighted, deterministic score on a stable /100 curve; existing `site_reports` were rescaled in place. Screenshots persist via signed URLs so thumbnails don't disappear. Mock "Top opportunities" removed. Methodology written up in `docs/SCORING-METHODOLOGY.md`.

---

## J7-11 — Sidebar restructure

_Screenshot pending._

**Component:** `src/components/AppLayout.tsx`

"Brand" section → **Drum Lead (Admin)** with tabs Team / Review / Analytics / Conversations / AEO & SEO — matching the actual Drum Lead surface. **Live Sphere** moved down into the Super Admin section.

---

## J7-12 — Duplicate profiles: cleanup + self-serve tool

_Screenshot pending._

**Route:** [/settings](http://localhost:5174/settings) → **Duplicates** tab (Super Admin only)

- Consolidated 14 duplicate profile groups (Divine Uwabera, Brenda Kambabazi, Jon Wilkinson, Charles Lukyamuzi, Ethan Ashton, …). All activity (conversations, drafts, task time logs, roster assignments, roles) repointed to the canonical profile across 15 tables. Composite-key tables de-duped before repoint to avoid unique-violation.
- Deleted 27 orphaned `auth.users` records via `admin-delete-orphan-auth-users` so those emails can be reused.
- `find_duplicate_profiles` RPC scans profiles by normalized name and returns each candidate's role + activity counts (websites, conversations, drafts, time logs, tasks, aggregate activity score).
- `admin-merge-profiles` edge function performs the full merge/repoint/auth-cleanup in one transaction.
- `DuplicateProfilesPanel` UI in `/settings` — one row per group, radio to pick canonical, **Merge into selected** button with confirm.

---

## J7-13 — Production deploy

Published to `https://pearlsphere.lovable.app`. All above changes are live.

---

## Not in this log (still To Do on tracker)

S5-01, S5-02, S5-09, S5-10, S3-xx, S2-xx, etc. — see full PDF tracker.

**Regenerate screenshots:** `npm run test:delivery-screenshots`

