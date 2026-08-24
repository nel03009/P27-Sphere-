# What's Next — PearlSphere

**Last updated:** 2026-05-13

## This session
- [x] Read PM-MASTER-DOC and this file
- [x] Review flow fix — removed AI coaching from draft workspace (T11)
- [x] Role-gated `/review` to drum leads and admins only
- [x] Moved Review Queue to Brand Admin nav section
- [x] Verified RLS policies on `conversation_drafts` — correct for role visibility
- [x] Added Loom/YouTube video embed support to docs renderer
- [x] Extended Playwright screenshot tests for Queue, Review, CRM, Drummers, LMS
- [x] Rewrote `public/docs/docs.md` with per-feature walkthroughs
- [ ] Run `npm run test:all-screenshots` to regenerate screenshots (needs TEST_EMAIL/TEST_PASSWORD + dev server)

## Recommended next (implementation order)

1. **Drop time tracker** (T76) — remove work-session timer slide + time surfaces
2. **Wire gating into queue/assign** (T3) — prevents Trainual purchase
3. **Dummy data audit** (T10, B1/T25, T35) — credibility risk with live clients
4. **Client tracking dashboard V1** (L13/L14) — "just needs to exist"
5. **AEO prompt versioning** — new requirement from Wade meeting

## Active priorities (pick one)

| # | Priority | Status | Notes |
|---|----------|--------|-------|
| P1 | Task assignment | 🔴 Not started | Persist tasks, link to client/drummer |
| P2 | Drummer–Drum Lead relationship | 🟡 Partial | `website_drummers` exists; drum lead role link pending |
| P3 | Gamification persistence | 🔴 Not started | Move XP/level/badges to DB |
| P4 | Client & website model | 🟢 Done | `clients`, `websites`, `website_drummers` live |
| P5 | Conversations persistence | 🟢 Done | table, scoring, save/dismiss |
| P6 | Live Sphere MVP | 🟢 Done | list + detail with Profile/Conversations/Resources |
| P7 | Role-based access tests | 🟡 Partial | Playwright screenshot tests exist, no role matrix |
| P8 | Documentation page | 🟢 Done | `/docs`, `/docs/pm`, `/docs/brand`, `/docs/backend-api`, `/docs/frontend` |

## Session log (optional)
- 2025-03-14 — Created session rules, WHATS-NEXT, testing rules, master-doc rule, INITIATIVES, AGENTS.md
- 2026-03-22 — Super Admin CRM: assign websites (Add website / remove), inline stage updates; user docs in `public/docs/docs.md`
- 2026-05-08 — Conversations post links fixed (anchor tags + platform search fallbacks); post titles now 2-line wrap
- 2026-05-13 — Review flow fix: removed AI coaching (T11), role-gated `/review`, moved to Brand Admin nav. Docs rewritten with per-feature walkthroughs + Loom/YouTube video embed support. Screenshot tests extended.
