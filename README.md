# Circuitry Labs — Company Portfolio (Full-Stack)

A full-stack company portfolio built with **Next.js 15 (App Router)**. Frontend + backend
API + a lightweight JSON-file database live in one project — no separate server needed.

## What's included

- **Public site**: Home, Services, Work (filterable by category: Web / Mobile / Software / AI),
  individual project pages, About/Team, Contact form.
- **Backend (API routes)**:
  - `POST /api/contact` — saves incoming contact form messages.
  - `GET/POST /api/projects`, `PUT/DELETE /api/projects/[id]` — project CRUD.
  - `GET /api/messages` — list contact messages (admin only).
  - `POST /api/admin/login`, `/logout`, `GET /api/admin/session` — cookie-based admin auth.
- **Admin dashboard** at `/admin` — password-protected panel to add/edit/delete projects
  by category and read incoming contact messages. No database server to install; data is
  stored in `data/db.json`.

## Real projects already seeded in

- IBBL internal workflow system (marked confidential — details withheld on the public page)
- Zums Certificate Generator (deployed, live)
- Verified local business review platform (MVP design stage)
- E-commerce backend platform (demo)
- SSC certificate OCR extractor (prototype)

Edit, remove, or add to these any time from `/admin`, or directly in `data/db.json`.

## Running it locally

```bash
npm install
cp .env.local.example .env.local   # set your own ADMIN_PASSWORD
npm run dev
```

Visit `http://localhost:3000`. Admin panel: `http://localhost:3000/admin`.

## Before you deploy

1. **Change the admin password.** Set `ADMIN_PASSWORD` in your hosting provider's
   environment variables (Vercel/Render/etc.) — do not leave the default.
2. **Update branding** in `src/lib/site.ts` — company name, tagline, email, phone.
3. **Restore Google Fonts (optional).** This build uses system font fallbacks because the
   sandbox that generated it couldn't reach `fonts.googleapis.com`. To use the intended
   Space Grotesk / Inter / IBM Plex Mono pairing, re-add `next/font/google` imports in
   `src/app/layout.tsx` (see git history / comments) — it'll work fine on your machine or
   host with normal internet access.
4. **Swap placeholder project SVG images** in `public/projects/` with real screenshots.
5. **Contact form currently just saves messages** to `data/db.json`, viewable in
   `/admin`. If you want email notifications too, wire `src/app/api/contact/route.ts`
   to an email service (Resend, SendGrid, Nodemailer + SMTP).
6. **Confidential projects**: the IBBL entry is deliberately vague per internship
   confidentiality — verify with your NDA before publishing anything more specific.

## Deployment

Works on any Node hosting that supports Next.js: Vercel (easiest, zero-config), Render,
Railway, or a VPS with `npm run build && npm run start`. Since data is stored in a local
JSON file, use a host with persistent disk (or swap `src/lib/db.ts` for a real database
like PostgreSQL later if you outgrow the JSON store).

## Stack

Next.js 15, React 19, TypeScript, Tailwind CSS v4, cookie-based auth, JSON-file storage.
