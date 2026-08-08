# Homepage (`http://localhost:3000/`) — Full Content Inventory

Every visible word/sentence currently on the homepage, in the exact order it
appears top to bottom, copied verbatim from the source. Sections rendered by
the root layout (Header, Footer) apply to every page, not just `/`.

**Updated** after a second enterprise-B2B-positioning pass, tightened to the
buyer-question sequence "what do you build → can they build what I need →
have they built similar systems → why trust them → how do they engineer →
how does delivery run → next step." Nine sections, each answering exactly
one question. "What We Build" (capability cards) replaces the previous
problem/solution framing — proof of capability now lives in Featured
Systems instead. Engineering Standards / What You'll Receive content that
used to live in a merged trust section has been redistributed: process-y
claims moved into the new Engineering Approach section, deliverable claims
stayed in the trust section as a chip row. Engineering Team and the
Partner/agencies section have been removed from the homepage — Engineering
Team is now on `/about`, Partner stays on `/services`.

**Then a third pass refactored the Hero specifically**: new badge/headline/
copy, CTA buttons renamed, the trust bar changed from a checklist to compact
pills, the 4-column stat row removed entirely, and the architecture visual
relabeled to a generic layered diagram (Web/Mobile Apps → API Gateway →
Business/AI Services → Data Layer → Cloud Infrastructure) with no specific
database or framework names. Supersedes the previous version of this file.

Source files:
- `src/app/layout.tsx` (Header + Footer wrapper, `<title>`/meta description)
- `src/app/page.tsx` (assembles the sections below)
- `src/components/Header.tsx`, `Hero.tsx`, `ArchitectureVisual.tsx`,
  `ServicesShowcase.tsx`, `WhyChooseUs.tsx`, `EngineeringApproach.tsx`,
  `TechnologiesSection.tsx`, `ProcessSection.tsx`, `ProjectCard.tsx`,
  `FaqSection.tsx`, `FinalCta.tsx`, `Footer.tsx`
- `src/lib/site.ts` (shared data: services, faqs, contact info)

---

## Browser tab (metadata)

- **Title:** SyntaxHubIT | Product Engineering Company for Custom Software & AI Solutions
- **Meta description:** SyntaxHubIT is a product engineering company that designs, builds, and maintains custom software, AI solutions, and mobile applications for startups, growing businesses, and software partners worldwide.

---

## Header (sticky, all pages)

- Logo/site name: **SyntaxHubIT**
- Nav links: Services · Work · About · Contact
- Nav CTA button: **Discuss Your Project**

---

## 1. Hero section

*(Refactored to a tighter, six-element structure — status badge, headline,
supporting copy, CTA row, trust strip, architecture visual. Nothing else.
The previous 4-column stat row was removed entirely — that kind of trust
content belongs in a later section, not the Hero.)*

- Status badge: "Enterprise Software Engineering & AI Solutions"
- Headline: "Enterprise Software & AI Solutions Built Around Your Business."
- Supporting copy (width-limited): "We design and build custom software, secure web platforms, mobile applications, and AI-powered solutions tailored to your business goals—not off-the-shelf products."
- Primary CTA button: **Start Your Project** (links to `/start-a-project`)
- Secondary CTA button: **Explore Our Work** (links to `/work`)
- Trust strip (compact pills, no icons, same row): Source Code Ownership · Direct Engineer Access · Fixed Scope & Milestones · Post-Launch Support

### Hero visual (right side) — `ArchitectureVisual`

Titled "System Architecture," with a HUD status row above it: **Core
Systems Live** (green dot) · **Low-Latency Routing** (pulsing blue dot) ·
**Encrypted Data Flow** (cyan dot) — deliberately non-numeric; no invented
uptime/latency percentages, per the site's no-fabricated-metrics rule.

A 3D isometric glassmorphic diagram (dark translucent cards, blurred
per-node neon glow, subtle interactive tilt that follows the cursor): **Web
Apps** + **Mobile Apps** → **API Gateway** (cyan glow) → **Business
Services** + **AI Services** (electric-blue glow) → **Data Layer** (indigo
glow) → **Cloud Infrastructure**. No specific database or framework names.
Connector lines are animated SVG "laser beams" — a cyan→blue→indigo
gradient stroke with small glowing pulses continuously traveling along each
path. Hovering a node brightens its border and glow. All motion is skipped
under `prefers-reduced-motion` (paths freeze at a static frame, the tilt
stays neutral) without changing which elements render, avoiding a
hydration mismatch between server and client.

---

## 2. "What We Build"

- Eyebrow: "What We Build"
- Heading: "Software built around your business, not the other way around."
- Four capability cards — title, one-sentence description, "Learn more →" link (all four link to `/services`):
  1. **Enterprise Software** — Internal systems and business platforms built around how your team actually works.
  2. **Web Applications** — Fast, reliable web platforms and customer portals that scale with your traffic.
  3. **Mobile Applications** — iOS and Android apps built on one codebase, synced with your backend in real time.
  4. **AI Solutions** — Assistants and workflow automation that take repetitive manual work off your team's plate.

---

## 3. "Featured Systems"

- Eyebrow: "Featured Systems"
- Link: **View all work →** (links to `/work`)
- **When Sanity has featured projects:** Heading "Systems we've actually shipped." Grid of up to 3 **featured projects pulled live from Sanity CMS**. Each project card shows, when present: category badge, status, title, industry, problem/summary, outcome, up to 3 stack tags, store link, confidentiality note.
- **Fallback (shown only when zero featured projects exist in Sanity)** — Heading: "The kind of systems we build." Subtext: "Representative engineering scenarios — specific client work is under NDA." Grid of 3 anonymized cards, each with an industry tag, project title, short overview, a compact "architecture preview" (Client → Service → Data icon row), tech-stack tags, and a "View Case Study →" link (to `/work`). Content sourced from the real problem/solution pairs already written in `site.ts` `services[].cases`, not fabricated client work:
  1. **B2B Client Portal** (B2B SaaS) — "A concurrent-login B2B portal architecture, designed so backend performance doesn't degrade as traffic grows." Stack: Next.js · React · Node.js
  2. **AI Support Assistant** (Healthcare & Support Teams) — "An AI assistant trained on internal documentation to resolve repetitive support questions automatically." Stack: OpenAI · Anthropic Claude · DeepSeek
  3. **High-Availability Commerce Backend** (E-commerce & High-Traffic Platforms) — "A load-tested backend architecture built to stay online through peak-traffic spikes." Stack: Spring Boot · Microservices · MySQL

---

## 4. "Why Businesses Choose Us"

- Eyebrow: "Why Businesses Choose Us"
- Heading: "Built to earn trust, not just close deals."
- Six checkmarked reasons: Business-first engineering · Transparent collaboration · Long-term maintainability · Production-ready delivery · Full source code ownership · Direct communication
- "Every Engagement Includes" chip row: Complete Source Code · Technical Documentation · 30–90 Day Warranty · Maintenance Options

---

## 5. "Engineering Approach"

- Eyebrow: "Engineering Approach"
- Heading: "How we engineer, not just how we deliver."
- **Desktop (md+):** six-stage pill row (icon + label, connected by chevron separators, no description text — kept deliberately concise/visual), wraps if needed: Design → Architecture → Development → Testing → Deployment → Continuous Improvement
- **Mobile (below md):** a distinct layout, not a compressed version of the desktop row — a vertical timeline with one full-width card per step (icon badge + title + one-line description), connected by a single continuous vertical line through the icon column:
  1. **Design** — Wireframes and UX decisions made before code is written.
  2. **Architecture** — System structure and data flow mapped out end to end.
  3. **Development** — Clean, tested code built under one consistent codebase.
  4. **Testing** — Automated and manual checks before anything ships.
  5. **Deployment** — Shipped to production with monitoring in place.
  6. **Continuous Improvement** — Ongoing refinement based on real usage and feedback.

---

## 6. "Technology Ecosystem"

- Eyebrow: "Technology Ecosystem"
- Categorized grid (name + original brand icon in its official brand color, grouped by column, not a logo wall):
  - **Backend** — Spring Boot · Node.js
  - **Frontend** — React · Next.js
  - **Mobile** — Flutter · React Native
  - **AI** — Python · OpenAI · Claude · Gemini
  - **Infrastructure** — Docker · AWS · PostgreSQL

---

## 7. "Delivery Process"

*(id="process" — anchor target linked from the Services page)*

- Eyebrow: "Delivery Process"
- Heading: "How a client engagement actually runs."
- Subtext: "A structured approach that takes your web, mobile, and AI vision from discovery to production, then keeps it running."

### Four steps

1. **Discovery** — We learn your business and lock scope and milestones before any code is written.
2. **Planning** — Technical design and wireframes, reviewed with you before development starts.
3. **Build** — Web, mobile, and AI workflows built under one codebase, with testing and security checks in every sprint.
4. **Launch & Support** — We ship to production with full documentation, a 30–90 day warranty, and optional ongoing maintenance.

---

## 8. FAQ section

- Eyebrow: "FAQ"
- Heading: "Frequently Asked Questions"
- Subtext: "Everything you need to know about our engineering process and engagement model."

### Questions & answers (accordion, all collapsed by default)

1. **What's the estimated timeline for a full system?**
   MVPs take 4–6 weeks; full platforms take 8–12 weeks. Milestones are fixed before we write any code.

2. **Who owns the source code once the project is done?**
   You do — 100%, from day one. No license fees, no retained rights, no vendor lock-in.

3. **Can we sign an NDA before sharing project details?**
   Yes — just mention it when you reach out and we'll sign before any detailed scoping call.

4. **How do payments and milestones work?**
   Fixed milestones agreed upfront, with payment tied to each one. No hourly billing, no surprise invoices.

5. **Do you provide maintenance?**
   Yes. Every project includes a post-launch support window, plus optional ongoing maintenance plans after that.

6. **Can you work with our existing systems, or do we need to start from scratch?**
   Yes — we regularly integrate with and modernize existing systems. We start by auditing what you already have before recommending a full rebuild or incremental modernization.

---

## 9. Final CTA section

- Eyebrow: "Need a Product Engineering Partner?"
- Heading: "Let's Discuss Your Project"
- Subtext: "Book a 30-minute call. We'll review your scope and outline a clear plan to build it."
- Primary CTA button: **Book a Discovery Session** (links to `/start-a-project`)
- Secondary text link: **Email Us Directly** (mailto: hello@syntaxhubit.com)

---

## Footer (all pages)

- Site name: **SyntaxHubIT**
- Tagline: "Web, mobile & AI systems — designed, built, and shipped."
- **Company** column: About · Contact
- **Services** column (links to `/services`, titles pulled from the shared `services` data): Custom Web Applications · Mobile App Development · AI Solutions & Business Automation · Backend Engineering & Cloud Infrastructure
- **Work** column *(new, split out from Company)*: View All Work (links to `/work`)
- **Contact** column:
  - Email: hello@syntaxhubit.com
  - Location: Dhaka, Bangladesh
  - *(placeholder phone number removed — no longer shown)*
- Compact tech summary line *(new)*: "Built with Next.js, Spring Boot, React Native & OpenAI"
- Bottom bar: "© [current year] SyntaxHubIT. Building reliable software for modern businesses." / "Business-first software engineering. Built in Bangladesh."

*(A "Resources" column was considered per the latest design brief but deliberately omitted — there's no blog/whitepaper content on the site yet to link to, and an empty column would read as unfinished rather than premium.)*

---

## What changed in this latest pass

- **Hero:** headline updated to "Enterprise Software, Engineered By The People Who Run It." (adds explicit enterprise positioning to the previously-approved engineer-access angle); `ArchitectureVisual` gained a "Cloud Infrastructure" node as its final layer.
- **"Business Problems We Solve" → "What We Build":** reverted to simple capability cards (title, one-line description, "Learn more" link) — a deliberate strategy change from the prior pass's problem/solution framing. Proof-of-capability now comes from Featured Systems instead of this section.
- **"Featured Work" → "Featured Systems":** fallback cards redesigned from Problem/Solution/Outcome framing to a portfolio-card shape (Project Title, Industry, Overview, Architecture Preview, Tech Summary, "View Case Study →" link to `/work`), still sourced from real `site.ts` content.
- **"Why Clients Choose Us" → "Why Businesses Choose Us":** the Code Quality/Security/Delivery standards sub-groups were removed from this section (that content's spirit now lives in the new Engineering Approach section instead, avoiding duplicate "how we work" messaging); the 6 checklist reasons were reworded to match the new design brief's suggested trust language.
- **New "Engineering Approach" section:** a concise 6-stage technical lifecycle strip (Design → Architecture → Development → Testing → Deployment → Continuous Improvement), visually and topically distinct from the "Delivery Process" section — one is methodology/technical rigor, the other is the client-facing project timeline.
- **"Technologies" → "Technology Ecosystem":** switched from a single-row icon strip to a categorized grid (Backend / Frontend / Mobile / AI / Infrastructure), still the same 12 real technologies, no logo wall.
- **"Our Process" → "Delivery Process":** relabeled steps from Discovery/Architecture/Sprint Delivery/Production & Support to Discovery/Planning/Build/Launch & Support — frees up "Architecture" as a name for the Engineering Approach section instead, avoiding the same word appearing in two different sections.
- **"Engineering Team" removed from the homepage** — relocated to `/about`, content unchanged (6 capability areas, no headcount implied).
- **"Partner With SyntaxHubIT" removed from the homepage** — it already lives on `/services`, so nothing is lost, just no longer duplicated on `/`.
- **FAQ:** swapped the "how do you communicate / what happens after launch" question for "can you work with our existing systems, or do we need to start from scratch?" — a more common enterprise-buyer objection (legacy system compatibility) that wasn't covered before.
- **Final CTA:** unchanged from the previous pass.
- **Footer:** added a dedicated "Work" column (previously folded into Company) and a compact one-line tech summary; a "Resources" column was considered and deliberately left out (no resource content exists yet).
