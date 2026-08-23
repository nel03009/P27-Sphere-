# PM Tracker

Full progress tracker for **PearlSphere**. Access via `/docs/pm` (docs password via `VITE_DOCS_PASSWORD`).
Sync with `docs/PM-MASTER-DOC.md` and `docs/WHATS-NEXT.md`.

**Legend:** `[x] Done` · `[~] Partial / UI only` · `[ ] Not started` · `[—] Dropped`

---

## ✅ Completed — in order

Everything shipped so far, grouped by build phase and listed in the order it was built. (Detailed per-item status for the whole backlog is in the tables further down.)

### 🎥 Latest walkthrough

Recent fixes demonstrated end-to-end, with a title card before each: **Assigned Drum Majors** column filter, **Conversations** admin auto-select, and **stable left→right** results ordering.

![QA walkthrough — Drum Major filter, Conversations auto-select, and stable results ordering](/docs/videos/remaining-sheet-fixes-walkthrough.mp4)

**1 · Foundation — Auth & Roles**
- ✅ Email/password login + protected routes
- ✅ Role model (`user_roles` + `has_role()`): Drummer → Drum Lead → Drum Major → Super Admin, plus Client
- ✅ Super Admin impersonation ("Preview as") · invite / delete users
- ✅ Clear "already registered" error when inviting a duplicate email (no more generic "request failed")

![Login](/docs/screenshots/login-page.png)
![Clear duplicate-email error on invite](/docs/screenshots/settings-duplicate-email-error.webp)

**2 · CRM & Data Model (P4)**
- ✅ Clients + websites, create client, stage pipeline
- ✅ Drummer roster + CSV import · assign drummers, drum leads, and reports to a client

![Clients list](/docs/screenshots/clients-list.png)
![Drummer roster](/docs/screenshots/drummers-roster.png)

**3 · Assignment & Team Structure**
- ✅ Task assignment: drummers ↔ websites (P1)
- ✅ Drummer–Drum Lead scoping (P2) · multiple drum leads per client
- ✅ Drum Major role + per-website assignment · Assigned Drum Majors column filter on `/drummers` (S6-05)
- ✅ Drag-and-drop on the Assignments board moves a drummer into the dropped client column (sets primary, keeps other assignments)

![Assigned Drum Majors column filter](/docs/screenshots/drummers-drum-major-filter.webp)

**4 · Conversations**
- ✅ Firecrawl search + platform filters · live + saved grid
- ✅ Persistence + dedupe + 0–100 scoring · Quora source · reject/blacklist · pause/resume queries
- ✅ Assign picker (searchable, company-scoped)
- ✅ Stable left-to-right ordering of live results (no more moving target)
- ✅ Performance: "All clients" no longer auto-fires hundreds of searches (select a client to run live search)
- ✅ Admins auto-select a client on load so posts appear and "Manage queries" is available (no "All clients" dead-end)

![Conversations](/docs/screenshots/conversations-live.webp)

**5 · North-Star Loop**
- ✅ Auto-assign engine (L7) → draft (L8) → submit (L9) → review / approve (L10) → mark posted (L11) → queue by status (L12)

![Review queue](/docs/screenshots/review-queue.png)
![Drummer queue by status](/docs/screenshots/queue-overview.png)

**6 · Analytics & Portals**
- ✅ Client tracking dashboard (L13) · per-drummer stats (L14) · Drum Lead analytics (L15)
- ✅ Client Portal MVP (L16): read-only brand view + client-scoped RLS

![Live Sphere](/docs/screenshots/live-sphere-list.png)

**7 · Gamification & LMS**
- ✅ Gamification persistence (P3)
- ✅ LMS: courses + builder · gating (T3) · paths (T4) · overrides (T5) · evergreens (T6) · country courses (S5-08) · progress persistence

![My Metrics](/docs/screenshots/metrics-overview.png)
![LMS Admin](/docs/screenshots/lms-admin.png)
![Certifications](/docs/screenshots/certifications-overview.png)

**8 · AEO / SEO Reports**
- ✅ URL analyze (Firecrawl + enrichment) · gallery · persistence · screenshot persistence
- ✅ Report tabs · competitor benchmark · action plan · 7-LLM grid
- ✅ Real per-site sections (recommendations, related conversations) — no static dummy data
- ✅ Objective SEO score (linear raw pass-rate)
- ✅ AEO / Pearl score from AI answer-engine visibility (LLM mentions) · competitors on the same basis · aligned AEO sub-signals

![AEO report scores](/docs/screenshots/aeo-report-scores.webp)
![Competitor benchmark](/docs/screenshots/aeo-report-competitors.webp)
![AEO reports gallery](/docs/screenshots/aeo-seo-gallery.png)

**9 · Content, Comms & Docs**
- ✅ Resources upload · Glossary · audio review notes · phone/WhatsApp/social handles · greeting-timezone fix
- ✅ In-app docs: `/docs` · `/docs/pm` · `/docs/brand` · `/docs/backend-api` · `/docs/frontend`

![Glossary](/docs/screenshots/glossary-overview.png)
![Social handles](/docs/screenshots/settings-social-handles.png)
![In-app docs](/docs/screenshots/docs-page.png)

**10 · Role hierarchy cleanup (Jul 2026)**
- ✅ Drum Major = Super Admin permissions (except Docs access) · Brand Admin phased out

---

### Daily delivery log (Sprint May 20–29)

Shipped items use **tracker IDs** (`S5-00`, `S5-03`, …) matching *Pearl_Sphere Feedback and Dev Task Tracker*: **[Delivery Log](/docs/pm/delivery)**

| ID | Status |
|----|--------|
| **S5-00** | Done — job level dropdown |
| **S5-03** | Done — background task time log |
| **S5-04** | Done — shift report + export |
| **S5-05** | Done — drum lead board (yellow / multi-lead) |
| **S5-06** | Done — `drum_major` role + per-website assignment + major review queue |
| **S5-07** | Done — client/lead filters on major review queue; Drum Major filter on assignments |
| **S5-08** | Done — country LMS provision (profile country → trainings) |

---

### Jul week (July 14–21, 2026)

Shipped this week — tracker IDs `J7-01`…`J7-13` (see [Delivery Log](/docs/pm/delivery)).

| ID | Status |
|----|--------|
| **J7-01** | Done — assignment picker: pending-safe, author names, Add-to-scope |
| **J7-02** | Done — Drum Major UPDATE/DELETE on conversations + Unassign action |
| **J7-03** | Done — draft autosave (localStorage + debounced server sync) |
| **J7-04** | Done — review queue shows draft author avatar/name |
| **J7-05** | Done — `bulk-assignment-import` edge function (59 rows / 58 password resets) |
| **J7-06** | Done — `set-user-role` edge function; `drum_major` = `super_admin`; role invalidation on auth change |
| **J7-07** | Done — drummer editor persists preferred name + phone; Drum Lead can edit team profiles |
| **J7-08** | Done — multi-column assignment board + inline create-missing-client/website |
| **J7-09** | Done — weighted deterministic AEO/SEO scoring; screenshots via signed URLs; rescale to /100 |
| **J7-10** | Done — paused query chips + Resume + summary counts on Conversations |
| **J7-11** | Done — sidebar restructure ("Brand" → Drum Lead (Admin); Live Sphere → Super Admin) |
| **J7-12** | Done — 14 duplicate-profile groups consolidated + `find_duplicate_profiles` RPC + `admin-merge-profiles` + Duplicates tab in `/settings` |
| **J7-13** | Done — published to `pearlsphere.lovable.app` |



### Jun update (reviewed 2026-06-02)

"Clear" means the data/API contract is defined enough to start. "Needs scope" means define the contract, thresholds, mocks, or repro before implementation.

#### Clear/in-order status

| Update ID | Maps to | Status | Workable scope |
|--------|---------|--------|----------------|
| S5-11 | T55 | Done | Quora is available in Conversations and Manage Queries as a first-class source using `site:quora.com` search behavior. Discord/Slack/Telegram still need source/access constraints before broad buildout. |
| S5-13 | T30/T31 | Done | Added admin-only resource upload/listing backed by `resource-files` Storage + `resource_files` metadata scoped to global/client/website. |
| S5-14 | T63 | Partial | User-set result limit and Stop button shipped. Stop clears queued UI results and ignores in-flight responses; true network AbortController cancel is still pending. |
| S5-18 | T55 | Done | Reject/blacklist persists dismissed URLs and skips them in future crawls. "Learns from rejections" remains v2 scope. |
| S5-20 | T63 | Done | Generic web source/filter exists; code audit fixed fresh web results so `Web Results` includes new non-platform results immediately. |
| S5-21 | T2 | Done | Audio feedback on revisions: `draft-audio-notes` Storage bucket, `draft_audio_notes` metadata, record/playback UI in `DraftReviewDrawer`. |
| S5-27 | T57 | Done | `ClientDetail` Add drummer uses a searchable/sorted command picker. |
| S5-33 | T68/new | Deferred | Avatar upload is not needed right now per June 2 direction; `profiles.avatar_url` remains an existing field but no upload UI was added. |
| S5-35 | LMS | Done | LMS Report tab scopes drum-lead users to drummers assigned to their websites; super admins still see the full report. |

#### Already satisfied or needs signoff

| Update ID | Maps to | Current tracker status | Notes |
|--------|---------|------------------------|-------|
| S5-01 | T12 | Done | `/drummers` mounts CSV roster import for super admins, includes a downloadable template, preview rows, existing/new user estimate, and safe pending-user import. |
| S5-17 | T61 | Done | Firecrawl conversation results are filtered against meaningful query terms before display/persistence. |
| S5-12 | T29 | Done | Glossary exists at `/glossary` with admin CRUD and `glossary_entries`. Needs Pearl signoff if the Jun update still expects more work. |
| S5-19 | T6/T70 | Done | `/lms` Evergreens tab lets admins create recurring daily actions surfaced in My Day. |
| S5-32 | T6/T70 | Done | Same evergreen admin capability as S5-19. |
| S5-15 | T17 | Done | `AssignToPicker` is mounted in Conversations, searchable, and scoped to drummers assigned anywhere in the company/client. |
| S5-16 | T62 | Done | Manage Queries delete purges saved/orphan query results tied to the deleted query. |

---

## North-Star Loop (Sphere → Companies → Drummers → Post)

The product is one loop. Everything else supports it.

```
Sphere (clients) → Companies (websites + KB)
  → Drummers (many-to-many, with leads/majors)
    → Auto-assigned conversations
      → Drummer drafts → Lead/Tech reviews → Approves
        → Drummer posts → Marked posted (with URL)
          → Analytics roll up to Drum Lead + Client Portal
```

| # | Step | Status | Notes |
|---|------|--------|-------|
| L1 | Sphere list + brand cards | [x] Done | `/live-sphere` |
| L2 | Company (website) detail + Bento + Settings | [x] Done | KB, start date, drum lead, drummers persist |
| L3 | Stage rename (Pre-qual / Pipeline / Strategy / Research / Build / Drumming) | [x] Done | Enum migrated + label sweep |
| L4 | Drummers ↔ many companies (clean assign UX) | [~] Partial | Schema OK; T19/T57 UX pending |
| L5 | Multiple drum leads per company + designate lead | [x] Done | `website_drum_leads` junction + yellow lead zone on assignment board |
| L6 | Show Drum Major on tiles + filter | [x] Done | S5-06/S5-07; `website_drum_majors`; review + assignments filters |
| L7 | **Auto-assign rule engine** (writes `conversations.assigned_user_id`) | [x] Done | DB trigger picks the assigned drummer with the fewest open convos |
| L8 | Drummer drafts response in workspace | [x] Done | `ConversationDraftWorkspace` |
| L9 | Submit for review | [x] Done | `conversation_drafts.status='submitted'` |
| L10 | Lead/Tech approve or send back | [x] Done | `/review` + `DraftReviewDrawer` |
| L11 | **Mark as posted** (new status + `posted_at` + post URL) | [x] Done | `posted` enum + URL capture in workspace |
| L12 | Drummer queue grouped by status (assigned / drafting / submitted / approved / posted) | [x] Done | `/queue` sectioned view |
| L13 | Per-client tracker (opportunities, posts, activity) | [x] Done | ClientTrackingDashboard component — score trend, AEO/SEO breakdown, task activity counts |
| L14 | Per-drummer activity stats (total / week / day) | [x] Done | useDrummerTaskStats hook — task counts on cards + drawer |
| L15 | Drum Lead analytics dashboard | [x] Done | `/analytics` — aggregate pipeline stats + per-website breakdown table |
| L16 | Client Portal MVP (brand-facing read-only) | [x] Done | `Portal.tsx` — brand dashboard with scores, reports, team. Client nav perspective, RLS policies, Invite Client button, route guard. |

> **Time tracker is dropped from the loop.** Drummers will not be timed. See "Dropped" section below.

---

## At-a-Glance

**Totals:** 102 done · 4 partial · 18 not started · **124 tracked items**
**Remaining work:** 22 open/partial items — **~84% complete** (counting partial as 0.5)

| Area | Done | Partial | Not started | Total | % Done |
|------|------|---------|-------------|-------|--------|
| North-Star Loop (L1–L16) | 15 | 1 | 0 | 16 | 97% |
| Priorities (P1–P8) | 7 | 1 | 0 | 8 | 94% |
| Auth & Roles | 5 | 0 | 1 | 6 | 83% |
| Super Admin / CRM | 12 | 1 | 0 | 13 | 96% |
| Live Sphere | 9 | 0 | 1 | 10 | 90% |
| Client Portal | 7 | 0 | 1 | 8 | 88% |
| Drummer App | 14 | 3 | 2 | 19 | 82% |
| AEO / SEO Reports | 9 | 0 | 1 | 10 | 90% |
| Conversations | 5 | 0 | 0 | 5 | 100% |
| Backend / Infra | 9 | 1 | 2 | 12 | 79% |
| Docs | 5 | 0 | 0 | 5 | 100% |
| Bugs & Polish | 7 | 0 | 3 | 10 | 70% |
| Tech Requirements (T1–T76) | 40 | 2 | 16 | 58 | 71% |

### Remaining work by priority

| Priority | Items remaining |
|----------|-----------------|
| 🔴 High | None from the current Jun clear list |
| 🟠 Medium | S5-14 true network abort · S5-33 profile photos deferred · T22 drag/drop · T23 sub-page AEO · P7 role-matrix tests |
| 🟡 Low | Google OAuth · Org name · Email domain · Various UX polish (T34–T60) |

---

## Priorities

| # | Item | Status |
|---|------|--------|
| P1 | Task assignment (drummers ↔ website) | [x] Done — conversation_id bridge, website_id FK, auto-task trigger, Tasks page wired |
| P2 | Drummer–Drum Lead relationship | [x] Done — RLS scoped to lead's websites, Review/Conversations scoped, Drum Lead nav perspective |
| P3 | Gamification persistence | [x] Done — `user_gamification` table, debounced upsert from GamificationContext, localStorage fallback |
| P4 | Client & website model | [x] Done — `clients`, `websites`, `website_drummers` live |
| P5 | Conversations persistence | [x] Done — table, scoring, save/dismiss |
| P6 | Live Sphere MVP | [x] Done — list + detail with Profile/Conversations/Resources |
| P7 | Role-based access tests | [~] Partial — Playwright screenshot tests exist, no role matrix |
| P8 | Documentation page | [x] Done — `/docs`, `/docs/pm`, `/docs/brand`, `/docs/backend-api`, `/docs/frontend` |

---

## Implementation Order (next up)

| # | Step | Depends on | Status |
|---|------|------------|--------|
| 1 | Drill into client (Admin) | P4 | [x] Done — `/clients/:id` |
| 2 | Client detail page (website + drummers + drum lead + reports) | P4 | [x] Done |
| 3 | Assign report to website | P4 | [x] Done — auto-linked via `website_id` + Run-new-scan deeplink |
| 4 | Client Portal — view my profile / website | 1–3 | [x] Done — `/portal` (My Brand) |
| 5 | Brand KB + start date per website | P4 | [x] Done — `ProfileSettingsForm` writes `brand_kb` + `drumming_start_date` to `websites` |
| 6 | Auto-assign engine + posted status (L7 + L11) | P5 | [x] Done — task auto-create trigger, `posted_at`, post URL, queue status groups |
| 7 | Tracker + drummer activity stats (L13/L14) | 6 | [x] Done | L13 client tracking dashboard + L14 per-drummer task stats |
| 8 | Drum Lead analytics dashboard (L15) | 7 | [x] Done |
| 9 | Client Portal MVP (L16) | 7 | [x] Done — Portal.tsx, client nav, RLS, invite, route guard |

---

## Auth & Roles

| Feature | Status | Notes |
|---------|--------|-------|
| Email/password login | [x] Done | `useAuth`, `Login.tsx` |
| Protected routes | [x] Done | `ProtectedRoute.tsx` |
| Role-based access | [x] Done | `user_roles`, `has_role()` security definer |
| Super Admin impersonation | [x] Done | `ImpersonationContext`, `ImpersonationSwitcher` |
| Invite users | [x] Done | `invite-user` edge function |
| Google OAuth | [ ] Not started | |

---

## Super Admin / CRM — `/clients`, `/settings`, `/drummers`

| Feature | Status | Notes |
|---------|--------|-------|
| Clients list | [x] Done | All clients, filter by stage; 1 client = 1 website |
| Create client | [x] Done | Business name, domain, stage — auto-creates website row |
| Assign website to client | [x] Done | Created with the client (1:1) |
| Client stage select | [x] Done | Inline update |
| Drummers roster page | [x] Done | `/drummers` with import |
| Assign drummers to client | [x] Done | `website_drummers` via Client Detail Team card |
| Import roster CSV | [x] Done | `import-roster` edge function |
| Assign drum lead to client | [x] Done | Dropdown on Client Detail |
| Assign report to website | [x] Done | Auto-linked via `website_id`; "Run new scan" deeplink |
| Drill into client | [x] Done | `/clients/:id` — website, team, reports timeline |
| Brand KB + start date per website | [x] Done | Editable in Live Sphere → Profile → Settings |

### Settings — `/settings`

| Feature | Status | Notes |
|---------|--------|-------|
| Team members & roles | [x] Done | |
| Invite team member | [x] Done | Edge function |
| Delete user | [x] Done | `delete-user` edge function |
| Impersonation switcher | [x] Done | |
| Organization name | [~] Partial | UI only |
| Onboard orgs/teams | [ ] Not started | |

---

## Live Sphere (Brand Portal) — `/live-sphere`

| Feature | Status | Notes |
|---------|--------|-------|
| Client list (brand cards) | [x] Done | Logo, brand color, badges |
| Client detail route | [x] Done | `/live-sphere/:clientId` |
| Profile tab — Bento overview | [x] Done | SEO, AEO, Action Plan, Posts, Backlinks, Opportunities, KB, Team |
| Profile tab — Settings form | [x] Done | Drummers, drum lead, KB, start date, stage |
| Conversations tab | [x] Done | Placeholder, scoped by client |
| Resources tab | [x] Done | Static guides + uploaded scoped resources |
| View full report link | [x] Done | Loads AEO/SEO report |
| Persist Profile Settings form | [x] Done | Saves drum lead, drummers, KB, start date to DB |
| Real conversations per client | [x] Done (v1) | On-demand Firecrawl search via saved per-website queries |
| Real file upload (Resources) | [x] Done | `resource-files` Storage + `resource_files` metadata; super admin upload/listing UI |

---

## Client Portal (brand-facing read-only view)

Client Portal = the **brand's own** view of their PearlSphere data. Distinct from the Drum Lead surface (agency-side: reviews drafts, manages drummers across clients). Client Portal users only see their own company.

| Feature | Status | Notes |
|---------|--------|-------|
| Client sign-up (invite flow) | [x] Done | Invite Client button on ClientDetail, creates account with `client` role + links `profiles.client_id` |
| Onboarding questionnaire | [ ] Not started | Seeds report/AEO/content plan |
| View my company profile | [x] Done | `Portal.tsx` — brand name, domain, stage badge |
| View my website(s) + reports | [x] Done | Portal shows report list with scores + links to report detail |
| View assigned drummers + drum lead | [x] Done | Portal shows team avatar chips with Lead badge |
| View tracking dashboard | [x] Done | Portal embeds `ClientTrackingDashboard` (scores, trends, activity) |
| View drummer activity stats (total/week/day) | [x] Done | Aggregated via task stats in tracking dashboard |
| Client nav perspective | [x] Done | Client sees only My Brand + Docs; route guard redirects away from admin pages |
| Client RLS policies | [x] Done | Client-scoped SELECT on clients, websites, website_drummers, conversation_tasks |

---

## Drummer App

### My Day — `/dashboard`

| Feature | Status | Notes |
|---------|--------|-------|
| 8-slide flow | [x] Done | Mission → Goodbye |
| Morning checklist | [x] Done | Mocked Gmail/GCal/Messages |
| Leadership Moment | [x] Done | Daily 3-part reflection |
| Performance carousel | [x] Done | Yesterday's metrics |
| Growth / certification slide | [x] Done | |
| Background task time log + shift report | [x] Done | `task_time_logs` — no visible timer; shift report on EOD + export; admin/lead sees flags |
| Work session timer (visible countdown) | [—] Dropped | Drummers are not timed during tasks (T76) |
| End-of-day reflection | [x] Done | |

### Tasks — `/tasks`

| Feature | Status | Notes |
|---------|--------|-------|
| Task list UI | [x] Done | Mock |
| Draft + submit | [x] Done | Copy-paste blocked |
| AI evaluation | [x] Done | Simulated coaching |
| Task revision history | [x] Done | `task_revisions` table |
| Task assignment | [x] Done | P1 — conversation_id bridge, website_id FK, auto-task trigger |
| Certifications as tasks | [ ] Not started | Unify with task list |

### Certifications — `/certifications`

| Feature | Status | Notes |
|---------|--------|-------|
| Multi-platform courses | [x] Done | `certification_courses` |
| 7 step types | [x] Done | Lessons, quizzes, practice, rate_post, etc. |
| Course builder (Super Admin) | [x] Done | `CourseBuilder.tsx` |
| Country-specific courses (S5-08) | [x] Done | Delivery log; `countryCodes.ts`; profile country → visible trainings |
| Progress persistence | [x] Done | `certification_progress` |

### My Metrics — `/metrics`

| Feature | Status | Notes |
|---------|--------|-------|
| Gamification stats | [x] Done | Mock |
| Team leaderboard | [x] Done | Mock |
| Charts | [x] Done | |
| Persistence to DB | [x] Done | P3 — `user_gamification` table, debounced Supabase upsert, localStorage fallback |
| Activity stats (total/week/day) | [ ] Not started | |

### Resources — `/resources`

| Feature | Status | Notes |
|---------|--------|-------|
| Categorized resources | [x] Done | Static guides plus uploaded files |
| Admin resource upload | [x] Done | Upload/list/open resources scoped to global, client, or website |
| Brand guides w/ official logos | [x] Done | Mock |

### Communication

| Feature | Status | Notes |
|---------|--------|-------|
| Email — `/email` | [~] Partial | Inbox UI mock |
| Messages — `/messages` | [~] Partial | Conversations + unread badge mock |
| Calendar — `/calendar` | [~] Partial | Events UI mock |
| Pearl Assistant chat | [x] Done | `chat` edge function + Lovable AI |

---

## AEO / SEO Reports

### `/aeo-seo`

| Feature | Status | Notes |
|---------|--------|-------|
| URL input + analyze | [x] Done | Firecrawl + Groq enrich |
| Reports gallery + search | [x] Done | |
| Persisted reports | [x] Done | `site_reports` table |
| Screenshot persistence (no expiry) | [x] Done | `report-screenshots` Storage bucket; scrape edge fn uploads + rewrites URL. 4/27 legacy URLs backfilled, rest expired (cleared to null) |

### `/aeo-seo/report`

| Feature | Status | Notes |
|---------|--------|-------|
| Hero + sticky header | [x] Done | Navy gradient, glassmorphism |
| Overview / AEO / SEO tabs | [x] Done | |
| Score formula (AEO 50% / SEO 30% / Social 20%) | [x] Done | |
| 7-LLM analysis grid | [x] Done | Official favicons |
| Conversations carousel (auto-scroll) | [x] Done | |
| Competitor benchmark | [x] Done | |
| Action plan | [x] Done | |
| Link report → website | [ ] Not started | Schema ready, no UI |

---

## Conversations — `/conversations`

| Feature | Status | Notes |
|---------|--------|-------|
| Search + Firecrawl | [x] Done | |
| Platform filter | [x] Done | |
| Mock + live posts grid | [x] Done | |
| Persistence | [x] Done | `conversations` table, dedupe by website+url, status (new/saved/engaged/dismissed) |
| Criteria-based scoring | [x] Done | Platform + question/intent + depth + recency, 0–100 |

---

## Backend / Infra

| Feature | Status | Notes |
|---------|--------|-------|
| Lovable Cloud (Supabase) | [x] Done | |
| RLS on all tables | [x] Done | |
| Roles via `user_roles` + `has_role()` | [x] Done | |
| Edge: `analyze-seo` | [x] Done | |
| Edge: `firecrawl-scrape` / `firecrawl-search` | [x] Done | |
| Edge: `groq-enrich-report` | [x] Done | |
| Edge: `chat` (Lovable AI) | [x] Done | |
| Edge: `invite-user` / `delete-user` / `import-roster` | [x] Done | |
| Realtime channels | [~] Partial | Available, not used yet |
| Storage buckets | [x] Done | `report-screenshots` (public) for persisted screenshots |
| Email domain setup | [ ] Not started | |
| Role-matrix Playwright tests | [ ] Not started | P7 |

---

## Docs (in-app)

| Doc | Route | Password | Status |
|-----|-------|----------|--------|
| User guide | `/docs` | — | [x] Done |
| PM tracker | `/docs/pm` | env | [x] Done |
| Style Guide | `/docs/brand` | env | [x] Done |
| Backend API | `/docs/backend-api` | env | [x] Done |
| Frontend | `/docs/frontend` | env | [x] Done |

---

## Bugs & Polish

Tracked feedback items. Each has a one-line plan; will be worked top-to-bottom.

| # | Issue | Where | Plan | Status |
|---|-------|-------|------|--------|
| B1 | AI Models scores change on every refresh (random numbers) | AEO report → AI Models card (`ModelScoresCard.tsx`, `groq-enrich-report` edge fn) | Fixed: seeded PRNG in `src/lib/seeded-scores.ts` — deterministic scores from report ID + model name. Saved enrichment takes priority; seeded fallback is stable. | [x] |
| B2 | Primary CTA / Secondary CTA cards aren't clickable | AEO report → `BrandAssets.tsx`, `ExtractedBrandItems.tsx` | Wrap each CTA preview in a real `<button>` with hover state + click handler that copies the hex/style or opens a small popover with source URL and color tokens. | [ ] |
| B3 | Reports have no date shown | AEO gallery cards + report hero (`AeoSeo.tsx`, `AeoSeoReport.tsx`) | Surface `created_at` from `site_reports` — add "Generated {relative time}" under the title in the hero, and a date stamp on each gallery card. | [ ] |
| B4 | "Run Report" fails occasionally | `analyze-seo` + `groq-enrich-report` edge functions | Add 1 retry with backoff on 5xx/timeout, distinguish 402/429 from 500 in the toast, log failing URL + status to console for repro. | [ ] |
| B5 | Greeting ("Good morning" vs "Good afternoon") doesn't shift with user time | `src/lib/greeting.ts` + `Dashboard.tsx` | `getGreetingForTz` exists; ensure `useViewerGreeting` re-ticks every 60s and reads timezone from `profiles.utc_time_zone`, not browser-only. Add a unit test for the noon boundary. | [x] Done — `useViewerGreeting` reads `profiles.utc_time_zone` |
| B6 | Back / Next buttons disappear after step 5 in My Day | `src/pages/Dashboard.tsx` | Fixed — timer slide removed; nav condition simplified to `step !== 6` (only hides on EOD reflection which has its own controls). | [x] Done |

---

## From Tech Requirements doc (Apr 30, 2026)

Source: client checklist uploaded 2026-05-06. Items grouped by client priority.
Cross-references existing tracker rows where applicable.

### 🔴 P1 — Training, Version Control & Gating (client's #1 ask)

| # | Item | Status | Notes |
|---|------|--------|-------|
| T1 | Edit/approval history round-trip (drummer → lead → approve/correct → drummer) | [x] Done | `/review` queue + `DraftReviewDrawer` (approve / send-back); `conversation_drafts` revisions wired into `ConversationDraftWorkspace`; `task_revisions` powers Pearl Engage history |
| T2 | Audio notes from drum lead on a revision | [x] Done | `draft-audio-notes` Storage bucket + `draft_audio_notes` metadata + record/playback UI in `DraftReviewDrawer`. |
| T3 | Gating — block actions until required task complete | [x] Done | `canAccessPlatform` + `usePlatformGating` hook; wired into `/queue` (blocks draft workspace) + Conversations assign (blocks assignment with toast) |
| T4 | Paths — LinkedIn 1 must complete before LinkedIn 2 unlocks | [x] Done | `prerequisite_course_id` + `order_index` on courses; Paths editor in `/lms` |
| T5 | Override capability (exempt user from gating/paths) | [x] Done | `course_overrides` table + Overrides grant/revoke UI in `/lms` |
| T6 | Evergreen actions surfaced in first 8–10 daily tasks | [x] Done | `evergreen_actions` + `evergreen_action_progress`; `EvergreenWidget` in My Day; admin CRUD in `/lms` |
| T7 | Turn ON Leadership Moment (currently mocked) | [~] Partial | LM exists, content rotation needs admin source |
| T8 | Remove a drummer from a client (Cate/Wade) | [x] Done | Remove-drummer chip on `/clients/:id` |
| T9 | Admin-controllable LMS (courses, gating, LM, certs) | [x] Done | `/lms` admin: Paths, Overrides, Evergreens, per-drummer Report + CSV export |

### 🟠 P2 — Core functionality / data integrity

| # | Item | Status | Notes |
|---|------|--------|-------|
| T10 | Remove ALL dummy data, app-wide | [x] Done | Removed mockPosts, rawTasks, Dashboard stats, Metrics charts, leaderboard names, Email/Messages/Calendar mock data. Remaining: MorningChecklist embedded data (cosmetic) |
| T11 | Remove ALL AI coaching | [x] Done | AI coaching removed from `ConversationDraftWorkspace`; "Get AI feedback" button, coach-draft edge fn call, and AI feedback card stripped |
| T12 | CSV upload data-loss bug (wipes directory) | [x] Done | Backend confirmed safe: `import-roster` upserts, creates pending users, and skips absent fields. `/drummers` now exposes the CSV importer, template download, preview, and existing/new user estimate (S5-01). |
| T13 | Save phone number in profile | [x] Done | Wired in `/settings` profile form |
| T14 | WhatsApp + multi-handle social profiles | [x] Done | Wired in `/settings` (whatsapp + `social_handles` editor, per-account email, multi-account per platform) |
| T15 | Web domain triple-entry bug (Safari) | [x] Done | URL field no longer `required`; optional label added — resolves Safari forced validation |
| T16 | BambooHR client missing from filter list | [x] Done | Conversations client filter loads website/client options; BambooHR appears in the client dropdown. |
| T17 | Conversations assign-flow (picker dialog) | [x] Done | `AssignToPicker` popover is mounted on conversation cards/details; searchable and scoped to drummers assigned anywhere in the same company/client. |
| T18 | Push REAL live conversations to Conversations tab | [~] Partial | Persistence done; live ingest still on-demand |
| T19 | Assign drummer to multiple clients + remove cleanly | [x] Done | Multi-select picker in EditDrummerDrawer with diff-apply (adds + removes in one save) |
| T20 | Multiple drum leads per client + designate "team lead" | [x] Done | `website_drum_leads` + board lead drop zone; legacy `drum_lead_user_id` kept in sync |
| T21 | Show Drum Major on assignment tiles + filter by Drum Major | [x] Done | S5-06/S5-07; `drum_major` role + `/assignments` Drum Major filter |
| T22 | Drag/drop UX (whole tile, animation, collapse, reorder cols) | [ ] Not started | `AssignmentBoard.tsx` |
| T23 | AEO score per sub-page of a client website | [ ] Not started | Property-level scoring |
| T24 | AEO score for individuals/executives (e.g. SunRun execs) | [ ] Not started | New entity type |
| T25 | AEO Model Scores volatility (changes every refresh) | [x] Done | Same as B1 — seeded PRNG fix applied |
| T26 | "# of responses" counter per AEO query | [ ] Not started | Helps flag bad searches |
| T27 | Week-over-week AEO delta | [ ] Not started | Needs historical reports kept |
| T28 | Affiliate Links space (per client / per drummer) + on profile | [ ] Not started | New table |
| T29 | Glossary of terms (admin-editable) | [x] Done | `/glossary` — searchable wiki with categories, translations, admin CRUD. Backed by `glossary_entries` table with RLS. |
| T30 | Documents folder access | [ ] Not started | Document-folder permission repro remains tracked as S5-28; Resources upload is covered by T31. |
| T31 | Resources tab — "+ Add resource" button | [x] Done | Super admins can upload and list resources from the Resources UI. |
| T32 | Alerts to drum leads/majors (idle drummer, platform-mix > cap) | [ ] Not started | Threshold engine |
| T33 | LightHouse build-out | [ ] Not started | Scope TBD |

### 🟡 Low priority — bugs & UX

| # | Item | Status | Notes |
|---|------|--------|-------|
| T34 | AEO search broken (BodyIQ, competitor add) | [ ] Not started | |
| T35 | AEO tab hallucinations (same Tasks/Action/Top across clients) | [x] Done | Replaced DEMO_DATA fallbacks with empty arrays for saved reports |
| T36 | Live Sphere shows wrong client data | [ ] Not started | Cross-client leak |
| T37 | AEO/SEO history + re-run dedupe | [ ] Not started | Shared cache across drummers |
| T38 | External fetch errors (e.g. SUVCPA) | [ ] Not started | Firecrawl error handling |
| T39 | New-user form: tab key escapes to URL bar | [ ] Not started | Focus trap missing |
| T40 | Repeating Reddit task after 3 social tasks | [ ] Not started | Task generator dedupe |
| T41 | Greeting wrong time (B5) | [x] Done | Fixed via `useViewerGreeting` reading `profiles.utc_time_zone` |
| T42 | Super Dashboard (prospects + drumming + sales for Matt) | [ ] Not started | Executive view |
| T43 | Prospective-client dashboard (3 numbers atop Lemonade) | [ ] Not started | |
| T44 | Remove timer from early default-home tasks | [x] Done | Timer removed from My Day flow (T76) |
| T45 | Drummer training progress not saved | [x] Done | `certification_progress` persists course progress; reflected in LMS report. |
| T46 | AEO-SEO page resets — deleted reports return on refresh | [x] Done | Added super_admin DELETE RLS policy + count check for silent failures |
| T47 | Level-up too fast → add tenure-based "Mentor" badge | [ ] Not started | XP curve + tenure gate |
| T48 | Engagement Opportunities clickable (drill-in) | [ ] Not started | |
| T49 | My Day flow has dead pages (B6) | [x] Done | Fixed with B6 — timer removal + nav simplification |
| T50 | Brand colors / CTA buttons look clickable but aren't (B2) | [ ] Not started | Same as B2 |
| T51 | Home-page scroll cut off | [ ] Not started | |
| T52 | Drummer add — error / dead "+ button" on drummer page | [x] Done | Button navigates to /settings for team invite |
| T53 | Add-website button broken on client page; "optional" actually required | [x] Done | URL now optional; label updated; create-client works without website |
| T54 | 1Password rollout | [—] Skip | Ops, not engineering |
| T55 | Conversations: keyword/score/source filter, reject-and-learn, Quora/Discord/Slack/Wikipedia/Telegram | [~] Partial | Web/Reddit/Quora/LinkedIn/Instagram/Facebook source management exists; reject blacklist exists. Scoring controls, advanced prompt rules, and Discord/Slack/Telegram access remain. |
| T56 | Stage labels mismatch (internal: Pre-qual, Pipeline, Strategy, Research, Build, Drumming) | [ ] Not started | Rename `client_stage` enum + sweep labels |
| T57 | Drummer-list sorted + searchable when adding to client | [x] Done | Client Detail Add drummer uses a sorted searchable command picker. |
| T58 | Build ACC sub-page for client | [ ] Not started | |
| T59 | Cursor jitter on graphs hover | [ ] Not started | |
| T60 | Drum-lead AI review of posts needs work | [ ] Not started | Quality + on-brand check |

### 🟣 Additional items (second-pass review)

| # | Item | Status | Notes |
|---|------|--------|-------|
| T61 | Conversations: results don't include the query keywords | [x] Done | Results are filtered by meaningful query terms before display/persistence (S5-17). |
| T62 | Conversations: old queries still return results after deletion | [x] Done | Manage Queries delete purges saved/orphan query conversations tied to the deleted query. |
| T63 | Conversations: cap "how many to pull" + ability to stop a running search | [~] Partial | User-set limits and Stop button exist; Stop clears queued UI results and ignores in-flight responses, but true network AbortController cancel is still pending. |
| T64 | Conversations: assign-picker scoped to user's downline | [ ] Not started | Drum major → their team; drum lead → theirs |
| T65 | Conversations: drum lead can assign beyond self | [x] Done | `AssignToPicker` receives all drummers assigned anywhere in the conversation's company/client, not only the current lead or one website team. |
| T66 | Engage opportunities → "page not found" when opening exact post location | [x] Done | Fixed: anchor tags + platform-specific search fallbacks (Google/Reddit/LinkedIn/Instagram/Facebook) |
| T67 | AEO/SEO decision rationale links 404 (article/reddit URL invalid) | [ ] Not started | Validate URLs server-side |
| T68 | Profile editing restriction — cannot edit a user's profile when viewing | [ ] Not started | Super admin / drum lead view |
| T69 | New-client assignment bug (SuperAdmin creating client) | [ ] Not started | Repro flow needed |
| T70 | Daily-tasks admin builder — let managers add custom daily tasks (e.g. "5 LinkedIn invites") | [x] Done | `/lms` Evergreens tab creates recurring daily actions surfaced in My Day. |
| T71 | Course step: support Google Drive video link (not just YouTube) | [x] Done | `toEmbedUrl()` helper auto-converts GDrive, Loom, YouTube watch/share links to embed URLs |
| T72 | "Aren't created" fail-state when assigning drummers — client appears in column but assign fails | [ ] Not started | Assignment Board race condition |
| T73 | **Auto-assign engine** — distribute new conversations across assigned drummers (round-robin / load-balanced) | [x] Done | L7 — `conversations.assigned_user_id` creates linked `conversation_tasks`; auto-assignment trigger/load-balancing noted in North-Star loop |
| T74 | **Posted status** — `posted` enum + `posted_at` + post URL on `conversation_drafts`; locks draft after post | [x] Done | L11 — `ConversationDraftPanel` captures post URL, writes `posted_at`, and locks posted drafts |
| T75 | **Drummer queue grouped by status** (assigned / drafting / submitted / approved / posted) | [x] Done | L12 — `/tasks` queue groups assigned, drafting, submitted, approved, and posted |
| T76 | **Drop time tracker** — remove work-session timer from My Day, strip time surfaces from drummer profile | [x] Done | Timer slide replaced with "Ready to drum?" CTA; no time-based metrics on drummer profile |

### Dropped from scope

| Item | Where | Action |
|------|-------|--------|
| Work session timer | `Dashboard.tsx` step 5 | ✅ Slide replaced with "Ready to drum?" CTA (T76) |
| Time-based drummer metrics | Drummer profile, leaderboards | ✅ No time-based metrics exist — only output-based stats |

_Full backlog planning notes, the delivery-log history, database schema, and source-doc links are maintained in the source docs (see `docs/PM-MASTER-DOC.md` and `src/content/docs/delivery-log.md`)._
