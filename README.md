# Circuitry Labs — Company Portfolio

Next.js 16 (App Router) দিয়ে বানানো একটা full company-portfolio website। Frontend + backend API রুট + CMS (Sanity) — সব একই প্রজেক্টে। নিচে পুরো সিস্টেমের **A2Z ফিচার, ফাংশনালিটি ও কনটেন্ট** ফাইল-বাই-ফাইল ধরে লেখা হলো, যাতে কিছু বাদ না যায়।

> এই README কোডবেস সরাসরি পড়ে (প্রতিটা page, component, API route, lib file, Sanity schema) জেনারেট করা হয়েছে — তাই এটাই এই মুহূর্তে সিস্টেমে আসলে যা আছে তার নির্ভরযোগ্য সোর্স।

---

## ১. Tech Stack

| জিনিস | কী ব্যবহার হয়েছে |
|---|---|
| Framework | Next.js 16 (App Router, React Server Components) |
| UI Library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (CSS variables + `@theme inline` টোকেন সিস্টেম) |
| Animation | Framer Motion (`motion`, scroll-linked transforms, `AnimatePresence`) |
| Smooth Scroll | Lenis (Framer Motion-এর frame loop-এর সাথে sync করা) |
| Icons | `lucide-react`, `react-icons/si` (ব্র্যান্ড/টেক-স্ট্যাক আইকন) |
| CMS | Sanity.io (`@sanity/client`, `@sanity/image-url`) — প্রজেক্ট (case studies) ও কন্টাক্ট মেসেজ স্টোর করার জন্য |
| Fonts | Google Fonts: Inter (body) + Manrope (display), `next/font/google` দিয়ে self-hosted |
| Lint | ESLint (`eslint-config-next`) |

`lowdb` প্যাকেজ এখনও `package.json`-এ dependency হিসেবে আছে, কিন্তু কোনো ফাইলে ব্যবহার হচ্ছে না — এটা আগের JSON-file-database ভার্সনের অবশিষ্টাংশ (নিচে "মাইগ্রেশন হিস্ট্রি" সেকশনে বিস্তারিত)।

---

## ২. পুরো ফোল্ডার স্ট্রাকচার (গুরুত্বপূর্ণ অংশ)

```
src/
  app/
    layout.tsx              → Root layout: fonts, Header, Footer, cursor, smooth-scroll প্রোভাইডার mount
    page.tsx                → Homepage
    globals.css             → ডিজাইন টোকেন (রঙ, ফন্ট, কার্ড/বাটন ক্লাস, কাস্টম অ্যানিমেশন)
    about/page.tsx           → About page
    contact/page.tsx         → Contact page (হালকা ফর্ম)
    services/page.tsx        → Services page (metadata only, বাকিটা client component-এ)
    showcase/page.tsx        → ডেমো: Product card গ্রিড (নেভিগেশনে লিংক করা নেই)
    start-a-project/page.tsx → Start a Project page (বিস্তারিত intake ফর্ম)
    work/page.tsx            → সব case study, ক্যাটাগরি ফিল্টার সহ
    work/[slug]/page.tsx     → একটা project-এর বিস্তারিত কেস-স্টাডি পেজ
    api/contact/route.ts     → POST — কন্টাক্ট/প্রজেক্ট ফর্ম সাবমিশন সেভ করে (Sanity-তে)
    api/projects/route.ts    → GET — সব প্রজেক্ট রিটার্ন করে (JSON)
  components/                → ৩০+ React component (নিচে প্রতিটা আলাদাভাবে ব্যাখ্যা করা আছে)
  lib/
    site.ts                 → সব static কনটেন্ট: company info, services, scope cards, FAQ
    sanity-projects.ts       → Sanity থেকে project ডেটা fetch করার GROQ কুয়েরি ফাংশন
    sanityClient.ts          → Read-only Sanity client (public, CDN cache সহ)
    sanityWriteClient.ts     → Write-only Sanity client (server-only, secret token লাগে)
    sanityImage.ts           → Sanity ইমেজ URL builder helper
    techIcons.tsx            → টেক-স্ট্যাক নাম → আইকন কম্পোনেন্ট lookup টেবিল
  sanity/schemaTypes/
    project.ts               → "project" ডকুমেন্ট টাইপের schema (case study ফিল্ড)
    message.ts               → "message" ডকুমেন্ট টাইপের schema (কন্টাক্ট ফর্ম ফিল্ড)
    index.ts                 → schema export index

studio-vortex-it/            → আলাদা, স্বতন্ত্র Sanity Studio প্রজেক্ট (নিজস্ব package.json)
public/                      → Next.js-এর ডিফল্ট SVG আইকন (file/globe/next/vercel/window) — বর্তমানে
                               সাইটের কোথাও ব্যবহার হয় না; সব রিয়েল প্রজেক্ট-ইমেজ Sanity CDN থেকে আসে
```

---

## ৩. পেজ-বাই-পেজ — কী আছে, কী কাজ করে

### `/` — Homepage (`src/app/page.tsx`)
Server component। এই ক্রমে সেকশন বসানো আছে:
1. **Hero** — হেডলাইন + দুইটা CTA বাটন + লাইভ আর্কিটেকচার ডায়াগ্রাম + ৪টা মেট্রিক স্ট্যাট
2. **ServicesShowcase** — "যা আমরা বানাই" — ৩টা কার্ড (Custom Software / Cloud & Architecture / AI & Automation)
3. **ScopingSection** — "আপনার প্ল্যাটফর্ম স্কোপ করুন" — ৪টা সিলেক্টেবল-স্টাইল কার্ড (Web/Mobile/AI/Architecture) + অ্যানিমেটেড ব্যাকগ্রাউন্ড
4. **ProcessSection** — ৪-ধাপের ডেলিভারি প্রসেস (Blueprint → Parallel Engineering → QA/Security → Deployment)
5. **Case Studies grid** — Sanity থেকে `getFeaturedProjects(3)` কল করে ৩টা ফিচার্ড প্রজেক্ট দেখায়; কিছু না থাকলে "Case studies are being added" মেসেজ দেখায়
6. **FaqSection** — অ্যাকর্ডিয়ন-স্টাইল ৩টা FAQ
7. **FinalCta** — শেষ CTA ব্যান্ড (ডিসকভারি কল বুক করার লিংক)

### `/services` (`src/app/services/page.tsx` → `ServicesClient`)
- হেডার: "Five ways we turn a rough idea into a shipped system."
- `services` array (lib/site.ts) থেকে ৫টা সার্ভিস ScrollTrigger-স্টাইল "stacking cards" হিসেবে রেন্ডার হয় (`ServiceScene`) — স্ক্রল করলে প্রতিটা কার্ড stack হয়ে জমা হয়, alternating dark/light থিম
- প্রতিটা কার্ডে "See problems we solve →" বাটন — ক্লিক করলে **ServiceModal** ওপেন হয়, যেখানে সেই সার্ভিসের রিয়েল client pain-point ও সমাধান (problem/solution pair) দেখানো হয়
- শেষে CtaBand: "Know which one you need? Let's scope it."

**৫টা সার্ভিস (site.ts থেকে, hardcoded কনটেন্ট):**
1. **Web Platforms & Portals** — Next.js, React, Node.js, Spring Boot, MySQL, Tailwind CSS
2. **Mobile Ecosystems** — React Native, Flutter, Firebase, Node.js APIs
3. **AI & Automation Pipelines** — OpenAI, Anthropic Claude, DeepSeek, Llama 3, LangChain, Pinecone, Python
4. **Core Enterprise Architecture** — Spring Boot, Microservices, MySQL, PostgreSQL, Docker, Kubernetes, AWS, GCP

প্রতিটা সার্ভিসের সাথে ২-৪টা করে বাস্তব client problem + সমাধান আছে (মোট ১২টা problem/solution — মডালে দেখা যায়)।

### `/work` (`src/app/work/page.tsx`)
- Client component, `/api/projects` থেকে প্রজেক্ট fetch করে
- ৫টা ক্যাটাগরি ফিল্টার বাটন: All / Web / Mobile / Software / AI
- ফিল্টার পরিবর্তনে fade animation (`AnimatePresence`)
- প্রজেক্ট গ্রিড — প্রতিটা `ProjectCard`
- লোডিং ও "কোনো প্রজেক্ট নেই" স্টেট হ্যান্ডল করা আছে

### `/work/[slug]` (`src/app/work/[slug]/page.tsx`)
একটা প্রজেক্টের পূর্ণ কেস-স্টাডি পেজ — `generateStaticParams` দিয়ে স্ট্যাটিক্যালি জেনারেট হয়। দেখায়:
- Category badge, status, industry
- Confidential হলে "Client details withheld under confidentiality" নোটিশ
- **The Problem** সেকশন
- **What We Built** সেকশন
- **Outcome** সেকশন (থাকলে, amber-highlighted)
- Tech Stack ট্যাগ লিস্ট
- App/Play Store লিংক (থাকলে)
- শেষে "Let's talk about your project →" CTA কার্ড
- প্রজেক্ট না পাওয়া গেলে `notFound()`

### `/about` (`src/app/about/page.tsx`)
- কোম্পানি পরিচিতি — "A small team that ships whole systems."
- **টিম** — ৩টা রোল কার্ড:
  1. Founder & Full-Stack / AI Engineer — Architecture, backend (Spring Boot), AI integration, delivery
  2. Frontend & Mobile Engineer — Web UI, Android/iOS apps
  3. Backend / QA Engineer — APIs, database design, testing & deployment
- "How we work" ডার্ক ব্যান্ড — honest scoping approach নিয়ে বক্তব্য

### `/contact` (`src/app/contact/page.tsx`)
হালকা ফর্ম — Name, Email, Message (৩টা ফিল্ড, সবই required)। সাবমিটে `POST /api/contact` কল হয় `source: "general"` দিয়ে। সফল হলে "Message sent." কনফার্মেশন কার্ড দেখায়; error হলে ইনলাইন এরর মেসেজ।

### `/start-a-project` (`src/app/start-a-project/page.tsx` → `StartAProjectForm`)
বিস্তারিত intake ফর্ম:
- Name, Email (required)
- Company (optional)
- **Service you need** — pill selector, ৫টা সার্ভিস + "Not sure yet"
- **Budget range** — pill selector: Under $2k / $2k–$5k / $5k–$15k / $15k+ / Not sure yet
- **Timeline** — pill selector: ASAP / 1–3 months / 3–6 months / Just exploring
- Project details (textarea, required)
- Budget ও Timeline সিলেক্ট না করলে client-side ভ্যালিডেশন এরর দেখায়
- সাবমিটে `POST /api/contact` কল হয় `source: "project"` দিয়ে (একই এন্ডপয়েন্ট contact ফর্মের সাথে শেয়ার করা)

### `/showcase` (`src/app/showcase/page.tsx`)
এটা একটা **ডেমো/স্ট্যান্ডঅ্যালোন পেজ** — Header/Footer nav-এ লিংক করা নেই। ৬টা কাল্পনিক SaaS প্রোডাক্ট (Pulse Analytics, FlowCRM, Vaultly, Nimbus Ops, Signal Desk, Ledger AI) কার্ড হিসেবে দেখায়, প্রতিটায় custom cursor + 3D tilt + hover reveal ইফেক্ট — মূলত UI/ইন্টারঅ্যাকশন কম্পোনেন্ট শোকেস করার জন্য।

---

## ৪. Component-by-component

| Component | কাজ |
|---|---|
| `Header.tsx` | Sticky navbar — লোগো, Services/Work/About/Contact লিংক (hover-এ text slide-up ইফেক্ট), "Start a Project" বাটন, মোবাইলে hamburger মেনু |
| `Footer.tsx` | ৪-কলাম footer — কোম্পানি ট্যাগলাইন, Company লিংক, Services লিংক (site.ts থেকে ডাইনামিক), Contact info (email/phone/location), কপিরাইট লাইন |
| `Hero.tsx` | হোমপেজ hero — staggered entrance animation (badge → headline → subhead → CTA → diagram → metrics), reduced-motion সাপোর্ট |
| `ArchitectureDiagram.tsx` | Hero-র পাশের অ্যানিমেটেড SVG ডায়াগ্রাম — কেন্দ্রে "Core System Infrastructure", চারপাশে ৪টা মডিউল নোড (Web Dashboard/Native Mobile/AI Pipeline/Database), traveling particle animation, hover করলে হাইলাইট, "Data Sync Active" স্ট্যাটাস bদge |
| `ServicesShowcase.tsx` | হোমপেজ ৩-কার্ড সেকশন (Custom Software / Cloud & Architecture / AI & Automation) |
| `ScopingSection.tsx` | হোমপেজ ৪-কার্ড scoping গ্রিড, প্রতিটা কার্ডে ইউনিক CSS-keyframe ব্যাকগ্রাউন্ড অ্যানিমেশন (beam/dots/spark/rocket), hover-এ দ্রুত হয় |
| `ProcessSection.tsx` | হোমপেজ ৪-ধাপ প্রসেস গ্রিড |
| `FaqSection.tsx` | অ্যাকর্ডিয়ন FAQ, height-animate opening/closing |
| `FinalCta.tsx` | হোমপেজ শেষের CTA ব্যান্ড (কমলা/অরেঞ্জ accent বক্স) |
| `CtaBand.tsx` | পুনঃব্যবহারযোগ্য CTA ব্যান্ড (heading/cta/href প্রপ নেয়) — `/services` পেজের শেষে ব্যবহৃত |
| `ServicesClient.tsx` | `/services` পেজের ক্লায়েন্ট শেল — সব সার্ভিস loop করে `ServiceScene` রেন্ডার করে, modal state ম্যানেজ করে |
| `ServiceScene.tsx` | একটা সার্ভিসের বড় "stacking scroll card" — scroll-linked scale/opacity animation, alternating dark/light থিম, টেক-স্ট্যাক চিপ, "See problems we solve" বাটন |
| `ServiceModal.tsx` | Problem/solution কেস দেখানোর মডাল — Esc কী ও bg click-এ বন্ধ হয়, body scroll lock করে |
| `ProjectCard.tsx` | Work গ্রিড ও হোমপেজে ব্যবহৃত প্রজেক্ট কার্ড — স্ক্রিনশট (Sanity image), ক্যাটাগরি ব্যাজ, স্ট্যাটাস, problem/summary, outcome, স্ট্যাক ট্যাগ, store link, confidential নোটিশ |
| `ProductCard.tsx` | `/showcase`-এর ডেমো প্রোডাক্ট কার্ড — accent color glow, tilt, hover reveal arrow |
| `TiltCard.tsx` | Mouse position অনুযায়ী 3D tilt ইফেক্ট দেয় এমন wrapper (spring physics দিয়ে), `ArchitectureDiagram` ও `ProductCard`-এ ব্যবহৃত |
| `Reveal.tsx` | Scroll-into-view fade+slide-up wrapper — প্রায় প্রতিটা সেকশনে ব্যবহৃত, reduced-motion সাপোর্ট |
| `CursorContext.tsx` | React context — গ্লোবাল কাস্টম কার্সারের variant/label state ধরে রাখে |
| `CursorTarget.tsx` | কোনো এলিমেন্টকে hover করলে কাস্টম কার্সার variant পাল্টানোর wrapper |
| `CustomCursor.tsx` | পুরো সাইটের কাস্টম মাউস কার্সার — ৪ variant: default (ছোট dot, mix-blend), link (বড় dot), play (ভিডিও-স্টাইল play আইকন), view ("View Project" লেবেল সহ) — শুধু fine-pointer ও non-reduced-motion ডিভাইসে চালু হয় |
| `SmoothScroll.tsx` | Lenis দিয়ে গ্লোবাল স্মুথ-স্ক্রল চালু করে, Framer Motion-এর frame loop-এর সাথে sync করা, reduced-motion হলে স্কিপ করে |
| `FormFields.tsx` | ফর্ম UI প্রিমিটিভ: `TextInput`, `Textarea` (floating label + animated underline), `PillGroup` (single/multi-select পিল বাটন), `FieldLabel` |
| `StartAProjectForm.tsx` | `/start-a-project`-এর পুরো ফর্ম লজিক (উপরে বর্ণনা করা) |
| `Testimonials.tsx` | **এখনো কোনো পেজে mount করা হয়নি** — রিয়েল টেস্টিমোনিয়াল কনটেন্ট এখনো নেই বলে খালি array পাস করলে কিছুই রেন্ডার করে না। ব্যবহার করতে চাইলে রিয়েল কোট/লেখক/রোল/কোম্পানি ডেটা পাস করে `page.tsx`-এ ইমপোর্ট করলেই হবে |

---

## ৫. API রুট (Backend)

### `POST /api/contact` (`src/app/api/contact/route.ts`)
- Body: `{ name, email, message, source, service?, company?, budget?, timeline? }`
- `source` দিয়ে বোঝা যায় এটা সাধারণ Contact ফর্ম (`"general"`) নাকি Start-a-Project ফর্ম (`"project"`) থেকে এসেছে — একই এন্ডপয়েন্ট দুটোকেই সার্ভ করে
- ভ্যালিডেশন: name/email/message required, email regex দিয়ে ফরম্যাট চেক
- `SANITY_API_WRITE_TOKEN` env var সেট না থাকলে 503 রিটার্ন করে ("Contact form isn't fully configured yet")
- সফল হলে Sanity-তে `"message"` টাইপের নতুন ডকুমেন্ট create হয় (201 রিটার্ন)
- ব্যর্থ হলে 500 এরর

### `GET /api/projects` (`src/app/api/projects/route.ts`)
- `getProjects()` কল করে সব Sanity প্রজেক্ট রিটার্ন করে `{ projects: [...] }` আকারে
- `/work` পেজ এই এন্ডপয়েন্ট client-side fetch করে

---

## ৬. Sanity CMS ইন্টিগ্রেশন

দুইটা document type আছে (`src/sanity/schemaTypes/`):

### `project` schema (`project.ts`)
| ফিল্ড | টাইপ | নোট |
|---|---|---|
| title | string | required, "App Name" |
| slug | slug | title থেকে অটো-জেনারেট, required |
| category | string | web / mobile / software / ai — required |
| summary | text | কার্ডে দেখানো এক-লাইন সারাংশ |
| industry | string | যেমন Banking, Education, E-commerce |
| problem | text | কেস স্টাডির "The Problem" সেকশন |
| description | text | required — "What Was Built" |
| outcome | text | রিয়েল না হলে নাম্বার বানিয়ে দেওয়া নিষেধ (schema-তে কমেন্ট আছে) |
| screenshot | image | hotspot সাপোর্ট সহ |
| storeLink | url | App/Play Store লিংক |
| stack | array of string | টেক স্ট্যাক ট্যাগ |
| status | string | default "In progress" |
| confidential | boolean | default false |
| featured | boolean | হোমপেজে দেখানো হবে কিনা |

### `message` schema (`message.ts`)
name, email (required), source (general/project), service, company, budget, timeline, message (required, textarea)। এটাই কন্টাক্ট ফর্ম সাবমিশনগুলো ধরে রাখে — Sanity Studio-তে গিয়ে দেখা যায়।

### Sanity clients (`src/lib/`)
- **`sanityClient.ts`** — পাবলিক read-only client, CDN cache-সহ (`useCdn: true`), সব সার্ভার/ক্লায়েন্ট কম্পোনেন্টে নিরাপদে import করা যায়
- **`sanityWriteClient.ts`** — `server-only` প্যাকেজ দিয়ে গার্ড করা, secret write token লাগে, শুধু `/api/contact` route-এ ব্যবহার হয়
- **`sanityImage.ts`** — `urlFor()` হেল্পার, Sanity image asset থেকে রিসাইজড URL বানায় (`ProjectCard.tsx`-এ ব্যবহৃত)
- **`sanity-projects.ts`** — GROQ কুয়েরি ফাংশন: `getProjects()`, `getFeaturedProjects(limit)`, `getProjectBySlug(slug)`, `getProjectSlugs()`

### `studio-vortex-it/` — আলাদা Sanity Studio প্রজেক্ট
এটা মূল Next.js অ্যাপের বাইরে **স্বতন্ত্র একটা প্রজেক্ট** (নিজস্ব `package.json`, `sanity.config.ts`)। এখানেই কন্টেন্ট এডিটর (project ও message ডকুমেন্ট) ম্যানেজ করার Studio UI চালানো হয়।
- Config: `projectId: 'n3cxmunl'`, `dataset: 'production'`
- Plugins: `structureTool`, `visionTool` (GROQ playground)
- Scripts: `npm run dev` (লোকাল Studio), `npm run build`, `npm run deploy` (hosted Studio-তে ডিপ্লয়), `npm run deploy-graphql`
- `dist/` ফোল্ডারে আগে একবার build/deploy করা static output আছে

⚠️ লক্ষণীয়: root `src/sanity/schemaTypes/*` আর `studio-vortex-it/schemaTypes/*` — দুই জায়গায় প্রায় একই schema ফাইল ডুপ্লিকেট করা আছে (root ফোল্ডারেরটা রেফারেন্স/ডকুমেন্টেশন হিসেবে রাখা, আসল Studio চলে `studio-vortex-it` থেকে)। schema পরিবর্তন করলে দুই জায়গাতেই আপডেট করা দরকার।

---

## ৭. Static কনটেন্ট সোর্স — `src/lib/site.ts`

পুরো সাইটের প্রায় সব copy/কনটেন্ট এই একটা ফাইলে কেন্দ্রীভূত:

- **`site`** — কোম্পানির বেসিক ইনফো: name (Circuitry Labs), tagline, email (`hello@circuitrylabs.com`), phone (placeholder `+880 1XXX-XXXXXX` — **এখনো বসানো হয়নি, বসাতে হবে**), location (Dhaka, Bangladesh)
- **`services`** — ৫টা সার্ভিস, প্রতিটায় title/description/stack/৩টা করে problem-solution case (উপরে বিস্তারিত)
- **`scopeCards`** — হোমপেজের ৪-কার্ড scoping গ্রিডের কনটেন্ট (Web/Mobile/AI/Architecture ট্যাগ, শিরোনাম, বিবরণ)
- **`faqs`** — ৩টা প্রশ্ন-উত্তর (multi-surface শুরু করা যায় কিনা, কমিউনিকেশন কেমন হবে, টাইমলাইন কত)

---

## ৮. ডিজাইন সিস্টেম (`globals.css`)

- **রঙ টোকেন**: paper (সাদা bg), ink (টেক্সট), blue (`#2563EB`, primary accent), dark-band (নেভি ডার্ক সেকশন bg), amber (হাইলাইট), সব CSS variable + Tailwind v4-এর `@theme inline` এর মাধ্যমে এক্সপোজ করা
- **ফন্ট**: `--font-display` (Manrope, হেডিং), `--font-body`/`--font-mono` (Inter, বডি ও লেবেল টেক্সট)
- **রিইউজেবল ক্লাস**: `.card`, `.card-hover`, `.card-dark`, `.btn-primary`, `.btn-outline-dark`
- **`--header-h`**: single source of truth — Header ও Hero দুটোই এই ভ্যারিয়েবল পড়ে যাতে হাইট mismatch না হয়
- **কাস্টম keyframe অ্যানিমেশন**: scopeBeam, scopeDotUp/Down, scopeSpark, scopeRocket — `ScopingSection`-এর ৪টা কার্ডের ব্যাকগ্রাউন্ড লুপ, hover-এ speed-up
- **Accessibility**: `prefers-reduced-motion: reduce` গ্লোবালি সব animation/transition প্রায় বন্ধ করে দেয়; `:focus-visible` outline যোগ করা

---

## ৯. UX / ইন্টারঅ্যাকশন ফিচার (ক্রস-কাটিং)

- **কাস্টম মাউস কার্সার** — পুরো সাইটে (fine-pointer ডিভাইসে) ডিফল্ট কার্সার replace করে; hover context অনুযায়ী shape/label পাল্টায় (link/play/view)
- **Lenis স্মুথ স্ক্রল** — পুরো সাইটে inertia-স্টাইল স্ক্রল, Framer Motion-এর সাথে sync
- **Scroll-reveal অ্যানিমেশন** (`Reveal`) — প্রায় প্রতিটা সেকশনের কনটেন্ট viewport-এ ঢোকার সময় fade+slide আপ হয়
- **3D Tilt কার্ড** — mouse position অনুযায়ী কার্ড ঘোরে (Architecture diagram নোড ও Product কার্ডে)
- **Scroll-linked stacking cards** — `/services` পেজে scroll করলে প্রতিটা সার্ভিস কার্ড subtle scale/opacity animation সহ স্ট্যাক হয়
- **Modal** — সার্ভিস-ভিত্তিক problem/solution কেস দেখানোর জন্য (Esc + backdrop click দিয়ে বন্ধ হয়, body scroll lock)
- সব জায়গায় **`useReducedMotion`** চেক করে motion-sensitive ইউজারদের জন্য অ্যানিমেশন বন্ধ/সরল করে দেওয়া হয়

---

## ১০. Environment ভেরিয়েবল

`.env.local.example` থেকে:
```
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-03-01

# Contact ফর্মের জন্য write-capable token (Sanity "message" ডকুমেন্ট বানাতে)
# Server-only, কখনো NEXT_PUBLIC_ প্রিফিক্স দেওয়া যাবে না।
SANITY_API_WRITE_TOKEN=your-write-token-here
```
কোড ফলব্যাক ডিফল্ট হিসেবে দুইটা ভিন্ন Sanity project ID hardcode করা আছে (`sanityClient.ts` → `jnyc8vam`, `sanityWriteClient.ts` → `n3cxmunl`) — env var সেট না থাকলে এগুলো ব্যবহার হয়। **এই দুটো মিসম্যাচ প্রোডাকশনে সমস্যা করতে পারে — env var দিয়ে দুটোকেই একই actual project ID-তে সেট করে দেওয়া উচিত।**

---

## ১১. লোকালি রান করা

**মূল Next.js অ্যাপ:**
```bash
npm install
cp .env.local.example .env.local   # Sanity project ID ও write token বসান
npm run dev
```
`http://localhost:3000`-এ ভিজিট করুন।

**Sanity Studio (কন্টেন্ট এডিট করতে):**
```bash
cd studio-vortex-it
npm install
npm run dev
```

---

## ১২. Deploy করার আগে চেকলিস্ট

1. `src/lib/site.ts`-এ **phone নাম্বার প্লেসহোল্ডার** (`+880 1XXX-XXXXXX`) রিয়েল নাম্বার দিয়ে বদলান
2. `sanityClient.ts` ও `sanityWriteClient.ts`-এর fallback project ID দুটো এক করুন (বা env var সবসময় সেট রাখুন)
3. `SANITY_API_WRITE_TOKEN` হোস্টিং provider-এর env var-এ সেট করুন — না হলে কন্টাক্ট ফর্ম কাজ করবে না (503 রিটার্ন করবে)
4. Sanity Studio-তে গিয়ে অন্তত কিছু `project` ডকুমেন্ট পাবলিশ করুন — না হলে `/work` ও হোমপেজের case-study সেকশন খালি দেখাবে
5. `/showcase` পেজ (ডেমো) পাবলিক রাখতে চান কিনা ঠিক করুন — এখন নেভিগেশনে লিংক না থাকলেও ডিরেক্ট URL দিয়ে অ্যাক্সেসযোগ্য
6. `Testimonials.tsx` কম্পোনেন্ট রিয়েল ডেটা দিয়ে কোথাও mount করতে চান কিনা — এখন unused

---

## ১৩. মাইগ্রেশন হিস্ট্রি (কেন কিছু জিনিস এখনো লেগে আছে)

Git history অনুযায়ী প্রজেক্টটা প্রথমে **local JSON-file database + password-protected `/admin` ড্যাশবোর্ড** দিয়ে বানানো হয়েছিল (commit: "first commit"), পরে **Sanity CMS-এ মাইগ্রেট** করা হয়েছে (commit: "Migrate from local JSON DB + admin dashboard to Sanity CMS")। এই মাইগ্রেশনের ফলে:
- পুরনো `/admin`, `/api/admin/*`, `/api/messages`, `data/db.json` — এসব আর কোডবেসে **নেই** (মুছে ফেলা হয়েছে)
- `ServiceGrid.tsx` কম্পোনেন্ট delete হয়েছে (`ServiceScene`/`ServicesShowcase` দিয়ে replace)
- `lowdb` dependency এখনো `package.json`-এ থেকে গেছে কিন্তু কোথাও ইমপোর্ট হয় না — চাইলে সরিয়ে ফেলা যায়
- আগের README-তে (এই ফাইল লেখার আগ পর্যন্ত) এখনো পুরনো admin-dashboard আর্কিটেকচার বর্ণনা করা ছিল — এই ভার্সনটা সম্পূর্ণ replace করে বর্তমান Sanity-ভিত্তিক আর্কিটেকচার বর্ণনা করছে

---

## ১৪. এক নজরে — কী কী "কাজ করছে" vs "unused/অসম্পূর্ণ"

**পুরোপুরি কার্যকর:**
- Home, Services, Work, Work detail, About, Contact, Start-a-Project — সব পেজ লাইভ ও লিংকড
- Contact ও Start-a-Project দুই ফর্মই একই API দিয়ে Sanity-তে মেসেজ সেভ করে
- প্রজেক্ট CRUD Sanity Studio থেকে ম্যানুয়ালি করতে হয় (সাইটে কোনো ইন-অ্যাপ CRUD UI নেই — সেটা Studio-তেই সীমাবদ্ধ)
- কাস্টম কার্সার, স্মুথ স্ক্রল, scroll-reveal, tilt card — সব সাইটজুড়ে সক্রিয়

**Unused / আংশিক:**
- `Testimonials.tsx` — কোনো পেজে mount করা নেই (রিয়েল testimonial কনটেন্ট নেই বলে)
- `/showcase` পেজ — নেভিগেশনে লিংক নেই, ডেমো/পোর্টফোলিও-অফ-দ্য-বিল্ডার হিসেবে দাঁড়িয়ে আছে
- `public/*.svg` (file/globe/next/vercel/window) — Next.js-এর ডিফল্ট স্ক্যাফোল্ডিং, সাইটের কোথাও রেন্ডার হয় না
- `lowdb` — dependency আছে, ব্যবহার নেই
- Phone নাম্বার — placeholder, বসানো হয়নি
