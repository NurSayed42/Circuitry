# Services page (`http://localhost:3000/services`) — Full Content Inventory

**Completely rebuilt** for an enterprise B2B audience evaluating $20k–$100k
custom software projects. The information architecture changed, not just the
styling: the old long stacked scroll-cards + popup case-study modal are gone,
replaced by a discovery grid + four self-contained "solution" sections, each
with an inline accordion instead of a modal. The underlying `services` data
in `site.ts` was also restructured — the 4 solutions are now Enterprise
Software / Web Applications / Mobile Applications / AI Solutions (previously
Custom Web Applications / Mobile App Development / AI Solutions & Business
Automation / Backend Engineering & Cloud Infrastructure). This is the first
version of this file to describe that structure — supersedes all previous
versions.

Source files:
- `src/app/services/page.tsx` (`<title>`/meta description)
- `src/components/ServicesClient.tsx` (page shell + section order + inline Final CTA)
- `src/components/ServicesHero.tsx`
- `src/components/SolutionsGrid.tsx` (the 4-card discovery grid)
- `src/components/SolutionDetail.tsx` (repeated once per solution)
- `src/components/ScenarioAccordion.tsx` (the "View Typical Business Scenarios" accordion — replaces the old popup modal)
- `src/components/DeliveryModel.tsx` (Section 4 — "Flexible Engagement Models")
- `src/components/FaqSection.tsx` (shared with the homepage; now prop-driven — this page passes its own heading/subtext/questions)
- `src/lib/site.ts` → `services` array (title, description, idealFor, whatWeBuild, commonUseCases, stack, cases), `projectDeliverables`, `servicesFaqs`

---

## Browser tab (metadata)

- **Title:** Custom Software & AI Solutions — SyntaxHubIT
- **Meta description:** Enterprise software, web platforms, mobile applications, and AI solutions built around your business — from MVPs to production platforms.

---

## 1. Hero

- Eyebrow: "Services"
- Heading (H1): "Custom Software & AI Solutions Built Around Your Business."
- Subtext: "We design and build secure web platforms, enterprise software, mobile applications, and AI-powered solutions tailored to your business — not off-the-shelf products."
- Primary CTA: **Start Your Project** (links to `/start-a-project`)
- Secondary CTA: **Book Discovery Call** (links to `/contact`)
- Trust strip (compact pills, no icons): Source Code Ownership · Direct Engineer Access · Fixed Scope Projects · Post-Launch Support

---

## 2. "Choose Your Solution" — discovery grid

- Eyebrow: "Choose Your Solution"
- Heading: "Four ways we turn a business problem into shipped software."
- Responsive grid: 1 column on mobile, 2 columns on tablet and desktop
- Four equal-height cards, each with only: icon, title, one-sentence description, "Best For" tags, and a **View Details →** link that smooth-scrolls to that solution's section further down the page (`#enterprise`, `#web`, `#mobile`, `#ai`) — no navigation, no modal

1. **Enterprise Software** — "Internal systems and business platforms built around how your team actually works — not off-the-shelf software you have to work around." Best For: Growing Businesses · B2B SaaS · High-Traffic Platforms
2. **Web Applications** — "Fast, reliable web platforms and customer portals that scale with your traffic — built to convert visitors, not just look good." Best For: Startups · E-commerce · SMEs
3. **Mobile Applications** — "iOS and Android apps built on one codebase, synced with your backend in real time — for customers and field teams alike." Best For: Startups · Field-Service Businesses · Consumer Apps
4. **AI Solutions** — "Assistants and workflow automation that take repetitive manual work off your team's plate — grounded in your own data, not guesses." Best For: Support Teams · Operations Teams · Businesses New to AI

---

## 3. Detailed solution sections (one per solution, identical structure, repeated 4×)

Each section: `id` anchor matching the solution's key (for the discovery grid's "View Details" links) · icon + title + intro · "What We Build" (bullet list) · "Common Use Cases" (industry tag chips) · "Technologies" (compact chips) · a **"View Typical Business Scenarios"** accordion (collapsed by default, expands inline — never a modal, never navigates away) · "Included In Every Project" (compact icon grid, same 6 items every time). Sections alternate white/neutral-50 background bands for rhythm.

### Enterprise Software (`#enterprise`)
- Intro: same as the discovery-card description above
- What We Build: ERP · CRM · Internal Dashboards · Admin Panels
- Common Use Cases: E-commerce · SaaS · High-Traffic Platforms · Finance · Healthcare · B2B SaaS
- Technologies: Spring Boot · Microservices · PostgreSQL · Docker · Kubernetes · AWS
- Scenarios (in the accordion):
  1. **Problem:** Our system goes down during peak traffic — exactly when customers actually need it. **Solution:** We design load-tested backend systems built for dependable uptime, not bolted on after launch. **Outcome:** The system stays up through the traffic spikes that used to take it down. **Typical delivery range:** 6–10 Weeks
  2. **Problem:** We failed a security audit and don't know where to even start fixing it. **Solution:** We implement security best practices across the stack and document them, so the next audit is a formality, not a scramble. **Outcome:** A documented security posture that turns the next audit into a formality instead of a scramble. **Typical delivery range:** 4–8 Weeks

### Web Applications (`#web`)
- What We Build: Customer Portals · Marketplaces · Booking Systems · Marketing Sites
- Common Use Cases: E-commerce · Marketing Sites · B2B SaaS · Growing Startups · SMEs
- Technologies: Next.js · React · Node.js · Spring Boot · MySQL · Tailwind CSS
- Scenarios:
  1. Slow/outdated website losing visitors → rebuilt on Next.js with edge rendering → faster pages, lower bounce rate. **3–5 Weeks**
  2. B2B portal choking under concurrent logins → backend designed for concurrent load from day one → stays reliable as traffic grows. **6–10 Weeks**

### Mobile Applications (`#mobile`)
- What We Build: Customer Apps · Delivery Apps · Field Workforce Apps · Internal Apps
- Common Use Cases: Startups · Consumer Apps · Logistics · Field Service · Healthcare
- Technologies: React Native · Flutter · Firebase · Node.js APIs
- Scenarios:
  1. Two separate native apps doubling the budget → one React Native/Flutter codebase for both stores → smaller engineering bill. **6–10 Weeks**
  2. Field staff losing data with no signal → offline-first design, syncs on reconnect → field staff keep working through dead zones. **8–12 Weeks**

### AI Solutions (`#ai`)
- What We Build: AI Assistants · Chatbots · Knowledge Base AI · Document AI
- Common Use Cases: Healthcare · Finance · SaaS · Internal Teams · Customer Support Teams
- Technologies: OpenAI · Anthropic Claude · LangChain · Pinecone · Python · DeepSeek
- Scenarios:
  1. Support team answering the same questions daily → AI assistant trained on internal docs → less repetitive work, faster responses. **3–6 Weeks**
  2. Chatbot confidently making up wrong answers → every response grounded in vector search over real data → answers your team can actually trust. **4–8 Weeks**

**"Included In Every Project"** (identical in all four sections): Source Code Ownership · Technical Documentation · Deployment Assistance · Knowledge Transfer · Warranty · Post-launch Support

---

## 4. "Flexible Engagement Models"

- Eyebrow: "Delivery Models"
- Heading: "Flexible Engagement Models"
- Four equal cards, one short sentence each:
  1. **Fixed Scope Projects** — A defined scope and milestone plan agreed upfront — no open-ended hourly billing.
  2. **Dedicated Engineering Team** — A consistent team of engineers stays on your project from discovery to launch.
  3. **Team Extension** — We work as an extension of your in-house team — direct access, no account managers.
  4. **Maintenance & Support** — Ongoing plans that keep the system running, updated, and supported after launch.

---

## 5. FAQ

- Heading: "Frequently Asked Questions"
- Subtext: "Everything you need to know before starting a project with us."
- Six questions (services-specific set — swaps the homepage's "payments and milestones" question for one about working with an in-house team, a more common objection on this page):
  1. **Who owns the source code?** — You do — 100%, from day one. No license fees, no retained rights, no vendor lock-in.
  2. **Can you work with our internal team?** — Yes — we regularly work alongside in-house engineers, either as a dedicated build team or as an extension of yours, with direct communication throughout.
  3. **Can you sign an NDA?** — Yes — just mention it when you reach out and we'll sign before any detailed scoping call.
  4. **Do you support existing systems?** — Yes — we regularly integrate with and modernize existing systems. We start by auditing what you already have before recommending a full rebuild or incremental modernization.
  5. **How long does a typical project take?** — MVPs take 4–6 weeks; full platforms take 8–12 weeks. Milestones are fixed before we write any code.
  6. **Do you provide post-launch maintenance?** — Yes. Every project includes a post-launch support window, plus optional ongoing maintenance plans after that.

---

## 6. Final CTA

- Heading: "Ready to discuss your project?"
- Subtext: "Tell us what you're building and we'll recommend the best approach."
- Primary CTA: **Start Your Project** (links to `/start-a-project`)
- Secondary CTA: **Book Discovery Call** (links to `/contact`)

---

## Removed entirely in this rebuild

- **"Who We Help"** — removed from this page (component `WhoWeHelp.tsx` kept — still used on `/about`)
- **"Engineering Standards"** (condensed link-out) — component deleted (`EngineeringStandards.tsx`), was only used here
- **"Security & Warranty"** — component deleted (`SecurityWarranty.tsx`); its content is now covered per-solution by "Included In Every Project"
- **"Technologies" condensed strip** — replaced by compact per-solution tech chips inside each solution section instead of one global strip
- **"You'll Receive"** — component deleted (`WhatYouReceive.tsx`); replaced by the per-solution "Included In Every Project" grid
- **Process link-out** ("See our engineering process →") — removed
- **Popup case-study modal** — `ServiceModal.tsx` and the scroll-stacked `ServiceScene.tsx` deleted entirely, replaced by the inline `ScenarioAccordion`
- **"Engineering Support for Software Companies"** (white-label/Partner section) — component deleted (`PartnerSection.tsx`), was only used here
- Any homepage-repeated content or duplicated trust messaging

## What's new / changed in the underlying data (`site.ts`)

- `services` restructured from 4 entries (web/mobile/ai/architecture) to 4 different entries (enterprise/web/mobile/ai) — "Enterprise Software" absorbs the old "Backend Engineering & Cloud Infrastructure" service's 2 real scenarios (peak-traffic uptime, security audit) and the old "Custom Web Applications" service's internal-systems capabilities (ERP/CRM/Internal Dashboards/Admin Panels); "Web Applications" keeps the customer-facing subset (Customer Portals/Marketplaces/Booking Systems/Marketing Sites)
- Grouped `capabilities` replaced by a flat `whatWeBuild` array (4 items per solution)
- New `commonUseCases` field per solution, derived from the real `cases[].bestFor` data (never invented)
- New shared `projectDeliverables` and `servicesFaqs` exports
- This restructuring also updates, automatically and with no code changes required: the Footer's "Services" column links, and the "Service you need" options on the `/start-a-project` form — both read from the same `services` array
