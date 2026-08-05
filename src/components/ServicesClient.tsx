"use client";

import { useState } from "react";
import { Check, Code2, FileText, GraduationCap, LifeBuoy, Rocket, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { services } from "@/lib/site";
import Reveal from "@/components/Reveal";
import ServiceScene from "@/components/ServiceScene";
import ServiceModal from "@/components/ServiceModal";
import WhoWeHelp from "@/components/WhoWeHelp";
import EngineeringStandards from "@/components/EngineeringStandards";
import SecurityWarranty from "@/components/SecurityWarranty";
import TechnologiesSection from "@/components/TechnologiesSection";
import WhatYouReceive from "@/components/WhatYouReceive";
import DeliveryModel from "@/components/DeliveryModel";
import PartnerSection from "@/components/PartnerSection";
import CtaBand from "@/components/CtaBand";
import SmoothScroll from "@/components/SmoothScroll";

type Service = (typeof services)[number];

const trustLine = ["You'll always work directly with engineers", "Direct engineer access", "Source code ownership"];

const deliverables = [
  { title: "Source Code", icon: Code2 },
  { title: "API Docs", icon: FileText },
  { title: "Deployment", icon: Rocket },
  { title: "Training", icon: GraduationCap },
  { title: "Warranty", icon: ShieldCheck },
  { title: "Support", icon: LifeBuoy },
];

export default function ServicesClient() {
  const [activeService, setActiveService] = useState<Service | null>(null);

  return (
    <>
      <SmoothScroll />

      <section className="mx-auto max-w-4xl px-6 pt-20 pb-8 text-center">
        <Reveal>
          <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
            Services
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink md:text-6xl">
            Custom Software Development Services
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
            We help startups, growing businesses, and software companies design, build,
            and maintain reliable software products — from MVPs to production platforms.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {trustLine.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 font-mono text-sm uppercase tracking-wide text-ink-soft"
              >
                <Check className="h-3.5 w-3.5 text-blue" strokeWidth={2.5} />
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <WhoWeHelp />

      {services.map((s, i) => (
        <ServiceScene key={s.key} service={s} index={i} onOpenDetails={setActiveService} />
      ))}

      <ServiceModal service={activeService} onClose={() => setActiveService(null)} />

      <EngineeringStandards condensed />

      <SecurityWarranty />

      <TechnologiesSection condensed />

      <WhatYouReceive
        eyebrow="You'll Receive"
        heading="Every service ships with the same delivery standard."
        items={deliverables}
      />

      <section className="bg-white py-10">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="flex flex-col items-center gap-2 border-y border-zinc-200 py-6 text-center">
              <p className="text-sm text-zinc-600">Need to understand how we deliver?</p>
              <Link
                href="/#process"
                className="font-mono text-[13px] uppercase tracking-wide text-blue hover:underline"
              >
                See our engineering process →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <DeliveryModel />

      <PartnerSection
        eyebrow="Engineering Support for Software Companies"
        heading="Need additional development capacity?"
        description="We work as a white-label engineering partner for agencies and software companies — extra hands on your projects, without the hiring overhead."
        ctaLabel="Discuss Partnership"
        ctaHref="/contact"
      />

      <CtaBand heading="Know which service you need? Let's scope it." />
    </>
  );
}
