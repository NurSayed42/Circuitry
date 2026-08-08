# About page (`http://localhost:3000/about`) — Full Content Inventory

**Updated** — full rewrite: founder-led story instead of a generic studio
description, a "Meet the Founder" bio section, Engineering Principles, a
4-card "How We Work", reused "Who We Help" / "Why SyntaxHubIT" sections,
a founder's note, and a closing CTA. The old "Mission" block and the 3-person
"The team" grid have been removed entirely. Supersedes the previous version
of this file.

Source files:
- `src/app/about/page.tsx` (`<title>`/meta description — newly added, this page previously had none)
- `src/components/FFounderSection.tsx`
- `src/components/EngineeringPrinciples.tsx`
- `src/components/HowWeWorkCards.tsx`
- `src/components/MeetTheTeam.tsx` (moved here from the homepage during its enterprise-B2B redesign pass)
- `src/components/WhoWeHelp.tsx` (shared with the Services page, same content)
- `src/components/WhyChooseUs.tsx` (shared with the homepage; rendered here with different eyebrow/heading/reasons props)
- `src/components/FounderNote.tsx`
- `src/components/CtaBand.tsx`

---

## Browser tab (metadata)

- **Title:** About SyntaxHubIT | Founder-Led Product Engineering Company
- **Meta description:** Learn about SyntaxHubIT, a founder-led product engineering company building custom software, AI-powered solutions, and modern applications for startups, growing businesses, and software companies.

---

## 1. Intro

- Eyebrow: "About"
- Heading (H1): "About SyntaxHubIT"
- Paragraph 1: "SyntaxHubIT is a founder-led product engineering company based in Bangladesh."
- Paragraph 2: "We started SyntaxHubIT after working on production software projects and seeing how many businesses struggle with software that becomes difficult to maintain, expensive to extend, or disconnected from how their teams actually work."
- Paragraph 3: "Our goal is simple: build software that's reliable today and maintainable years from now."

---

## 2. "Meet the Founder"

- Eyebrow: "Meet the Founder"
- Avatar: initials placeholder ("NS") — no photo asset available, not faked
- Name: **Nur Sayed**
- Title: "Founder & Product Engineer"
- Bio: "Nur Sayed founded SyntaxHubIT after years of building and maintaining production software, and watching too many businesses get stuck with systems that were hard to extend, harder to hand off, and never quite built for what came after launch. That experience shaped how SyntaxHubIT works today: fewer handoffs, more direct communication, and software that's built to be maintained, not just shipped. Every engagement is treated as a long-term engineering relationship rather than a one-off delivery — clean architecture, real documentation, and a team that's still around after the invoice is paid."
- Focus tags: Product Engineering · Enterprise Software · AI Systems · Production Delivery
- Selected Recognition: "Startup & Scaleup Program — Accelerating Bangladesh (2025)"

---

## 3. "Our Engineering Principles"

- Eyebrow: "Our Engineering Principles"
- Six cards:
  1. **Business Before Technology** — We start with what your business actually needs, not with the tech stack that's trendy.
  2. **Maintainable Architecture** — Code built to be understood and extended by whoever maintains it next — including future you.
  3. **Security by Default** — Authentication and data protection built in from the first commit, not bolted on later.
  4. **Documentation Matters** — Every system ships with documentation your team can actually use.
  5. **Direct Communication** — You talk to the engineers building your system — not an account manager relaying messages.
  6. **Long-Term Partnership** — A project isn't done at deployment — it's done when it's running reliably in production.

---

## 4. "How We Work"

- Eyebrow: "How We Work"
- Four cards:
  1. **Transparent Planning** — Scope, milestones, and cost are agreed upfront — no surprises mid-project.
  2. **Direct Engineer Access** — You work directly with the engineer building your system, every step of the way.
  3. **Incremental Delivery** — Working software delivered in stages, reviewed and adjusted as we go.
  4. **Support After Launch** — A warranty window and optional ongoing maintenance keep the system running after we ship.

---

## 5. "Engineering Capabilities" *(moved here from the homepage)*

- Eyebrow: "Engineering Capabilities"
- Heading: "Founder-led, engineer-driven."
- Subtext: "Every engagement is covered end to end, from architecture to QA — across six core capability areas."
- Six capability areas (no implied headcount): Engineering Leadership · Product Engineering · Frontend Engineering · Backend Engineering · AI Engineering · Quality Assurance

---

## 6. "Who We Help"

*(Reused component, identical to the Services page section.)*

- Eyebrow: "Who We Help"
- Three audiences:
  1. **Startups** — Ship an MVP fast, on a stack that won't need a rebuild once you get traction.
  2. **Growing Businesses** — Replace spreadsheets and outgrown tools with systems built around how you actually work.
  3. **Software Companies & Agencies** — Extra engineering capacity for your team, on a white-label or subcontracting basis.

---

## 7. "Why SyntaxHubIT"

*(Reused component, different content from the homepage's version of this section.)*

- Eyebrow: "Why SyntaxHubIT"
- Heading: "Why companies work with SyntaxHubIT."
- Six items (checkmarked): Founder-led Delivery · Documentation Included · Source Code Ownership · Long-Term Support · Direct Engineer Access · Engineering Standards

---

## 8. "A Note From the Founder"

- Eyebrow: "A Note From the Founder"
- Body:
  - "When I started SyntaxHubIT, the goal wasn't to become another software vendor."
  - "The goal was to build software that businesses could confidently rely on for years — not just until the first launch."
  - "Every project we take on is approached as a long-term engineering partnership, with a focus on maintainability, transparency, and solving real operational problems."
  - "If you're looking for engineers who care as much about the long-term success of your product as the initial release, we'd love to talk."
- Signature: "— Nur Sayed, Founder, SyntaxHubIT"

---

## 9. Final CTA band

- Heading: "Looking for a long-term engineering partner?"
- Button: **Let's Discuss Your Project** (links to `/start-a-project`)

---

## What changed in this rewrite

- **Removed entirely:** the generic "software engineering studio" description, the standalone "Mission" card, and the 3-person "The team" grid (headcount is no longer exposed on this page either, consistent with the homepage's "Meet the Team" → "Engineering Team" rework).
- **Added:** a founder-led origin story in the intro, a full "Meet the Founder" bio section, "Our Engineering Principles" (6 cards), a 4-card "How We Work" (replacing a paragraph), a founder's closing note, and a dedicated CTA band.
- **Engineering Capabilities relocated here** from the homepage during its enterprise-B2B redesign pass (homepage now leads with proof via Featured Systems instead of team/capability framing) — content unchanged, 6 capability areas, no headcount implied.
- **Reused, not duplicated:** "Who We Help" (same component as Services) and "Why SyntaxHubIT" (same component as the homepage, now prop-driven so it can show different reasons/heading per page).
- **Metadata added:** this page previously had no page-specific `<title>`/meta description (it inherited the site default); it now has its own.
