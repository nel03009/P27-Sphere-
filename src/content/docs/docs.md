# PearlSphere Docs

Welcome to the PearlSphere documentation. This guide covers every feature in the platform — from running website analyses to the full drummer review flow. Each section includes step-by-step instructions, screenshots, and video walkthroughs.

> **Videos:** Sections marked with a camera icon have video walkthroughs — either embedded Loom/YouTube videos or local recordings stored in the project. To add a video for a feature, record a Loom or save an `.mp4` to `public/docs/videos/` and reference it below.

---

## Account Types & Roles

PearlSphere organizes work around **clients** (brands) and **roles**:

| Role | Who | What they see |
|------|-----|---------------|
| **Super Admin** | Platform administrators | Everything: CRM, LMS, Drummers roster, Settings, Docs, all brand views |
| **Drum Major** | Directors over multiple clients | Super Admin-equivalent access **except Docs** |
| **Drum Lead** | Team managers | Team, Review Queue, Analytics, Conversations, AEO & SEO (scoped to their websites) |
| **Drummer** | Contributors in the field | My Day, Tasks, Queue, Certifications, Metrics, Resources |
| **Client Portal** | Brand managers (clients) | Their own company profile, reports, and drummer activity |

### Login

Enter your email and password to sign in. Your role determines which views you see after login.

![Login screen](/docs/screenshots/login-page.png)

---

## For Drummers

Drummers are the people who engage in real conversations on behalf of brands. Your goal is authentic presence — not spam, but genuine value in the right context.

### My Day (`/dashboard`)

A guided start to your day with 8 slides:

1. **Mission** — Today's focus and motivation
2. **Leadership Moment** — Daily 3-part reflection
3. **Morning Checklist** — Gmail, GCal, Messages check-in
4. **Yesterday's Performance** — Metrics from the previous day
5. **Growth Focus** — Certification and learning progress
6. **Ready to Drum** — Jump into your queue
7. **End-of-Day Reflection** — Wrap up the day
8. **Goodbye** — Sign-off

![My Day — Mission slide](/docs/screenshots/dashboard-mission.png)

![My Day — Leadership Moment](/docs/screenshots/dashboard-leadership.png)

![My Day — Morning Checklist](/docs/screenshots/dashboard-checklist.png)

![My Day — Performance](/docs/screenshots/dashboard-performance.png)

![My Day — Growth Focus](/docs/screenshots/dashboard-growth.png)

![My Day — Ready to Drum](/docs/screenshots/dashboard-ready.png)

![My Day walkthrough](/docs/videos/my-day-walkthrough.mp4)

### Tasks (`/tasks`)

Your assigned tasks across platforms (Reddit, LinkedIn, Instagram, etc.). Draft a response, submit it, and track your progress.

![Tasks](/docs/screenshots/tasks.png)

### My Queue (`/queue`)

Your assigned conversations, organized by status:

- **Assigned** — New conversations waiting for your draft
- **Drafting** — You've started writing (or received revision feedback)
- **Submitted** — Sent to your drum lead for review
- **Ready to Post** — Approved by your drum lead
- **Posted** — Published with a link to the live post

Click any conversation to open the **Draft Workspace**.

**Training gate:** If you haven't completed the required platform certification (e.g., "Reddit 101"), you'll see a training-required message when you try to open a conversation. Complete the course in Certifications first.

![My Queue](/docs/screenshots/queue-overview.png)

![Queue & Draft walkthrough](/docs/videos/queue-draft-walkthrough.mp4)

### Draft Workspace

When you click a conversation in your queue, a workspace opens where you:

1. **See the original conversation** — title, snippet, source URL, and platform
2. **Type your response** — Copy-paste is disabled to ensure authentic writing
3. **View revision history** — See all previous drafts and reviewer feedback
4. **Submit for review** — Sends your draft to the drum lead's Review Queue

After your draft is approved:

5. **Post it** — Go to the platform and publish your reply
6. **Paste the URL** — Enter the link to your published reply
7. **Mark as posted** — Closes the loop

### Certifications (`/certifications`)

Multi-platform training courses with lessons, quizzes, practice exercises, and post evaluation. Your progress is saved automatically.

**Country-specific trainings** (e.g. Rwanda annual tax compliance) are created by super admins in **Create New** → set **Country** to 🇷🇼 Rwanda (or Uganda, Kenya, Nigeria, etc.). Drummers only see courses that match the **country on their profile** (from onboarding/roster), not their IP address. A detected IP location hint may appear for reference if it differs from your profile.

Courses follow **paths** — you must complete prerequisites before unlocking the next course (e.g., LinkedIn 1 before LinkedIn 2). Your admin may grant overrides to skip prerequisites.

**Video lessons** support YouTube, Google Drive, and Loom URLs. All formats render as embedded players directly in the course view — no need to leave PearlSphere to watch.

![Certifications](/docs/screenshots/certifications-overview.png)

![Certifications walkthrough](/docs/videos/certifications-walkthrough.mp4)

### My Metrics (`/metrics`)

Gamification stats, team leaderboard, and performance charts. Your XP, level, streaks, and badges are saved automatically — pick up where you left off on any device.

![My Metrics](/docs/screenshots/metrics-overview.png)

### Glossary (`/glossary`)

A searchable wiki of drumming terms, platform lingo, and idiom translations. Browse by category (Platform Terms, Drumming Lingo, Idioms & Phrases, Social Media, Business, Technical) or search for any term. Super admins can add, edit, and delete entries. Each term can include example usage and translations in Spanish, Portuguese, Tagalog, and Hindi.

Use the glossary when a drummer needs a shared definition, idiom translation, or platform term. Search by term, category, definition, example, or translation. Super admins can create entries and organize them by labels such as American Idiom, Nigerian Idiom, Business Idiom, or Drumming Lingo.

![Glossary](/docs/screenshots/glossary-overview.png)

### Resources (`/resources`)

Categorized resources and brand guides for your reference. Static guide cards remain available for everyone, and super admins can upload files for the whole team, a specific client, or a specific website. Uploaded files are stored privately and opened through signed links.

### Communication

- **Email** (`/email`) — Inbox for platform notifications
- **Messages** (`/messages`) — Conversations with team members, with unread badges
- **Calendar** (`/calendar`) — Upcoming events and deadlines

---

## For Drum Leads

Drum leads manage drummers and review their work. You see the **Drum Lead** section in the sidebar (scoped to your websites), which includes the Review Queue.

### Review Queue (`/review`)

All drafts submitted by drummers appear here, awaiting your approval or corrections. Drum leads only see drafts from drummers working on their assigned websites.

![Review Queue](/docs/screenshots/review-queue.png)

**How to review a draft:**

1. Open the Review Queue — you see every submitted draft from your team's drummers
2. Click a draft to open the **Review Drawer**
3. Read the original conversation context and the drummer's response
4. View the full **revision history** — every prior draft, status change, and feedback note
5. Choose one:
   - **Approve** — marks the draft as ready to post
   - **Send back** — requires written feedback or a recorded audio note explaining what needs to change

When you send a draft back, the drummer sees your feedback in their workspace and can edit and resubmit. This creates a new revision in the history. The cycle continues until you approve.

**Audio notes:** In the Review Drawer, use **Record note** to leave spoken feedback. The recording is attached to the draft revision and can be replayed from the review history.

**Reassigning posts:** Each draft card has an assign picker (person icon). Click it to reassign the task to a different drummer assigned to that company.

**Visibility:** Super admins see all drafts. Drum majors see drafts only for websites assigned to them in CRM (**Team → Drum major**).

![Review flow walkthrough](/docs/videos/review-flow-walkthrough.mp4)

### For Drum Majors

Drum majors are assigned in **Settings** (role **Drum Major**) and linked to each client website on the CRM client detail page (**Team → Drum major**).

#### Drum Major Review Queue (`/review`)

Same approve / send-back flow as drum leads, scoped to your assigned clients. Use **Client** and **Drum lead** filters to narrow the queue, and **All statuses** to browse full review history (not only awaiting review).

Super admins can filter **Assignments** by **Drum Major** to see only the client columns that major owns.

### Analytics Dashboard (`/analytics`)

Aggregated performance metrics for your team. See total tasks, completion rates, and per-website breakdowns. Filter by time period and drill into individual drummer stats.

### The Review Flow (end to end)

```
Drummer types draft
  → Submits for review
    → Drum Lead reviews
      → Approves → Drummer posts → Pastes URL → Marked as posted
      → Sends back with feedback → Drummer revises → Resubmits
        → (cycle repeats until approved)
```

Every step is recorded. The full revision history — including every draft version and every piece of reviewer feedback — is visible to drum leads, drum majors, and admins.

---

## For Brands & Clients

### AEO & SEO Analysis (`/aeo-seo`)

Analyze your websites to understand your online visibility. Enter a URL and the platform crawls and analyzes it to produce:

1. **AEO Score** (Answer Engine Optimization) — How AI-powered answer engines cite and surface your content. Sub-scores: coverage, share of voice, sentiment, accuracy.
2. **SEO Score** — How well search engines crawl, index, and rank your content. Covers technical, content, media, social, and speed.
3. **Improvement Plan** — Prioritized actions based on your scores.

![AEO & SEO gallery](/docs/screenshots/aeo-seo-gallery.png)

![AEO analysis walkthrough](/docs/videos/aeo-analysis-walkthrough.mp4)

### Full Report (`/aeo-seo/report`)

A detailed breakdown of your analysis with:

- Hero header with overall score
- Overview, AEO, and SEO tabs
- 7-LLM analysis grid with official favicons
- Conversations carousel
- Competitor benchmark
- Action plan (quick wins, this week, strategic)
- **Analysis Provenance** — Shows exactly how your scores were generated:
  - **Prompt version** — Which version of the scoring prompt was used
  - **AI model** — Which language model produced the scores
  - **Prompt hash** — A unique fingerprint of the full prompt, so you can confirm nothing changed between runs
  - **Search queries** — The exact keywords used during the analysis

### Conversations (`/conversations`)

Discover relevant conversations where your brand can participate. Search across platforms, filter by type, and see scored opportunities with relevance ratings.

**Assigning conversations:** Click the person icon on any conversation card to assign it to a drummer. Drum leads see drummers assigned anywhere in that company. Super admins see all drummers.

**Assignment gating:** When assigning a conversation to a drummer, the system checks if that drummer has completed the required platform training. If not, the assignment is blocked with a message showing which courses are needed.

**Saved search queries:** For drum leads, the Conversations page automatically loads search queries saved for your assigned websites. Super admins see all enabled queries.

**Sources:** Saved queries can target Web, Reddit, Quora, LinkedIn, Instagram, Facebook, or a custom `site:` source. Quora searches are filtered through `site:quora.com`.

**Keyword relevance:** Newly pulled conversation results are checked against the saved query terms before they appear in the feed. If a result does not contain at least one meaningful keyword from the query in its title, description, content, or URL, it is not shown or saved.

**Result limits and Stop:** Use the result limit control to run a small test, pull 10, set a custom number, or run auto mode. The Stop button clears queued UI results and ignores late responses from the current run.

**Reject/blacklist:** Use **Reject** on a conversation to remove that URL and prevent it from coming back in future crawls for the same website.

![Conversations](/docs/screenshots/conversations-overview.png)

### Live Sphere (`/live-sphere`)

The brand portal — a visual overview of all clients with brand-forward cards showing logos, brand colors, and AEO/SEO badges.

Click into a client to see their full profile with tabs:

- **Profile** — Bento overview with SEO, AEO, Action Plan, Posts, Backlinks, Opportunities, Knowledge Base, and Team
- **Settings** — Assign drummers, drum lead, brand KB, start date, stage
- **Conversations** — Client-scoped conversation feed
- **Resources** — Static guides and uploaded files scoped to the client/website

![Live Sphere](/docs/screenshots/live-sphere-list.png)

![Live Sphere walkthrough](/docs/videos/live-sphere-walkthrough.mp4)

---

## For Super Admins

Super admins manage the entire platform. You can preview other roles (Drum Lead, Drummer) using the perspective dropdown in the sidebar. Drum Majors have the same platform access as Super Admins, except they cannot access Docs.

### CRM — Clients (`/clients`)

Your brand pipeline. View all clients, filter by stage, and manage the sales-to-delivery flow.

1. **View all clients** — See every client with their current stage
2. **Create client** — Add business name, domain, and starting stage
3. **Update stage** — Change a client's pipeline stage inline
4. **Drill into client** — Click a client to see their detail page with website, team, and reports timeline

![Clients CRM](/docs/screenshots/clients-list.png)

![CRM walkthrough](/docs/videos/crm-walkthrough.mp4)

### Drummers Roster (`/drummers`)

Manage your team of drummers. View the full roster, import new drummers via CSV, and assign them to clients.

**CSV roster import:**

1. Open `/drummers` as a super admin.
2. Click **Import roster CSV**.
3. Use **Download CSV template** if you need the standard roster format.
4. Select a CSV file and review the preview before importing.
5. Existing users are matched by name or Pearl email and updated without changing login status.
6. New users are created as pending users. If a work email is missing or invalid, the importer uses a pending placeholder email.

[Download roster CSV template](/docs/templates/pearl-roster-template.csv)

![Drummers Roster](/docs/screenshots/drummers-roster.png)

### LMS Admin (`/lms`)

Full learning management system for creating and managing training:

- **Courses** — Create courses with 7 step types (lessons, quizzes, practice, rate_post, video, etc.)
- **Paths** — Set prerequisites so courses unlock in order (e.g., LinkedIn 1 before LinkedIn 2)
- **Overrides** — Grant/revoke course access for individual users
- **Evergreen Actions** — Daily tasks surfaced in the first 8-10 tasks each day
- **Reports** — Per-drummer progress reports and CSV export. Super admins see all users; drum leads see only drummers assigned to their websites.

Evergreen actions are configured from the LMS admin page. Add the recurring action, set the platform/client context when needed, and it will surface in My Day so drummers see daily repeat work alongside their assigned tasks.

![LMS Admin](/docs/screenshots/lms-admin.png)

![LMS walkthrough](/docs/videos/lms-walkthrough.mp4)

### Settings (`/settings`)

Team management, roles, and platform configuration:

- **Team members & roles** — View and manage all users with role assignments
- **Invite team member** — Send invitations via email
- **Impersonation** — View the platform as another user for support/debugging

### Profile & Social Handles (`/settings`, Profile tab)

Every user can manage their social profiles from Settings. For each platform you use (Reddit, LinkedIn, Instagram, TikTok, Facebook, Twitter/X, WhatsApp), you can save:

- **Username** — Your handle on the platform
- **Account email** (optional) — The email tied to that account, helpful for admins coordinating logins
- **Profile URL** — Direct link to your profile

Add as many handles as you need. This information is used to match you with the right conversations and track where you post.

![Settings — Profile & Social Handles](/docs/screenshots/settings-social-handles.png)

---

## Adding Video Tutorials

PearlSphere docs support three video formats. To add a walkthrough:

**Loom** (recommended for quick recordings):
```
![Title](https://www.loom.com/share/YOUR_VIDEO_ID)
```

**YouTube**:
```
![Title](https://www.youtube.com/watch?v=YOUR_VIDEO_ID)
```

**Local file** (stored in the project at `public/docs/videos/`):
```
![Title](/docs/videos/your-video.mp4)
```

All three render as embedded players in the docs page. To replace a placeholder video with a real recording, save your `.mp4` to `public/docs/videos/` using the same filename (e.g., `my-day-walkthrough.mp4`).

---

## FAQ

**What if I only have one website?**
PearlSphere works with a single site or many. Connect your URL and the platform will analyze it.

**How often are scores updated?**
Scores are generated when you run an analysis. You can re-analyze periodically to track progress.

**Who can access the Docs?**
Docs are password-protected. Contact your PearlSphere administrator for access.

**Where do drummers get their tasks?**
Conversations are auto-assigned to drummers on a brand's website. They appear in the drummer's Queue. Drummers also see tasks in the Tasks view.

**How does the review flow work?**
Drummer drafts a response in the Queue workspace, submits it for review. The drum lead sees it in the Review Queue, approves it or sends it back with feedback. Full revision history is visible to all managers and admins. After approval, the drummer posts it and pastes the URL to close the loop.

**What happens if a drummer hasn't completed training?**
The system blocks them from working on conversations for that platform. They'll see which courses they need to complete. Admins can grant overrides in the LMS if needed.

**Can I embed video walkthroughs in these docs?**
Yes. Paste a Loom or YouTube link using the image syntax (`![Title](https://www.loom.com/share/abc123)`) and it will render as an embedded video player. You can also store `.mp4` files in `public/docs/videos/` and reference them the same way.

**What video formats work in courses?**
YouTube, Google Drive share links, and Loom — the platform auto-converts them into embedded players. Just paste the share link when creating a course step.

**What is the Glossary for?**
The Glossary is a shared dictionary of platform terms, drumming lingo, and idiom translations. It helps new team members ramp up and keeps everyone aligned on terminology. Super admins manage entries; all team members can search and browse.

**Can a drum lead reassign posts to another drummer?**
Yes. In the Review Queue, each card has an assign picker. Click it and select a different drummer assigned to that company. The task moves to their queue immediately.

**What does "Analysis Provenance" mean on a report?**
It tells you exactly how the AEO/SEO scores were generated — which AI model, which prompt version, a hash fingerprint of the prompt, and which search queries were used. This is useful for auditing and comparing runs over time.

---

## Developer Docs

| Doc | Route | Password |
|-----|-------|----------|
| Style Guide | `/docs/brand` | env |
| Backend API | `/docs/backend-api` | env |
| Frontend | `/docs/frontend` | env |
| PM Tracker | `/docs/pm` | env |
