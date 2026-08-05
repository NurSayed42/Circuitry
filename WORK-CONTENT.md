# Work page (`http://localhost:3000/work`) — Full Content Inventory

Client-side page — project list is fetched live from `/api/projects` (Sanity
CMS) after the page loads, not hardcoded.

Source files:
- `src/app/work/page.tsx`
- `src/components/ProjectCard.tsx` (shared with the homepage Case Studies grid)

No page-specific `<title>`/meta description is set (this page is a client
component, `"use client"`, so it inherits the default from `src/app/layout.tsx`:
"Circuitry Labs — Web, Mobile & AI Systems").

---

## Page header

- Eyebrow: "Work"
- Heading: "Everything we've built, filed by category."

## Category filter buttons

All · Web · Mobile · Software · AI

(Clicking a button filters the grid below client-side; no page reload.)

## Project grid states

- **While loading:** "Loading projects…"
- **No projects in the selected category:** "No projects in this category yet."
- **Otherwise:** grid of `ProjectCard`s, same layout/fields as the homepage
  Case Studies section — category badge, status, title, industry, problem/summary,
  outcome (→ prefixed), up to 3 stack tags, optional "View on App/Play Store →"
  link, optional "Details limited — confidential client work" note.

All project data itself (titles, descriptions, industries, etc.) lives in Sanity
CMS, not in this file's source — exact wording depends on what's published there.
