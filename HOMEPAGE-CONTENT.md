# Homepage (`http://localhost:3000/`) — Full Content Inventory

Every visible word/sentence currently on the homepage, in the exact order it
appears top to bottom, copied verbatim from the source. Sections rendered by
the root layout (Header, Footer) apply to every page, not just `/`.

**Updated** after a buyer-psychology/copywriting refinement pass (headline,
trust bar, Solutions tile count, Engineering Standards grouping, an honest
NDA-based "Featured Work" fallback, a re-added Industries section, and a
"Meet the Team" → "Engineering Team" rework that presents capabilities
instead of headcount). Supersedes the previous version of this file.

Source files:
- `src/app/layout.tsx` (Header + Footer wrapper, `<title>`/meta description)
- `src/app/page.tsx` (assembles the sections below)
- `src/components/Header.tsx`, `Hero.tsx`, `BusinessFlowVisual.tsx`,
  `ServicesShowcase.tsx`, `SolutionsWeBuild.tsx`, `WhyChooseUs.tsx`,
  `EngineeringStandards.tsx`, `IndustriesSection.tsx`, `TechnologiesSection.tsx`,
  `ProcessSection.tsx`, `WhatYouReceive.tsx`, `MeetTheTeam.tsx`,
  `PartnerSection.tsx`, `ProjectCard.tsx`, `FaqSection.tsx`, `FinalCta.tsx`, `Footer.tsx`
- `src/lib/site.ts` (shared data: services, faqs, contact info)

---

## Browser tab (metadata)

- **Title:** Circuitry Labs | Product Engineering Company for Custom Software & AI Solutions
- **Meta description:** Circuitry Labs is a product engineering company that designs, builds, and maintains custom software, AI solutions, and mobile applications for startups, growing businesses, and software partners worldwide.

---

## Header (sticky, all pages)

- Logo/site name: **Circuitry Labs**
- Nav links: Services · Work · About · Contact
- Nav CTA button: **Discuss Your Project**

---

## 1. Hero section

- Status badge: "Available for new builds"
- Headline: "Custom Software That Solves Real Business Problems."
- Sub-headline: "From internal business systems to customer-facing platforms, we help companies replace manual work with reliable software."
- Primary CTA button: **Discuss Your Project** (links to `/start-a-project`)
- Secondary CTA button: **View Our Work** (links to `/work`)
- Trust bar (checkmarked items): Direct Engineer Access · Full Source Code Ownership · Fixed Scope & Milestones · 30–90 Day Warranty

### Hero visual (right side) — `BusinessFlowVisual`

A vertical flow of 4 connected cards: **Business → Software → Automation → Growth**

### Hero stat row (bottom of Hero, 4 columns)

1. **Direct Engineer Collaboration** — Talk straight to the people building your system — no account managers in between
2. **Enterprise Engineering Practices** — Clean architecture, code reviews, and CI/CD-ready workflows on every project
3. **Documentation Included** — Every handoff comes with docs your team can actually use
4. **Long-Term Maintenance Available** — We stay on after launch with ongoing support and maintenance plans

---

## 2. "What We Build" (Services Showcase)

- Eyebrow: "What We Build"
- Heading: "Software built around your business, not the other way around."
- Four cards:
  1. **Custom Software Development** — Business tools and internal systems built around how your team actually works.
  2. **Web Application Development** — Fast, reliable web platforms and customer portals that scale with your traffic.
  3. **Mobile App Development** — iOS and Android apps built on one codebase, synced with your backend in real time.
  4. **AI Solutions & Automation** — Assistants and workflow automation that take repetitive manual work off your team's plate.
- Additional Expertise row: API Development · Cloud Deployment · DevOps · System Integration · Legacy Modernization

---

## 3. "Solutions We Build"

- Eyebrow: "Solutions We Build"
- Heading: "Solutions built for how your business actually runs."
- Subtext: "Whatever system your team needs — internal tool or customer-facing platform — chances are we've already built something like it."
- Eight solution tiles *(trimmed from 11)*: ERP · CRM · Customer Portal · Booking · Inventory · AI Assistant · Dashboard · Document Automation

---

## 4. "Why Circuitry Labs"

- Eyebrow: "Why Circuitry Labs"
- Heading: "Why companies work with us."
- Six items (checkmarked): You'll always work directly with engineers · Direct communication · Clean architecture · Documentation included · Source code ownership · Long-term partnership

---

## 5. "Engineering Standards"

*(id="engineering-standards" — anchor target linked from the Services page)*

- Eyebrow: "Engineering Standards"
- Heading: "Built the way serious engineering teams expect."
- Subtext: "The same practices your own engineers — or your clients' — would look for, on every project we ship."
- Now grouped into 3 categories instead of one flat list:
  - **Code Quality** — Clean Architecture · Code Reviews · Git-based Workflow
  - **Security** — Secure Authentication · Automated Testing · CI/CD Ready
  - **Delivery** — API Documentation · Cloud Deployment · Knowledge Transfer

---

## 6. "Featured Work" (Case Studies)

- Eyebrow: "Featured Work"
- Heading: "Systems we've actually shipped."
- Link: **View all work →** (links to `/work`)
- Grid of up to 3 **featured projects pulled live from Sanity CMS**. Each project card shows, when present: category badge, status, title, industry, problem/summary, outcome, up to 3 stack tags, store link, confidentiality note.
- **Fallback (shown only when zero featured projects exist in Sanity)** — rewritten from a list of specific (unverified) project names to an honest, single NDA-framed message:
  - Heading: "Selected Internal & Client Projects"
  - Text: "Most of our work is covered by client NDAs. Get in touch and we'll walk you through case studies relevant to your industry."
  - Link: **Discuss Your Project →** (links to `/start-a-project`)

---

## 7. "Recent Work Across Industries" *(re-added)*

- Eyebrow: "Recent Work Across Industries" (previously "Industries We Serve"; section had been removed, now restored, icon-only, no paragraph)
- Six industry tiles (icon + label only): Healthcare · Banking · Education · SaaS · Logistics · Manufacturing

---

## 8. "Technologies"

*(id="technologies")*

- Eyebrow: "Technologies"
- Logo grid (name + icon only, no descriptions): Spring Boot · React · Next.js · Flutter · React Native · Python · Docker · AWS · PostgreSQL · OpenAI · Claude · Gemini

---

## 9. "Our Process"

*(id="process" — anchor target linked from the Services page)*

- Eyebrow: "Our Process"
- Heading: "A mature, 8-step process from discovery to long-term support."
- Subtext: "A structured approach that takes your web, mobile, and AI vision from discovery to production, then keeps it running."

### Eight steps

1. **Discovery** — We learn your business and map what the system actually needs to do.
2. **Planning** — Scope, milestones, and dates get fixed before any code is written.
3. **Design** — Wireframes and technical design, reviewed with you before we build.
4. **Development** — Web, mobile, and AI workflows built under one consistent codebase.
5. **Quality Assurance** — Automated testing and security checks, reviewed live in sprint demos.
6. **Deployment** — We ship to production and hand over full source code and documentation.
7. **Warranty** — A 30–90 day warranty window covers fixes after launch at no extra cost.
8. **Maintenance** — Ongoing support plans for teams who want us to keep looking after the system.

---

## 10. "What You'll Receive"

- Eyebrow: "What You'll Receive"
- Heading: "Every engagement ends with more than a link."
- Six items (icon + label only): Complete Source Code · Technical Documentation · Deployment Guide · Knowledge Transfer Session · 30–90 Day Warranty · Maintenance Options

---

## 11. "Engineering Team" *(renamed from "Meet the Team")*

- Eyebrow: "Engineering Team"
- Heading: "Founder-led, engineer-driven."
- Subtext: "No account manager between you and the people writing your code — every engagement is covered end to end, from architecture to QA."
- Six **capability areas** *(replaces the previous 3 named individual roles, so the page no longer implies a specific headcount)*:
  1. **Engineering Leadership** — Architecture decisions, delivery accountability, and client communication.
  2. **Product Engineering** — Turning requirements into a system that actually ships.
  3. **Frontend Engineering** — Web UI built for speed, accessibility, and polish.
  4. **Backend Engineering** — APIs, databases, and infrastructure that hold up under load.
  5. **AI Engineering** — RAG systems, agents, and automation grounded in your data.
  6. **Quality Assurance** — Testing and security checks before anything reaches production.

---

## 12. "Partner With Circuitry Labs"

- Eyebrow: "Partner With Circuitry Labs"
- Heading: "Need a reliable engineering partner?"
- Subtext: "We work with agencies and software companies as an extension of their engineering team, through white-label and subcontracting partnerships."
- CTA button: **Talk About Partnering** (links to `/contact`)

---

## 13. FAQ section

- Eyebrow: "FAQ"
- Heading: "Frequently Asked Questions"
- Subtext: "Everything you need to know about our engineering process and engagement model."

### Questions & answers (accordion, all collapsed by default)

1. **Can we build just a web app or mobile app first without the whole system?**
   Yes. Start with any single piece — web, mobile, or an AI workflow — built to expand later without a rebuild.

2. **What's the estimated timeline for a full system?**
   MVPs take 4–6 weeks; full platforms take 8–12 weeks. Milestones are fixed before we write any code.

3. **Who owns the source code once the project is done?**
   You do — 100%, from day one. No license fees, no retained rights, no vendor lock-in.

4. **Can we sign an NDA before sharing project details?**
   Yes — just mention it when you reach out and we'll sign before any detailed scoping call.

5. **How do payments and milestones work?**
   Fixed milestones agreed upfront, with payment tied to each one. No hourly billing, no surprise invoices.

6. **Do you provide maintenance?**
   Yes. Every project includes a post-launch support window, plus optional ongoing maintenance plans after that.

7. **How do you communicate during development, and what happens after launch?**
   You talk directly with the engineers building your system — no sales reps, no middlemen — via a dedicated channel and regular demos. After launch you get full source code, docs, and a support window.

---

## 14. Final CTA section

- Eyebrow: "Need a Product Engineering Partner?"
- Heading: "Let's Discuss Your Project"
- Subtext: "Book a 30-minute discovery session. We'll go through your project scope and lay out a clear plan to build it."
- Primary CTA button: **Book a Discovery Session** (links to `/start-a-project`)
- Secondary text link: **Email Us Directly** (mailto: hello@circuitrylabs.com)

---

## Footer (all pages)

- Site name: **Circuitry Labs**
- Tagline: "Web, mobile & AI systems — designed, built, and shipped."
- **Company** column: About · Work · Contact
- **Services** column (links to `/services`, titles pulled from the shared `services` data): Custom Web Applications · Mobile App Development · AI Solutions & Business Automation · Backend Engineering & Cloud Infrastructure
- **Contact** column:
  - Email: hello@circuitrylabs.com
  - Location: Dhaka, Bangladesh
  - *(placeholder phone number removed — no longer shown)*
- Bottom bar: "© [current year] Circuitry Labs. Building reliable software for modern businesses." / "Business-first software engineering. Built in Bangladesh."

---

## What changed in this latest pass

- **Hero:** headline and subheadline rewritten to be buyer-outcome-focused rather than generic; trust bar's "Security-First Development" swapped for "Fixed Scope & Milestones" (security is assumed by buyers; predictable delivery sells harder).
- **Solutions We Build:** cut from 11 tiles to 8 (dropped Internal Business Systems, Learning Management Platform, Healthcare Platform; a few tiles shortened — "Booking Platform"→"Booking", "Inventory Management"→"Inventory", "Business Dashboard"→"Dashboard").
- **Why Circuitry Labs:** "Founder-led engineering team" → "You'll always work directly with engineers" (less generic-agency-sounding).
- **Engineering Standards:** flat 9-item list regrouped into 3 labeled categories (Code Quality / Security / Delivery); also gained `id="engineering-standards"` so the Services page can deep-link to it, and an optional condensed variant (used on the Services page, not here).
- **Featured Work fallback:** replaced the 5 specific-but-unverified project names (which read as fabricated) with a single honest "Selected Internal & Client Projects — most of our work is under NDA" message and a CTA.
- **Industries:** re-added to the homepage (was removed earlier, kept in code unused) as "Recent Work Across Industries" — icon-only tiles, no prose; industry list also updated (Retail/Finance → Banking/SaaS).
- **Meet the Team → Engineering Team:** replaced 3 named individual roles (which read as "we're only three people") with 6 capability areas, so the page communicates coverage without exposing headcount.
- **Process:** gained `id="process"` so the Services page can deep-link to it instead of duplicating the full section.
- **Technologies:** gained an optional condensed variant (used on the Services page, not here).
