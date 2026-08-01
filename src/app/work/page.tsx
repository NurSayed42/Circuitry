"use client";

import { useEffect, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/lib/db";

const categories = [
  { key: "all", label: "All" },
  { key: "web", label: "Web" },
  { key: "mobile", label: "Mobile" },
  { key: "software", label: "Software" },
  { key: "ai", label: "AI" },
];

export default function WorkPage() {
  const [projects, setProjects] = useState<Project[]>([]);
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
      <div className="max-w-lg">
        <div className="font-mono text-[11px] uppercase tracking-widest text-blue">Work</div>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
          Everything we've built, filed by category.
        </h1>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setFilter(c.key)}
            className={`rounded-full border px-4 py-2 font-mono text-[12px] uppercase tracking-wide transition ${
              filter === c.key
                ? "border-ink bg-ink text-paper"
                : "border-line text-ink-soft hover:border-ink"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="mt-12 text-ink-soft">Loading projects…</p>
      ) : filtered.length === 0 ? (
        <p className="mt-12 text-ink-soft">No projects in this category yet.</p>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}
    </section>
  );
}
