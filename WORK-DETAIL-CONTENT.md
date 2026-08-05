# Project detail page (`http://localhost:3000/work/[slug]`) — Full Content Inventory

Dynamic page — one URL per project (e.g. `/work/some-project-slug`), all copy
pulled from that project's record in Sanity CMS. This file documents the
**template**: every label and static sentence that surrounds the CMS fields,
in the order they render.

Source file: `src/app/work/[slug]/page.tsx`

No page-specific/dynamic `<title>`/meta description is set — inherits the
default from `src/app/layout.tsx`.

---

## Static template text (same on every project page)

- Back link: "← All work" (links to `/work`)
- Confidential-project notice (shown only if the project is marked confidential):
  "Client details withheld under confidentiality. Scope-level description only — no internal business logic. Full technical scope available on request."
- Section label: "Challenge" (shown only if a `problem` field is set on the project)
- Section label: "Solution" (always shown — renders `project.description`)
- Section label: "Business Result" (shown only if `outcome` is set)
- Section label: "Technology" (always shown — renders `project.stack` as tags)
- Store link text (shown only if `storeLink` is set): "View on App Store / Play Store →"
- Closing card:
  - "Building something similar?"
  - Link: **Let's talk about your project →** (links to `/start-a-project`)

## Per-project fields pulled from Sanity (vary by project)

- Category badge, Status, Industry (shown as "· Industry" next to status)
- Title
- Problem / Challenge text
- Description / Solution text
- Outcome / Business Result text
- Tech stack tags
- Store link URL (if any)
- Confidential flag (if any)

Exact wording for any given project depends entirely on what's published in
Sanity CMS for that project — not stored in this codebase.
