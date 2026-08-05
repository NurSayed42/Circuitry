# Start a Project page (`http://localhost:3000/start-a-project`) — Full Content Inventory

Source files:
- `src/app/start-a-project/page.tsx` (`<title>`/meta description)
- `src/components/StartAProjectForm.tsx`
- `src/lib/site.ts` → `services` (feeds the "Service you need" options)

---

## Browser tab (metadata)

- **Title:** Start a Project — Circuitry Labs
- **Meta description:** Tell us what you're building — service, budget, and timeline — and we'll reply within 1–2 business days with what it actually takes to ship it.

---

## Page header

- Eyebrow: "Start a Project"
- Heading: "Tell us what you're building."
- Subtext: "Reply within 1–2 business days. Or reach us directly at hello@circuitrylabs.com. Just have a quick question? Contact us instead." (the email and "Contact us" are links — email is `mailto:`, "Contact us" links to `/contact`)

## Form fields (in order)

1. Name (required)
2. Email (required)
3. Company (optional)
4. Industry (optional)
5. Expected number of users (optional)
6. Current software you use, if any (optional)
7. **Service you need** — single-select pills: Web Platforms & Portals · Mobile Ecosystems · AI & Automation Pipelines · Core Enterprise Architecture · Not sure yet
8. **Budget range** — single-select pills: Under $2k · $2k–$5k · $5k–$15k · $15k+ · Not sure yet
9. **Timeline** — single-select pills: ASAP · 1–3 months · 3–6 months · Just exploring
10. **Anything else you need?** (optional, multi-select pills): Mobile app · AI features · Admin panel · Hosting · Maintenance plan
11. Project details (required, textarea)

## Validation messages

- "Please select a budget range."
- "Please select a timeline."
- Generic fallback on submit failure: "Something went wrong."
- Network failure: "Could not reach the server. Try again."

## Submit button

- Default: "Send message"
- While sending: "Sending…"

## Success state (after submit)

- "Message sent."
- "Thanks — we'll get back to you at the email you gave us."
