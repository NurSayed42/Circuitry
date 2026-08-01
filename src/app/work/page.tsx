"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import type { SanityProject } from "@/lib/sanity-projects";

const categories = [
  { key: "all", label: "All" },
  { key: "web", label: "Web" },
  { key: "mobile", label: "Mobile" },
  { key: "software", label: "Software" },
  { key: "ai", label: "AI" },
];

export default function WorkPage() {
  const [projects, setProjects] = useState<SanityProject[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data) => setProjects(data.projects))
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <div className="max-w-lg">
          <div className="font-mono text-[11px] uppercase tracking-widest text-blue">Work</div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">
            Everything we&apos;ve built, filed by category.
          </h1>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setFilter(c.key)}
              className={`rounded-full border px-4 py-2 font-mono text-[12px] uppercase tracking-wide transition ${
                filter === c.key
                  ? "border-blue bg-blue text-white"
                  : "border-line text-ink-soft hover:border-blue hover:text-blue"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </Reveal>

      {loading ? (
        <p className="mt-12 text-ink-soft">Loading projects…</p>
      ) : filtered.length === 0 ? (
        <p className="mt-12 text-ink-soft">No projects in this category yet.</p>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-10 grid gap-6 md:grid-cols-3"
          >
            {filtered.map((p, i) => (
              <Reveal key={p._id} delay={i * 0.05}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </section>
  );
}
