# Services page (`http://localhost:3000/services`) — Full Content Inventory

**Updated** after a buyer-psychology/copywriting refinement pass: grouped
capability chips (instead of a flat list), modal field labels softened
("Typical Timeline" → "Typical Delivery Range", "Best For" → "Common Use
Cases"), the Engineering Standards / Technologies / Process sections
de-duplicated from the homepage (condensed or link-out instead of a full
repeat), and the "Why Companies Choose Circuitry Labs" comparison table
removed entirely. Supersedes the previous version of this file.

Source files:
- `src/app/services/page.tsx` (`<title>`/meta description)
- `src/components/ServicesClient.tsx` (page shell + section order)
- `src/components/WhoWeHelp.tsx`
- `src/components/ServiceScene.tsx` (one full-bleed scroll-stacked card per service)
- `src/components/ServiceModal.tsx` (the mini case-study popup)
- `src/components/EngineeringStandards.tsx` (shared with homepage; rendered here with `condensed`)
- `src/components/SecurityWarranty.tsx`
- `src/components/TechnologiesSection.tsx` (shared with homepage; rendered here with `condensed`)
- `src/components/WhatYouReceive.tsx` (shared component, services-specific content passed as props)
- `src/components/DeliveryModel.tsx`
- `src/components/PartnerSection.tsx` (shared component, services-specific content passed as props)
- `src/components/CtaBand.tsx`
- `src/lib/site.ts` → `services` array (description, idealFor, grouped capabilities, tech stack, and 2 mini case studies each)

---

## Browser tab (metadata)

- **Title:** Custom Software Development Services — Circuitry Labs
- **Meta description:** Custom software development, AI solutions, mobile app development, and backend engineering for startups, growing businesses, and software partners.

---

## 1. Intro / Hero

- Eyebrow: "Services"
- Heading (H1): "Custom Software Development Services"
- Subtext: "We help startups, growing businesses, and software companies design, build, and maintain reliable software products — from MVPs to production platforms."
- Trust line: You'll always work directly with engineers · Direct engineer access · Source code ownership

---

## 2. "Who We Help"

- Eyebrow: "Who We Help"
- Three audiences:
  1. **Startups** — Ship an MVP fast, on a stack that won't need a rebuild once you get traction.
  2. **Growing Businesses** — Replace spreadsheets and outgrown tools with systems built around how you actually work.
  3. **Software Companies & Agencies** — Extra engineering capacity for your team, on a white-label or subcontracting basis.

---

## 3. Service cards (scroll-stacked, numbered 01–04)

Each card shows, top to bottom: eyebrow "Service", title, "Perfect For →" audience tag, description, **grouped** capability chips (category label + chips, not a flat list), a CTA button, then the tech-stack chips at the very bottom (de-emphasized, below a divider).

### 01 — Custom Web Applications
"We build custom web applications that help businesses automate operations, manage customers, and deliver better digital experiences."
- Perfect For: Startups · Growing Businesses · SMEs
- Capabilities:
  - **Business Systems** — ERP · CRM
  - **Customer Experience** — Customer Portals · Marketplaces · Booking Systems
  - **Internal Operations** — Internal Dashboards · Admin Panels
- Stack: Next.js · React · Node.js · Spring Boot · MySQL · Tailwind CSS
- CTA: **See Real Business Problems →**

### 02 — Mobile App Development
"We build cross-platform mobile apps for customers, field teams, and internal operations — one codebase, real-time sync, every store."
- Perfect For: Startups Launching a Mobile Product · Field-Service Businesses · Consumer Apps
- Capabilities:
  - **Customer-Facing** — Customer Apps · Delivery Apps
  - **Field & Operations** — Field Workforce Apps · Internal Apps
  - **Industry-Specific** — Healthcare Apps
- Stack: React Native · Flutter · Firebase · Node.js APIs
- CTA: **See Real Business Problems →**

### 03 — AI Solutions & Business Automation
"We build AI assistants, document automation, and workflow automation that remove repetitive manual work from your team."
- Perfect For: Support Teams Drowning in Tickets · Teams Doing Manual Data Entry · Businesses New to AI
- Capabilities:
  - **Assistants & Chat** — AI Assistants · Chatbots
  - **Knowledge & Documents** — Knowledge Base AI · Document AI
  - **Automation & Insights** — Automation · Reporting
- Stack: OpenAI · Anthropic Claude · DeepSeek · Llama 3 · LangChain · Pinecone · Python
- CTA: **See Real Business Problems →**

### 04 — Backend Engineering & Cloud Infrastructure
"We build backend systems, APIs, and cloud deployments engineered for dependable uptime as you grow."
- Perfect For: Businesses Outgrowing Their Backend · Teams Needing Dependable APIs · Software Companies
- Capabilities:
  - **Core Backend** — API Development · Authentication · Database Design
  - **Integration** — Integrations
  - **Cloud & Ops** — Cloud Deployment · Monitoring · Deployment
- Stack: Spring Boot · Microservices · MySQL · PostgreSQL · Docker · Kubernetes · AWS · GCP
- CTA: **See Real Business Problems →**

---

## 4. "See Real Business Problems" modal (per service)

Header: "Real business problems" / service title / "Close ✕" button.
Each service shows **2** mini case studies, structured as:
**Problem → How we solve it → Business outcome → Typical Delivery Range / Common Use Cases**,
closing with one CTA for the whole modal: **Discuss a Similar Project** (→ `/start-a-project`).

*(Field labels updated this pass: "Typical Timeline" → "Typical Delivery Range"; "Best For" → "Common Use Cases" — reads as an expectation range rather than a firm promise.)*

### Custom Web Applications

1. **Problem:** Our website is slow and looks outdated — visitors bounce before they even see what we offer.
   **How we solve it:** We rebuild it on Next.js with edge rendering, so pages load noticeably faster even on mobile networks.
   **Business outcome:** Faster pages, a lower bounce rate, and more visitors who stick around long enough to convert.
   **Typical delivery range:** 3–5 Weeks · **Common use cases:** E-commerce, Marketing Sites, SMEs

2. **Problem:** We need a client/B2B portal, but our current stack chokes when too many people log in at once.
   **How we solve it:** We design the backend for concurrent load from day one — proper caching, connection pooling, and APIs built to scale.
   **Business outcome:** A portal that stays reliable as login traffic grows, instead of falling over at the worst possible time.
   **Typical delivery range:** 6–10 Weeks · **Common use cases:** B2B SaaS, Growing Startups, Software Companies

### Mobile App Development

1. **Problem:** We need an app on both iOS and Android, but building two separate native apps doubles our budget.
   **How we solve it:** We build one React Native / Flutter codebase that ships to both stores, cutting dev time and long-term maintenance in half.
   **Business outcome:** One app store submission process, one codebase to maintain, and a materially smaller engineering bill.
   **Typical delivery range:** 6–10 Weeks · **Common use cases:** Startups, Consumer Apps, SMEs

2. **Problem:** Our field staff work in areas with no signal, and the app just breaks when they lose connection.
   **How we solve it:** We design offline-first, so the app keeps working locally and syncs automatically the moment connection returns.
   **Business outcome:** Field staff keep working through dead zones instead of losing data or standing around waiting for bars.
   **Typical delivery range:** 8–12 Weeks · **Common use cases:** Logistics, Field Service, Healthcare

### AI Solutions & Business Automation

1. **Problem:** Our support team spends hours answering the same questions every day.
   **How we solve it:** We build an AI assistant trained on your own documentation, policies, and knowledge base.
   **Business outcome:** Reduce repetitive support work while providing faster responses to employees and customers.
   **Typical delivery range:** 3–6 Weeks · **Common use cases:** Healthcare, Finance, SaaS, Internal Teams

2. **Problem:** We tried a chatbot before, but it confidently made up wrong answers.
   **How we solve it:** We ground every response in vector search over your real data, so answers are traceable to a source instead of guessed.
   **Business outcome:** Answers your team can actually trust, each one traceable back to a real document instead of a guess.
   **Typical delivery range:** 4–8 Weeks · **Common use cases:** SaaS, Finance, Customer Support Teams

### Backend Engineering & Cloud Infrastructure

1. **Problem:** Our system goes down during peak traffic — exactly when customers actually need it.
   **How we solve it:** We design load-tested backend systems built for dependable uptime, not bolted on after launch.
   **Business outcome:** The system stays up through the traffic spikes that used to take it down.
   **Typical delivery range:** 6–10 Weeks · **Common use cases:** E-commerce, SaaS, High-Traffic Platforms

2. **Problem:** We failed a security audit and don't know where to even start fixing it.
   **How we solve it:** We implement security best practices across the stack and document them, so the next audit is a formality, not a scramble.
   **Business outcome:** A documented security posture that turns the next audit into a formality instead of a scramble.
   **Typical delivery range:** 4–8 Weeks · **Common use cases:** Finance, Healthcare, B2B SaaS

---

## 5. "Engineering Standards" — condensed variant

*(De-duplicated from the homepage. Instead of repeating the full grouped grid, shows a one-line summary + a link out.)*

- Eyebrow: "Engineering Standards"
- Text: "Every service follows the same standard — Code Quality, Security, Delivery."
- Link: **See full engineering standards →** (links to `/#engineering-standards`, the homepage section)

---

## 6. "Security & Warranty"

- Eyebrow: "Security & Warranty"
- Heading: "Every project includes."
- Six items: NDA · Documentation · Testing · Deployment · Monitoring · Source Code

---

## 7. "Technologies" — condensed variant

*(De-duplicated from the homepage. Single-row icon strip instead of the full bordered-card grid.)*

- Label: "Technologies"
- Same 12 logos as the homepage, shown inline: Spring Boot · React · Next.js · Flutter · React Native · Python · Docker · AWS · PostgreSQL · OpenAI · Claude · Gemini

---

## 8. "You'll Receive"

- Eyebrow: "You'll Receive"
- Heading: "Every service ships with the same delivery standard."
- Six items: Source Code · API Docs · Deployment · Training · Warranty · Support

---

## 9. Process link-out

*(Replaces a full repeat of the homepage's 8-step Process section.)*

- Text: "Need to understand how we deliver?"
- Link: **See our engineering process →** (links to `/#process`, the homepage section)

---

## 10. "How We Work" (Delivery Model)

- Eyebrow: "How We Work"
- Heading: "A delivery model built for accountability."
- Four items:
  1. **Fixed Scope** — Every project starts with a fixed scope and milestone plan — no open-ended hourly billing.
  2. **Dedicated Team** — A consistent team of engineers stays on your project from discovery to launch.
  3. **Engineering Partner** — We work as an extension of your team — direct access, no account managers in between.
  4. **Maintenance** — Optional ongoing plans keep the system running and updated after launch.

---

## 11. "Engineering Support for Software Companies" (white-label partnership)

- Eyebrow: "Engineering Support for Software Companies"
- Heading: "Need additional development capacity?"
- Subtext: "We work as a white-label engineering partner for agencies and software companies — extra hands on your projects, without the hiring overhead."
- CTA button: **Discuss Partnership** (links to `/contact`)

---

## 12. Final CTA band

- Heading: "Know which service you need? Let's scope it."
- Button: **Start a Project** (links to `/start-a-project`)

---

## What changed in this latest pass

- **Capabilities restructured:** each service's capability chips now render in labeled groups (e.g. Business Systems / Customer Experience / Internal Operations) instead of one flat, randomly-ordered list — same underlying items, better scanability.
- **Modal field labels softened:** "Typical Timeline" → "Typical Delivery Range"; "Best For" → "Common Use Cases" (reads as expectation-setting, not a firm promise).
- **Comparison table removed:** the "Why Companies Choose Circuitry Labs" section (Circuitry Labs vs. Freelancers/Offshore Agencies/Hiring Internally) has been taken off the page entirely, along with its `ComparisonSection.tsx` component.
- **De-duplicated from the homepage:**
  - Engineering Standards → condensed one-liner + link to `/#engineering-standards`.
  - Technologies → condensed single-row icon strip instead of the full grid.
  - Process → replaced the full 8-step section with a "See our engineering process →" link to `/#process`.
- **Trust line** on the hero updated to match the homepage wording change: "Founder-led engineering team" → "You'll always work directly with engineers".
