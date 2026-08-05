# Contact page (`http://localhost:3000/contact`) — Full Content Inventory

Source file: `src/app/contact/page.tsx`
Uses `site.email` ("hello@circuitrylabs.com") from `src/lib/site.ts`.

No page-specific `<title>`/meta description is set — inherits the default
from `src/app/layout.tsx`.

---

## Page header

- Eyebrow: "Contact"
- Heading: "Get in touch."
- Subtext: "Usually responds within 24 business hours. Free consultation available, NDA available upon request. Or reach us directly at hello@circuitrylabs.com. Have a project in mind? Start a project instead." (email is a `mailto:` link, "Start a project" links to `/start-a-project`)

## Form fields (in order)

1. Name (required)
2. Email (required)
3. Message (required, textarea)

## Error messages

- Generic fallback on submit failure: "Something went wrong."
- Network failure: "Could not reach the server. Try again."

## Submit button

- Default: "Send message"
- While sending: "Sending…"

## Success state (after submit)

- "Message sent."
- "Thanks — we'll get back to you at the email you gave us."
