"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Project, Message } from "@/lib/db";

const emptyForm = {
  title: "",
  slug: "",
  category: "web",
  summary: "",
  description: "",
  stack: "",
  status: "In progress",
  confidential: false,
  featured: false,
};

export default function Dashboard() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [tab, setTab] = useState<"projects" | "messages">("projects");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/session")
      .then((r) => r.json())
      .then((d) => {
        if (!d.authenticated) {
          router.push("/admin");
        } else {
          setChecking(false);
          loadData();
        }
      });
  }, [router]);

  function loadData() {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((d) => setProjects(d.projects));
    fetch("/api/messages")
      .then((r) => r.json())
      .then((d) => setMessages(d.messages || []));
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      ...form,
      stack: form.stack.split(",").map((s) => s.trim()).filter(Boolean),
    };

    if (editingId) {
      await fetch(`/api/projects/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }
    setForm(emptyForm);
    setEditingId(null);
    loadData();
  }

  function startEdit(p: Project) {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      category: p.category,
      summary: p.summary,
      description: p.description,
      stack: p.stack.join(", "),
      status: p.status,
      confidential: p.confidential,
      featured: p.featured,
    });
    setTab("projects");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this project?")) return;
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    loadData();
  }

  if (checking) {
    return <div className="px-6 py-20 text-center text-ink-soft">Checking session…</div>;
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">Studio dashboard</h1>
        <button
          onClick={handleLogout}
          className="font-mono text-[12px] uppercase tracking-wide text-ink-soft hover:text-ink"
        >
          Log out
        </button>
      </div>

      <div className="mt-6 flex gap-2">
        <TabButton active={tab === "projects"} onClick={() => setTab("projects")}>
          Projects ({projects.length})
        </TabButton>
        <TabButton active={tab === "messages"} onClick={() => setTab("messages")}>
          Messages ({messages.length})
        </TabButton>
      </div>

      {tab === "projects" && (
        <div className="mt-8 grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <form onSubmit={handleSubmit} className="grid gap-3 rounded-xl border border-line bg-paper-raised p-6 h-fit">
            <h2 className="font-display text-lg font-semibold text-ink">
              {editingId ? "Edit project" : "Add new project"}
            </h2>
            <input
              className="input"
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <input
              className="input"
              placeholder="Slug (url-friendly)"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              required
            />
            <select
              className="input"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="web">Web</option>
              <option value="mobile">Mobile</option>
              <option value="software">Software</option>
              <option value="ai">AI</option>
            </select>
            <input
              className="input"
              placeholder="One-line summary"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              required
            />
            <textarea
              className="input"
              placeholder="Full description"
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
            <input
              className="input"
              placeholder="Stack, comma separated"
              value={form.stack}
              onChange={(e) => setForm({ ...form, stack: e.target.value })}
            />
            <input
              className="input"
              placeholder="Status (e.g. Deployed — live)"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            />
            <label className="flex items-center gap-2 text-sm text-ink-soft">
              <input
                type="checkbox"
                checked={form.confidential}
                onChange={(e) => setForm({ ...form, confidential: e.target.checked })}
              />
              Confidential client work
            </label>
            <label className="flex items-center gap-2 text-sm text-ink-soft">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Featured on homepage
            </label>
            <div className="mt-2 flex gap-3">
              <button
                type="submit"
                className="rounded-full bg-ink px-6 py-2.5 font-mono text-[12px] uppercase tracking-wide text-paper hover:bg-blue"
              >
                {editingId ? "Save changes" : "Add project"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                  className="font-mono text-[12px] uppercase tracking-wide text-ink-soft"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="grid gap-3">
            {projects.map((p) => (
              <div key={p.id} className="rounded-xl border border-line bg-paper-raised p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-blue">
                      {p.category}
                    </div>
                    <h3 className="font-display text-base font-semibold text-ink">{p.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{p.summary}</p>
                  </div>
                  <div className="flex shrink-0 gap-3">
                    <button
                      onClick={() => startEdit(p)}
                      className="font-mono text-[11px] uppercase text-blue"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="font-mono text-[11px] uppercase text-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "messages" && (
        <div className="mt-8 grid gap-3">
          {messages.length === 0 && (
            <p className="text-ink-soft">No messages yet.</p>
          )}
          {messages.map((m) => (
            <div key={m.id} className="rounded-xl border border-line bg-paper-raised p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display font-semibold text-ink">{m.name}</span>
                <span className="font-mono text-[11px] text-ink-soft">
                  {new Date(m.createdAt).toLocaleString()}
                </span>
              </div>
              <div className="mt-1 text-sm text-ink-soft">
                {m.email} · {m.service}
              </div>
              <p className="mt-3 text-sm text-ink">{m.message}</p>
            </div>
          ))}
        </div>
      )}

      <style>{`
        .input {
          width: 100%;
          border: 1px solid var(--line);
          background: var(--paper);
          border-radius: 8px;
          padding: 10px 12px;
          font-size: 14px;
          color: var(--ink);
        }
      `}</style>
    </section>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-2 font-mono text-[12px] uppercase tracking-wide transition ${
        active ? "border-ink bg-ink text-paper" : "border-line text-ink-soft"
      }`}
    >
      {children}
    </button>
  );
}
