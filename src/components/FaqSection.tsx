"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs as defaultFaqs } from "@/lib/site";
import Reveal from "@/components/Reveal";

type Faq = { question: string; answer: string };

export default function FaqSection({
  heading = "Frequently Asked Questions",
  subtext = "Everything you need to know about our engineering process and engagement model.",
  faqs = defaultFaqs,
}: {
  heading?: string;
  subtext?: string;
  faqs?: readonly Faq[];
}) {
  return (
    <section className="bg-neutral-50 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <div className="text-center">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">FAQ</div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
              {heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-600">{subtext}</p>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-4">
          {faqs.map((f, i) => (
            <Reveal key={f.question} delay={i * 0.08}>
              <FaqItem question={f.question} answer={f.answer} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white px-6">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-display text-base font-semibold text-zinc-900 md:text-lg">
          {question}
        </span>
        <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
          <span className="absolute h-0.5 w-4 rounded-full bg-zinc-900" />
          <span
            className={`absolute h-4 w-0.5 rounded-full bg-zinc-900 transition-transform duration-300 ease-out ${
              open ? "scale-y-0" : "scale-y-100"
            }`}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-zinc-600 md:text-base">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
