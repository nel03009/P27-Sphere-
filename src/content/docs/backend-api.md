# Backend API Reference

Swagger-style documentation for the PearlSphere backend. **Separate from frontend** — this doc covers Supabase (Auth, DB, RPCs) and Edge Functions only.

---

## Base URL

- **Supabase project:** `https://<project-ref>.supabase.co`
- **Edge Functions:** `https://<project-ref>.supabase.co/functions/v1/<function-name>`

---

## Authentication

All Edge Functions (except those with `verify_jwt = false`) require:

```
Authorization: Bearer <supabase_jwt>
```

Supabase Auth provides the JWT on login. Pass it in requests from the frontend.

---

## Database (Supabase Postgres)

### Tables

| Table | Purpose |
|-------|---------|
| `profiles` | User profile (full_name, avatar_url, email, user_id, client_id) |
| `user_roles` | user_id → role (super_admin, client, drummer_lead, drummer) |
| `clients` | Client/brand (business_name, domain, stage) |
| `websites` | Website per client (client_id, domain, url) |
| `site_reports` | AEO/SEO analysis results (url, user_id, scores, branding, etc.) |

### Enums

| Enum | Values |
|------|--------|
| `app_role` | super_admin, client, drummer_lead, drummer |
| `client_stage` | demo, initial_report, strategy, pre_optimization, drumming, report_again_iterate |

### RPCs

| Function | Args | Returns | Purpose |
|----------|------|---------|---------|
| `get_user_role` | `_user_id` (uuid) | `app_role` | Get user's role |
| `has_role` | `_user_id` (uuid), `_role` (app_role) | boolean | Check if user has role |

### RLS

- **profiles:** Users read own; super_admin reads all
- **user_roles:** Users read own; super_admin manages all
- **clients:** super_admin full access; client users read own (via profiles.client_id)
- **websites:** super_admin full access; client users read own client's websites
- **site_reports:** Users read/insert/update/delete own; super_admin reads all

---

## Edge Functions

### firecrawl-search

**Auth:** `verify_jwt = false` (no JWT required)

| Method | Body | Response |
|--------|------|----------|
| POST | `{ query: string, options?: { limit?, lang?, country?, tbs? } }` | Firecrawl search results |

**Env:** `FIRECRAWL_API_KEY`

---

### firecrawl-scrape

**Auth:** `verify_jwt = false`

| Method | Body | Response |
|--------|------|----------|
| POST | `{ url: string, options?: { formats?, onlyMainContent? } }` | Scraped content (markdown, html, links, screenshot, branding) |

**Env:** `FIRECRAWL_API_KEY`

---

### analyze-seo

**Auth:** `verify_jwt = false`

| Method | Body | Response |
|--------|------|----------|
| POST | `{ html?, markdown, url, links? }` | SEO/AEO analysis (scores, checks, structured data) |

Parses HTML/markdown for SEO signals (title, meta, h1–h3, images, canonical, OG, schema, etc.).

---

### groq-enrich-report

**Auth:** `verify_jwt = false`

| Method | Body | Response |
|--------|------|----------|
| POST | `{ url, markdown, overview? }` | `{ modelScores, competitorBenchmarks }` |

**Env:** `GROQ_API_KEY`

---

### invite-user

**Auth:** Required. **Role:** super_admin only.

| Method | Body | Response |
|--------|------|----------|
| POST | `{ email, password, full_name?, role? }` | `{ user }` |

Creates user via Supabase Auth admin API; inserts profile and user_roles.

---

### reset-user-password

**Auth:** Required. **Role:** super_admin only.

| Method | Body | Response |
|--------|------|----------|
| POST | `{ user_id, password? }` | `{ ok: true, mode: "set", email }` — sets password and activates profile |
| POST | `{ user_id, send_email: true, redirect_to? }` | `{ ok: true, mode: "email", email }` — emails reset link |

---

### delete-user

**Auth:** Required. **Role:** super_admin only.

| Method | Body | Response |
|--------|------|----------|
| POST | `{ user_id }` | `{ success: true }` or error |

Deletes user via Supabase Auth admin API. Cannot delete self.

---

### chat

**Auth:** Required (JWT).

| Method | Body | Response |
|--------|------|----------|
| POST | `{ messages: Array<{ role, content }> }` | SSE stream (chat completions) |

**Env:** `LOVABLE_API_KEY` — proxies to Lovable AI gateway (Gemini).

---

## Error Responses

| Status | Meaning |
|--------|---------|
| 400 | Bad request (missing/invalid body) |
| 401 | Unauthorized (no/invalid JWT) |
| 403 | Forbidden (wrong role) |
| 500 | Server error (env not set, external API failure) |

All errors: `{ success?: false, error?: string }` or `{ error: string }`

---

## Frontend Integration

Frontend calls Edge Functions via `supabase.functions.invoke()`:

```ts
const { data, error } = await supabase.functions.invoke("firecrawl-search", {
  body: { query: "pearl sphere", options: { limit: 10 } },
});
```

Database access via `supabase.from("table").select()`, `.insert()`, etc. See `src/integrations/supabase/`.
