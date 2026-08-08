# SyntaxHubIT — সব কনটেন্ট ও ফিচার (এক নজরে লিস্ট)

এই ফাইলে দুইটা অংশ: **(A) সাইটের সব আসল কনটেন্ট/কপি** (কোথায় কী লেখা আছে) এবং **(B) সব ফিচার/ফাংশনালিটি** (সাইট কী কী করতে পারে)। টেকনিক্যাল আর্কিটেকচার ডিটেইলের জন্য `README.md` দেখুন।

---

# A. কনটেন্ট (সব আসল লেখা/কপি, পেজ-বাই-পেজ)

## কোম্পানি বেসিক ইনফো
- নাম: **SyntaxHubIT**
- ট্যাগলাইন: "Web, mobile & AI systems — designed, built, and shipped."
- Email: hello@syntaxhubit.com
- Phone: +880 1XXX-XXXXXX *(এখনো প্লেসহোল্ডার, রিয়েল নাম্বার বসানো হয়নি)*
- লোকেশন: Dhaka, Bangladesh
- সাইট টাইটেল (browser tab): "SyntaxHubIT — Web, Mobile & AI Systems"
- Meta description: "We design and build web platforms, Android & iOS apps, and AI-enabled software systems — end to end, from architecture to deployment."

## Header (নেভিগেশন)
- মেনু: Services, Work, About, Contact
- CTA বাটন: "Start a Project"

## Homepage (`/`)

*(দ্বিতীয় এন্টারপ্রাইজ-B2B পজিশনিং পাস — বায়ার-প্রশ্নের ক্রম অনুযায়ী ৯টা সেকশন, প্রতিটা ঠিক একটা প্রশ্নের উত্তর দেয়: কী বানাও → আমার দরকার মতো বানাতে পারো কিনা → একই রকম সিস্টেম আগে বানিয়েছো কিনা → কেন বিশ্বাস করব → কীভাবে ইঞ্জিনিয়ার করো → ডেলিভারি কীভাবে চলে → পরের ধাপ কী। আগের পাসের "Business Problems We Solve" ফিরিয়ে "What We Build" ক্যাপাবিলিটি-কার্ডে আনা হয়েছে; প্রুফ এখন Featured Systems সেকশন বহন করে। Engineering Team ও Partner সেকশন হোমপেজ থেকে সরানো হয়েছে।)*

**Hero সেকশন** *(তৃতীয় পাস — শুধু Hero রিফ্যাক্টর করা হয়েছে: নতুন ব্যাজ/হেডলাইন/কপি, CTA রিনেম, ট্রাস্ট বার চেকমার্ক থেকে কম্প্যাক্ট পিলে বদলানো, নিচের ৪-কলাম স্ট্যাট রো সম্পূর্ণ সরানো হয়েছে, আর্কিটেকচার ভিজ্যুয়াল জেনেরিক লেয়ার্ড ডায়াগ্রামে বদলানো — কোনো নির্দিষ্ট ডেটাবেস/ফ্রেমওয়ার্ক নাম নেই):*
- ব্যাজ: "Enterprise Software Engineering & AI Solutions"
- হেডলাইন: "Enterprise Software & AI Solutions Built Around Your Business."
- সাব-টেক্সট (width-limited): "We design and build custom software, secure web platforms, mobile applications, and AI-powered solutions tailored to your business goals—not off-the-shelf products."
- CTA বাটন ১: "Start Your Project" (লিংক `/start-a-project`)
- CTA বাটন ২: "Explore Our Work" (লিংক `/work`)
- ট্রাস্ট স্ট্রিপ (কম্প্যাক্ট পিল, আইকন ছাড়া, CTA-এর নিচে একই ব্লকে): Source Code Ownership · Direct Engineer Access · Fixed Scope & Milestones · Post-Launch Support
- ডান পাশে `ArchitectureVisual`, উপরে "System Architecture" লেবেল + একটা HUD status রো (**Core Systems Live** সবুজ ডট, **Low-Latency Routing** পালসিং নীল ডট, **Encrypted Data Flow** সায়ান ডট — ইচ্ছাকৃতভাবে non-numeric, কোনো বানানো uptime/latency % নেই, সাইটের no-fabricated-metrics রুল মেনে) — জেনেরিক লেয়ার্ড ডায়াগ্রাম: **Web Apps** + **Mobile Apps** → **API Gateway** (cyan glow) → **Business Services** + **AI Services** (electric-blue glow) → **Data Layer** (indigo glow) → **Cloud Infrastructure**।
- *(চতুর্থ পাস — সম্পূর্ণ 3D আইসোমেট্রিক গ্লাসমরফিক রিডিজাইন, Vercel/Stripe/Linear-স্টাইল ইনস্পায়ার্ড):* কার্ড dark glassmorphism (bg-zinc-950/70, backdrop-blur-xl), প্রতিটা নোডে ব্লার করা কালারড নিয়ন গ্লো, hover করলে বর্ডার + গ্লো উজ্জ্বল হয়, মাউস-মুভমেন্টে সাবটল ইন্টারেক্টিভ 3D টিল্ট (perspective 1200px, base rotateX 20°/rotateZ -10°/rotateY 5°)। কানেক্টর লাইন এখন অ্যানিমেটেড SVG "লেজার বিম" — cyan→blue→indigo গ্র্যাডিয়েন্ট স্ট্রোক, ছোট গ্লোয়িং পালস প্রতিটা পাথ বরাবর কন্টিনিউয়াসলি ভ্রমণ করে। `prefers-reduced-motion`-এ সব অ্যানিমেশন বন্ধ হয়ে যায় (এলিমেন্ট presence পরিবর্তন না করে, শুধু motion values বদলে — hydration mismatch এড়াতে)।
- **সরানো হয়েছে:** নিচের ৪-কলাম স্ট্যাট রো (Direct Engineer Collaboration, Enterprise Engineering Practices, Documentation Included, Long-Term Maintenance Available) — এই ধরনের ট্রাস্ট কনটেন্ট এখন Hero-র বাইরে (Why Businesses Choose Us সেকশনে) থাকা উচিত, Hero-তে না।

**"What We Build" সেকশন** *(আগের "Business Problems We Solve" থেকে ফিরিয়ে আনা — সিম্পল ক্যাপাবিলিটি কার্ড, প্রুফের কাজ এখন Featured Systems করে):*
- আইব্রো: "What We Build"
- হেডিং: "Software built around your business, not the other way around."
- ৪টা কার্ড — টাইটেল, এক-লাইন বিবরণ, "Learn more →" লিংক (সবগুলো `/services`-এ যায়):
  1. **Enterprise Software** — "Internal systems and business platforms built around how your team actually works."
  2. **Web Applications** — "Fast, reliable web platforms and customer portals that scale with your traffic."
  3. **Mobile Applications** — "iOS and Android apps built on one codebase, synced with your backend in real time."
  4. **AI Solutions** — "Assistants and workflow automation that take repetitive manual work off your team's plate."

**"Featured Systems" সেকশন** *(পুরনো "Featured Work" থেকে রিনেমড, ফলব্যাক কার্ড রিডিজাইন):*
- আইব্রো: "Featured Systems" / লিংক: "View all work →"
- Sanity-তে ফিচার্ড প্রজেক্ট থাকলে: হেডিং "Systems we've actually shipped.", সর্বোচ্চ ৩টা ফিচার্ড প্রজেক্ট (কনটেন্ট Sanity-নির্ভর, hardcode না)
- **খালি থাকলে (রিডিজাইনড ফলব্যাক)** — হেডিং "The kind of systems we build." + সাব-টেক্সট "Representative engineering scenarios — specific client work is under NDA." + ৩টা পোর্টফোলিও-স্টাইল কার্ড (Project Title, Industry ট্যাগ, Overview, কমপ্যাক্ট "Architecture Preview" আইকন রো [Client → Service → Data], টেক-স্ট্যাক ট্যাগ, "View Case Study →" লিংক `/work`-এ) — `site.ts`-এর রিয়েল কনটেন্ট থেকে, কোনো বানানো ক্লায়েন্ট-ওয়ার্ক না:
  1. **B2B Client Portal** (B2B SaaS) — কনকারেন্ট লগইন লোডে পারফরম্যান্স না কমার মতো ব্যাকএন্ড আর্কিটেকচার। স্ট্যাক: Next.js · React · Node.js
  2. **AI Support Assistant** (Healthcare & Support Teams) — ইন্টারনাল ডকুমেন্টেশনে ট্রেইনড AI অ্যাসিস্ট্যান্ট, রিপিটেটিভ প্রশ্ন অটোমেটিক রেজলভ করে। স্ট্যাক: OpenAI · Anthropic Claude · DeepSeek
  3. **High-Availability Commerce Backend** (E-commerce & High-Traffic Platforms) — পিক-ট্রাফিক স্পাইকেও আপ থাকার মতো লোড-টেস্টেড ব্যাকএন্ড। স্ট্যাক: Spring Boot · Microservices · MySQL

**"Why Businesses Choose Us" সেকশন** *(রিনেমড, স্ট্যান্ডার্ডস সাব-গ্রুপ সরানো হয়েছে — সেই কনটেন্ট এখন নতুন Engineering Approach সেকশনে):*
- আইব্রো: "Why Businesses Choose Us"
- হেডিং: "Built to earn trust, not just close deals."
- ৬টা চেকমার্ক আইটেম (রিওয়ার্ডেড): Business-first engineering · Transparent collaboration · Long-term maintainability · Production-ready delivery · Full source code ownership · Direct communication
- "Every Engagement Includes" চিপ রো: Complete Source Code · Technical Documentation · 30–90 Day Warranty · Maintenance Options

**"Engineering Approach" সেকশন** *(টেকনিক্যাল লাইফসাইকেল, ক্লায়েন্ট-ফেসিং Delivery Process থেকে আলাদা):*
- আইব্রো: "Engineering Approach"
- হেডিং: "How we engineer, not just how we deliver."
- **Desktop (md+):** ৬-স্টেজ পিল রো (আইকন + লেবেল, শেভরন দিয়ে কানেক্টেড, কোনো বিবরণ টেক্সট নেই): Design → Architecture → Development → Testing → Deployment → Continuous Improvement
- **Mobile (md-এর নিচে, রিডিজাইনড):** ডেস্কটপ লেআউট কমপ্রেস করার বদলে সম্পূর্ণ আলাদা — একটা ভার্টিকাল টাইমলাইন, প্রতিটা স্টেপ ফুল-উইথ কার্ড (আইকন ব্যাজ + টাইটেল + এক-লাইন বিবরণ), আইকন কলামের মধ্য দিয়ে একটা একক কন্টিনিউয়াস লাইনে কানেক্টেড — কোনো জিগ-জ্যাগ/পিল/uneven wrapping নেই। সব কার্ডে সমান প্যাডিং/বর্ডার-রেডিয়াস, বিবরণের দৈর্ঘ্য প্রায় সমান রাখা হয়েছে যাতে কার্ড হাইট প্রাকৃতিকভাবে সামঞ্জস্যপূর্ণ থাকে।

**"Technology Ecosystem" সেকশন** *(পুরনো "Technologies" থেকে রিনেমড, কনডেন্সড স্ট্রিপের বদলে ক্যাটাগরাইজড গ্রিড):*
- আইব্রো: "Technology Ecosystem"
- ৫টা ক্যাটাগরি কলাম (প্রতিটা টেকের অরিজিনাল ব্র্যান্ড লোগো + অরিজিনাল ব্র্যান্ড কালারে, আগের চেয়ে বড় ফন্ট/আইকন সাইজে): **Backend** (Spring Boot, Node.js) · **Frontend** (React, Next.js) · **Mobile** (Flutter, React Native) · **AI** (Python, OpenAI, Claude, Gemini) · **Infrastructure** (Docker, AWS, PostgreSQL)
- *(OpenAI ও AWS আগে জেনেরিক আইকন দেখাচ্ছিল যেহেতু `react-icons/si`-তে তাদের অরিজিনাল লোগো নেই — এখন `react-icons/bs` ও `react-icons/fa` থেকে রিয়েল ব্র্যান্ড মার্ক ব্যবহার করা হচ্ছে।)*
- *(ব্র্যান্ড কালার হেক্স ভ্যালুগুলো `simple-icons` প্যাকেজ থেকে ভেরিফাই করা হয়েছে — মেমোরি থেকে গেস না। Node.js-এর অফিসিয়াল সবুজ আসলে `#5FA04E`, পুরনো `#339933` না। OpenAI ও AWS `simple-icons`-এ নেই বলে ওদের well-established ব্র্যান্ড কালার ব্যবহার করা হয়েছে: OpenAI `#000000`, AWS `#FF9900`।)*

**"Delivery Process" সেকশন** (`id="process"`, পুরনো "Our Process" থেকে রিনেমড, স্টেপ-নাম বদলানো):
- আইব্রো: "Delivery Process"
- হেডিং: "How a client engagement actually runs."
- সাব-টেক্সট: "A structured approach that takes your web, mobile, and AI vision from discovery to production, then keeps it running."
1. **Discovery** — "We learn your business and lock scope and milestones before any code is written."
2. **Planning** — "Technical design and wireframes, reviewed with you before development starts."
3. **Build** — "Web, mobile, and AI workflows built under one codebase, with testing and security checks in every sprint."
4. **Launch & Support** — "We ship to production with full documentation, a 30–90 day warranty, and optional ongoing maintenance."

**FAQ সেকশন** *(কমিউনিকেশন প্রশ্নের বদলে "Existing Systems" প্রশ্ন যোগ):*
- আইব্রো: "FAQ" / হেডিং: "Frequently Asked Questions"
1. **Q:** "What's the estimated timeline for a full system?"
   **A:** "MVPs take 4–6 weeks; full platforms take 8–12 weeks. Milestones are fixed before we write any code."
2. **Q:** "Who owns the source code once the project is done?"
   **A:** "You do — 100%, from day one. No license fees, no retained rights, no vendor lock-in."
3. **Q:** "Can we sign an NDA before sharing project details?"
   **A:** "Yes — just mention it when you reach out and we'll sign before any detailed scoping call."
4. **Q:** "How do payments and milestones work?"
   **A:** "Fixed milestones agreed upfront, with payment tied to each one. No hourly billing, no surprise invoices."
5. **Q:** "Do you provide maintenance?"
   **A:** "Yes. Every project includes a post-launch support window, plus optional ongoing maintenance plans after that."
6. **Q:** "Can you work with our existing systems, or do we need to start from scratch?" *(নতুন)*
   **A:** "Yes — we regularly integrate with and modernize existing systems. We start by auditing what you already have before recommending a full rebuild or incremental modernization."

**Final CTA ব্যান্ড:** *(অপরিবর্তিত)*
- আইব্রো: "Need a Product Engineering Partner?"
- হেডিং: "Let's Discuss Your Project"
- সাব-টেক্সট: "Book a 30-minute call. We'll review your scope and outline a clear plan to build it."
- বাটন: "Book a Discovery Session" (লিংক `/start-a-project`) + "Email Us Directly" লিংক (mailto: hello@syntaxhubit.com)

**হোমপেজ থেকে সরানো হয়েছে:**
- **"Engineering Capabilities" (আগের "Engineering Team")** — এখন `/about` পেজে (কনটেন্ট অপরিবর্তিত, ৬টা ক্যাপাবিলিটি এরিয়া)
- **"Partner With SyntaxHubIT"** — শুধু `/services`-এ থাকছে, হোমপেজ থেকে সরানো (আগে থেকেই সেখানে ছিল, তাই কনটেন্ট হারায়নি)

## `/services` পেজ

*(সম্পূর্ণ রিবিল্ড — এন্টারপ্রাইজ B2B বায়ারদের জন্য: ডিসকভারি গ্রিড + ৪টা সেলফ-কন্টেইনড "সলিউশন" সেকশন, প্রতিটাতে একটা ইনলাইন অ্যাকর্ডিয়ন — পুরনো লম্বা scroll-stacked কার্ড আর পপআপ মডাল বাদ। `site.ts`-এর `services` ডেটাও রিস্ট্রাকচার করা হয়েছে: ৪টা সলিউশন এখন Enterprise Software / Web Applications / Mobile Applications / AI Solutions — আগে ছিল Custom Web Applications / Mobile App Development / AI Solutions & Business Automation / Backend Engineering & Cloud Infrastructure। বিস্তারিত: `SERVICES-CONTENT.md`।)*

- মেটা টাইটেল: "Custom Software & AI Solutions — SyntaxHubIT"

**১. Hero:**
- আইব্রো: "Services" / হেডিং (H1): "Custom Software & AI Solutions Built Around Your Business."
- সাব-টেক্সট: "We design and build secure web platforms, enterprise software, mobile applications, and AI-powered solutions tailored to your business — not off-the-shelf products."
- CTA ১: "Start Your Project" (`/start-a-project`) · CTA ২: "Book Discovery Call" (`/contact`)
- ট্রাস্ট স্ট্রিপ (কম্প্যাক্ট পিল): Source Code Ownership · Direct Engineer Access · Fixed Scope Projects · Post-Launch Support

**২. "Choose Your Solution" (ডিসকভারি গ্রিড):**
- মোবাইলে ১ কলাম, ট্যাবলেট/ডেস্কটপে ২ কলাম, সমান-উচ্চতার কার্ড
- প্রতিটা কার্ডে শুধু: আইকন, টাইটেল, এক-লাইন বিবরণ, "Best For" ট্যাগ, "View Details →" (মডাল/নেভিগেশন না — পেজের ভিতরেই সেই সলিউশনের সেকশনে স্মুথ-স্ক্রল করে, `#enterprise`/`#web`/`#mobile`/`#ai`)
1. **Enterprise Software** — Best For: Growing Businesses · B2B SaaS · High-Traffic Platforms
2. **Web Applications** — Best For: Startups · E-commerce · SMEs
3. **Mobile Applications** — Best For: Startups · Field-Service Businesses · Consumer Apps
4. **AI Solutions** — Best For: Support Teams · Operations Teams · Businesses New to AI

**৩. ডিটেইলড সলিউশন সেকশন (৪টা, একই স্ট্রাকচার রিপিট):**
প্রতিটাতে: আইকন+টাইটেল+ইন্ট্রো → **What We Build** (bullet list) → **Common Use Cases** (ইন্ডাস্ট্রি ট্যাগ) → **Technologies** (কম্প্যাক্ট চিপ) → **"View Typical Business Scenarios"** অ্যাকর্ডিয়ন (কোলাপ্সড ডিফল্ট, ইনলাইন এক্সপ্যান্ড — কখনো মডাল/নেভিগেট-এওয়ে না; ভিতরে ২টা সিনারিও: Problem → Solution → Business Outcome → Typical Delivery Range) → **"Included In Every Project"** (৬-আইটেম আইকন গ্রিড, প্রতি সেকশনে একই): Source Code Ownership · Technical Documentation · Deployment Assistance · Knowledge Transfer · Warranty · Post-launch Support। সেকশনগুলো white/neutral-50 ব্যান্ড অল্টারনেট করে।

- **Enterprise Software:** What We Build = ERP, CRM, Internal Dashboards, Admin Panels। স্ট্যাক: Spring Boot, Microservices, PostgreSQL, Docker, Kubernetes, AWS। সিনারিও: (১) পিক ট্রাফিকে সিস্টেম ডাউন → লোড-টেস্টেড ব্যাকএন্ড, 6–10 সপ্তাহ। (২) সিকিউরিটি অডিটে ফেল → সিকিউরিটি বেস্ট প্র্যাকটিস + ডকুমেন্টেশন, 4–8 সপ্তাহ।
- **Web Applications:** What We Build = Customer Portals, Marketplaces, Booking Systems, Marketing Sites। স্ট্যাক: Next.js, React, Node.js, Spring Boot, MySQL, Tailwind CSS। সিনারিও: (১) স্লো ওয়েবসাইট → Next.js এজ রেন্ডারিং, 3–5 সপ্তাহ। (২) B2B পোর্টাল কনকারেন্ট লোডে চোকিং → স্কেলেবল ব্যাকএন্ড, 6–10 সপ্তাহ।
- **Mobile Applications:** What We Build = Customer Apps, Delivery Apps, Field Workforce Apps, Internal Apps। স্ট্যাক: React Native, Flutter, Firebase, Node.js APIs। সিনারিও: (১) দুই প্ল্যাটফর্মে ডাবল বাজেট → এক RN/Flutter কোডবেস, 6–10 সপ্তাহ। (২) নো-সিগন্যাল ফিল্ড স্টাফ → অফলাইন-ফার্স্ট, 8–12 সপ্তাহ।
- **AI Solutions:** What We Build = AI Assistants, Chatbots, Knowledge Base AI, Document AI। স্ট্যাক: OpenAI, Anthropic Claude, LangChain, Pinecone, Python, DeepSeek। সিনারিও: (১) রিপিটেটিভ সাপোর্ট প্রশ্ন → ট্রেইনড AI অ্যাসিস্ট্যান্ট, 3–6 সপ্তাহ। (২) ভুল উত্তর দেওয়া চ্যাটবট → ভেক্টর-সার্চ-গ্রাউন্ডেড রেসপন্স, 4–8 সপ্তাহ।

**৪. "Flexible Engagement Models" (Delivery Models, ৪টা কার্ড):**
আইব্রো: "Delivery Models" / হেডিং: "Flexible Engagement Models"
1. **Fixed Scope Projects** — "A defined scope and milestone plan agreed upfront — no open-ended hourly billing."
2. **Dedicated Engineering Team** — "A consistent team of engineers stays on your project from discovery to launch."
3. **Team Extension** — "We work as an extension of your in-house team — direct access, no account managers."
4. **Maintenance & Support** — "Ongoing plans that keep the system running, updated, and supported after launch."

**৫. FAQ (৬টা প্রশ্ন, services-specific — হোমপেজের payments প্রশ্নের বদলে "internal team" প্রশ্ন):**
হেডিং: "Frequently Asked Questions" / সাব-টেক্সট: "Everything you need to know before starting a project with us."
1. Who owns the source code? 2. Can you work with our internal team? 3. Can you sign an NDA? 4. Do you support existing systems? 5. How long does a typical project take? 6. Do you provide post-launch maintenance?

**৬. Final CTA:**
হেডিং: "Ready to discuss your project?" / সাব-টেক্সট: "Tell us what you're building and we'll recommend the best approach." / CTA ১: "Start Your Project" (`/start-a-project`) · CTA ২: "Book Discovery Call" (`/contact`)

**সম্পূর্ণ সরানো হয়েছে:** Who We Help (কম্পোনেন্ট রাখা হয়েছে, `/about`-এ এখনো ব্যবহৃত), Engineering Standards লিংক-আউট, Security & Warranty, Technologies কনডেন্সড স্ট্রিপ, You'll Receive, Process লিংক-আউট, পপআপ কেস-স্টাডি মডাল (`ServiceModal`/`ServiceScene` ফাইল ডিলিট), White-label/Partner সেকশন — এই ৫টা কম্পোনেন্ট ফাইল (`EngineeringStandards`, `SecurityWarranty`, `WhatYouReceive`, `ServiceModal`, `ServiceScene`, `PartnerSection`) ডিলিট করা হয়েছে যেহেতু এই পেজ ছাড়া আর কোথাও ব্যবহৃত হতো না।

## `/work` পেজ
- হেডিং: "Everything we've built, filed by category."
- ক্যাটাগরি ফিল্টার: All, Web, Mobile, Software, AI
- খালি অবস্থায়: "No projects in this category yet." / লোডিং: "Loading projects…"
- (প্রজেক্ট কনটেন্ট নিজেই Sanity CMS থেকে আসে — নিচে "Sanity-নির্ভর কনটেন্ট" অংশ দেখুন)

## `/work/[slug]` পেজ (কেস স্টাডি টেমপ্লেট)
- সেকশন লেবেল: "The Problem", "What We Built", "Outcome", "Stack"
- Confidential নোটিশ টেক্সট: "Client details withheld under confidentiality. Scope-level description only — no internal business logic. Full technical scope available on request."
- স্টোর লিংক টেক্সট: "View on App Store / Play Store →"
- শেষ CTA: "Building something similar?" → "Let's talk about your project →"

## `/about` পেজ

*(পূর্ণ বিস্তারিত কনটেন্টের জন্য `ABOUT-CONTENT.md` দেখুন — এখানে শুধু সংক্ষিপ্ত সারাংশ।)*

- হেডিং (H1): "About SyntaxHubIT"
- ইন্ট্রো: ফাউন্ডার-লেড অরিজিন স্টোরি (৩ প্যারাগ্রাফ) — জেনেরিক "software engineering studio" বিবরণ এবং ৩-জনের টিম গ্রিড আগেই সরানো হয়েছে
- **Meet the Founder** সেকশন — Nur Sayed, Founder & Product Engineer, বায়ো + ফোকাস ট্যাগ
- **Our Engineering Principles** — ৬টা কার্ড (Business Before Technology, Maintainable Architecture, Security by Default, Documentation Matters, Direct Communication, Long-Term Partnership)
- **How We Work** — ৪টা কার্ড (Transparent Planning, Direct Engineer Access, Incremental Delivery, Support After Launch)
- **Engineering Capabilities** *(নতুন — হোমপেজের রিডিজাইন পাসে এখানে সরানো হয়েছে)* — ৬টা ক্যাপাবিলিটি এরিয়া (Engineering Leadership, Product Engineering, Frontend Engineering, Backend Engineering, AI Engineering, Quality Assurance), কোনো হেডকাউন্ট বোঝায় না
- **Who We Help** — Services পেজের মতোই ৩টা অডিয়েন্স
- **Why SyntaxHubIT** — ৬টা চেকমার্ক (Founder-led Delivery, Documentation Included, Source Code Ownership, Long-Term Support, Direct Engineer Access, Engineering Standards)
- **A Note From the Founder** — ক্লোজিং নোট + সিগনেচার
- Final CTA: "Looking for a long-term engineering partner?" → "Let's Discuss Your Project"

## `/contact` পেজ
- হেডিং: "Get in touch."
- ইন্ট্রো: "Reply within 1–2 business days. Or reach us directly at hello@syntaxhubit.com. Have a project in mind? Start a project instead."
- ফর্ম ফিল্ড: Name, Email, Message
- সফল সাবমিশনে: "Message sent." / "Thanks — we'll get back to you at the email you gave us."
- বাটন: "Send message" (লোডিং অবস্থায়: "Sending…")

## `/start-a-project` পেজ
- হেডিং: "Tell us what you're building."
- ইন্ট্রো: "Reply within 1–2 business days. Or reach us directly at hello@syntaxhubit.com. Just have a quick question? Contact us instead."
- ফর্ম ফিল্ড:
  - Name, Email (required)
  - Company (optional)
  - **Service you need**: (৫ সার্ভিস টাইটেল) + "Not sure yet"
  - **Budget range**: Under $2k / $2k–$5k / $5k–$15k / $15k+ / Not sure yet
  - **Timeline**: ASAP / 1–3 months / 3–6 months / Just exploring
  - Project details (textarea)
- সফল সাবমিশনে একই "Message sent." কনফার্মেশন

## `/showcase` পেজ (ডেমো, নেভিগেশনে লিংক নেই)
- হেডিং: "A grid of SaaS products, built to feel alive."
- সাব-টেক্সট: "Hover any card — custom cursor, 3D tilt, and staged reveals, all driven by pointer position."
- **৬টা কাল্পনিক ডেমো প্রোডাক্ট:**
  1. **Pulse Analytics** (Analytics) — "A powerful analytics platform for e-commerce growth."
  2. **FlowCRM** (Sales) — "Pipeline and customer relationships, in one shared view."
  3. **Vaultly** (Security) — "Encrypted secrets and access management for growing teams."
  4. **Nimbus Ops** (DevOps) — "Deploy, monitor, and roll back — without leaving one tab."
  5. **Signal Desk** (Support) — "Customer conversations routed to the right person, instantly."
  6. **Ledger AI** (Finance) — "Automated bookkeeping that reconciles itself overnight."

## Footer
- কলাম: Company (About, Contact) · Services (site.ts থেকে ডাইনামিক লিস্ট) · **Work** (নতুন, আগে Company-এর ভিতরে ছিল — এখন আলাদা কলাম, "View All Work" লিংক) · Contact (email, location)
- কমপ্যাক্ট টেক সামারি লাইন *(নতুন)*: "Built with Next.js, Spring Boot, React Native & OpenAI"
- কপিরাইট: "© [বছর] SyntaxHubIT. Building reliable software for modern businesses." / "Business-first software engineering. Built in Bangladesh."
- *(নোট: "Resources" কলাম ডিজাইন ব্রিফে সাজেস্ট করা হলেও ইচ্ছাকৃতভাবে বাদ দেওয়া হয়েছে — সাইটে এখনো কোনো ব্লগ/রিসোর্স কনটেন্ট নেই, খালি কলাম অসম্পূর্ণ লাগবে।)*

## Sanity-নির্ভর কনটেন্ট (CMS থেকে আসে, কোডে hardcode না)
প্রতিটা প্রজেক্ট/কেস-স্টাডির জন্য এডিটর যা যা বসাতে পারেন:
- App Name, Slug, Category (Web/Mobile/Software/AI), Summary, Industry Sector, Problem, What Was Built, Outcome, App Screenshot, Store লিংক, Tech Stack ট্যাগ, Status, Confidential flag, Featured flag

---

# B. ফিচার / ফাংশনালিটি (সাইট কী কী করতে পারে)

## নেভিগেশন ও লেআউট
- Sticky/blurred header, স্ক্রল করলেও উপরে থেকে যায়
- ডেস্কটপে full nav + মোবাইলে hamburger toggle মেনু
- নেভ লিংক hover করলে টেক্সট slide-up ইফেক্ট
- ৪ কলামের ফুটার — সার্ভিস লিস্ট ডাইনামিক্যালি `site.ts` থেকে জেনারেট হয়

## হোমপেজ ফিচার
- Staggered entrance animation (badge → headline → subhead → CTA → diagram → metrics ক্রমান্বয়ে ভেসে ওঠে)
- লাইভ, অ্যানিমেটেড আর্কিটেকচার ডায়াগ্রাম — নোড hover করলে হাইলাইট হয়, "ডেটা সিঙ্ক" পালস অ্যানিমেশন
- Sanity CMS থেকে dynamically ফিচার্ড কেস-স্টাডি টেনে আনা (হার্ডকোড না)
- অ্যাকর্ডিয়ন-স্টাইল FAQ (open/close height animation)

## Services পেজ ফিচার
*(রিবিল্ড করা হয়েছে — পুরনো scroll-stacking কার্ড আর পপআপ মডাল আর নেই)*
- **ডিসকভারি গ্রিড** — ৪টা সমান-উচ্চতার কার্ড, "View Details" ক্লিকে পেজের ভিতরেই সংশ্লিষ্ট সলিউশন সেকশনে স্মুথ-স্ক্রল (anchor link, নেভিগেশন/মডাল না)
- প্রতিটা সলিউশন সেকশনের টেক-স্ট্যাক ব্র্যান্ড আইকন সহ কম্প্যাক্ট চিপ হিসেবে দেখানো
- **"View Typical Business Scenarios" ইনলাইন অ্যাকর্ডিয়ন** (প্রতিটা সলিউশন সেকশনে) — ক্লিকে পেজের ভিতরেই স্মুথলি এক্সপ্যান্ড হয় (height animation), কোনো পপআপ/মডাল না, keyboard-accessible (aria-expanded)

## Work / কেস-স্টাডি ফিচার
- **ক্যাটাগরি ফিল্টার** (All/Web/Mobile/Software/AI) — ফিল্টার পাল্টালে ফেড ইন/আউট অ্যানিমেশন
- প্রজেক্ট ডেটা লাইভ API (`/api/projects`) থেকে fetch, লোডিং ও empty-state হ্যান্ডলিং
- স্ট্যাটিক্যালি জেনারেটেড ইনডিভিজুয়াল কেস-স্টাডি পেজ (SEO-friendly, `generateStaticParams`)
- **Confidential প্রজেক্ট হ্যান্ডলিং** — client-sensitive কাজের জন্য ডিটেইল লুকানোর বিল্ট-ইন নোটিশ সিস্টেম
- Featured প্রজেক্ট হোমপেজে অটোমেটিক দেখানো (`featured: true` ফ্ল্যাগ দিয়ে টগল হয়)

## ফর্ম ফাংশনালিটি
- দুইটা আলাদা ফর্ম (Contact = simple, Start-a-Project = detailed intake), একই backend API শেয়ার করে
- Floating-label ইনপুট + অ্যানিমেটেড আন্ডারলাইন ফোকাস ইফেক্ট
- Pill/ট্যাগ-স্টাইল সিলেক্টর (single-select রেডিও-বাটন-স্টাইল, service/budget/timeline-এর জন্য)
- Client-side ভ্যালিডেশন (required ফিল্ড, ইমেইল ফরম্যাট, budget/timeline বাধ্যতামূলক)
- Server-side ভ্যালিডেশন + ইমেইল regex চেক (API route-এ)
- সাবমিশন স্টেট মেশিন: idle → sending → sent/error, ভিজ্যুয়াল ফিডব্যাক সহ (বাটন ডিসেবল, লোডিং টেক্সট, এরর মেসেজ)
- সফল সাবমিশনে ফর্ম রিসেট + কনফার্মেশন কার্ড দেখানো
- ফর্ম সাবমিশন Sanity CMS-এ ডকুমেন্ট হিসেবে সেভ হয় (`message` টাইপ) — CMS থেকে দেখা/ম্যানেজ করা যায়

## Custom Interaction / Motion সিস্টেম
- **কাস্টম মাউস কার্সার** — গ্লোবাল, কনটেক্সট-অ্যাওয়্যার (link/play/view অনুযায়ী shape ও label পাল্টায়), শুধু mouse-based ডিভাইসে চালু হয়
- **Lenis স্মুথ স্ক্রল** — পুরো সাইটে momentum/inertia স্ক্রলিং
- **3D Tilt কার্ড** — mouse position অনুযায়ী রিয়েল-টাইম কার্ড রোটেশন (spring physics)
- **Scroll-reveal** — কনটেন্ট viewport-এ ঢোকার সময় fade+slide-up (প্রায় প্রতিটা সেকশনে)
- সব অ্যানিমেশন `prefers-reduced-motion` রেসপেক্ট করে — অ্যাক্সেসিবিলিটির জন্য অটো বন্ধ/সরলীকৃত হয়ে যায়

## CMS / কন্টেন্ট ম্যানেজমেন্ট ফিচার
- নন-টেকনিক্যাল ইউজার Sanity Studio থেকে (কোড টাচ না করেই) করতে পারে:
  - নতুন কেস-স্টাডি/প্রজেক্ট যোগ, এডিট, ডিলিট
  - প্রজেক্ট স্ক্রিনশট আপলোড (hotspot ক্রপিং সহ)
  - কোন প্রজেক্ট হোমপেজে "featured" হবে টগল করা
  - প্রজেক্টকে "confidential" মার্ক করে ডিটেইল লুকানো
  - ইনকামিং কন্টাক্ট/প্রজেক্ট ফর্ম সাবমিশন পড়া (Studio-তে `message` ডকুমেন্ট লিস্ট হিসেবে)
- GROQ Vision প্লেইগ্রাউন্ড (Studio-তে) — কাস্টম কুয়েরি টেস্ট করার জন্য

## SEO / Meta
- প্রতিটা পেজে আলাদা `<title>` ও meta description (Next.js Metadata API দিয়ে)
- Sanity CDN থেকে অপ্টিমাইজড ইমেজ ডেলিভারি (রিসাইজিং, `next/image` ইন্টিগ্রেশন)

## অ্যাক্সেসিবিলিটি
- Reduced-motion সাপোর্ট (উপরে উল্লেখ)
- `:focus-visible` outline সব ফোকাসেবল এলিমেন্টে
- ARIA attribute (aria-expanded, aria-checked, aria-pressed, role="radiogroup"/"group") ফর্ম পিল ও মেনু টগলে

---

## দ্রুত রেফারেন্সের জন্য: এখনো যা বাকি/অসম্পূর্ণ
- Phone নাম্বার এখনো প্লেসহোল্ডার
- Testimonials ফিচার বানানো আছে কিন্তু কোনো পেজে চালু করা হয়নি (রিয়েল কোট নেই বলে)
- `/showcase` ডেমো পেজ প্রধান নেভিগেশনে লিংক করা নেই
