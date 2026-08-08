"use client";

import Link from "next/link";
import { services, servicesFaqs } from "@/lib/site";
import Reveal from "@/components/Reveal";
import SmoothScroll from "@/components/SmoothScroll";
import ServicesHero from "@/components/ServicesHero";
import SolutionsGrid from "@/components/SolutionsGrid";
import SolutionDetail from "@/components/SolutionDetail";
import DeliveryModel from "@/components/DeliveryModel";
import FaqSection from "@/components/FaqSection";

export default function ServicesClient() {
  return (
    <>
      <SmoothScroll />

      <ServicesHero />

      <SolutionsGrid />

      {services.map((s, i) => (
        <SolutionDetail key={s.key} service={s} index={i} />
      ))}

      <DeliveryModel />

      <FaqSection
        heading="Frequently Asked Questions"
        subtext="Everything you need to know before starting a project with us."
        faqs={servicesFaqs}
      />

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <div className="rounded-3xl border border-[#2563EB]/30 bg-[#2563EB]/10 p-10 text-center md:p-14">
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                Ready to discuss your project?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-zinc-600">
                Tell us what you&apos;re building and we&apos;ll recommend the best approach.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/start-a-project"
                  className="btn-primary inline-flex items-center gap-2 px-7 py-3 font-mono text-[14px] uppercase tracking-wide transition-transform duration-300 hover:scale-105"
                >
                  Start Your Project
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-zinc-300 px-7 py-3 font-mono text-[14px] uppercase tracking-wide text-zinc-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue hover:text-blue"
                >
                  Book Discovery Call
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
