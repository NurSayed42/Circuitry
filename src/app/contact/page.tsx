"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      service: (form.elements.namedItem("service") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Something went wrong.");
        setStatus("error");
        return;
      }
      setStatus("sent");
      form.reset();
    } catch {
      setErrorMsg("Could not reach the server. Try again.");
      setStatus("error");
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <div className="font-mono text-[11px] uppercase tracking-widest text-blue">Contact</div>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">
        Tell us what you&apos;re building.
      </h1>
      <p className="mt-4 max-w-lg text-ink-soft">
        Reply within 1–2 business days. Or reach us directly at{" "}
        <a href={`mailto:${site.email}`} className="text-blue">
          {site.email}
        </a>
        .
      </p>

      {status === "sent" ? (
        <div className="card mt-10 p-8">
          <h2 className="font-display text-xl font-semibold text-ink">Message sent.</h2>
          <p className="mt-2 text-ink-soft">
            Thanks — we&apos;ll get back to you at the email you gave us.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-10 grid gap-5">
          <Field label="Name">
            <input name="name" required className="input" placeholder="Your name" />
          </Field>
          <Field label="Email">
            <input name="email" type="email" required className="input" placeholder="you@company.com" />
          </Field>
          <Field label="Service you need">
            <select name="service" className="input" defaultValue="Web">
              <option>Web</option>
              <option>Mobile (Android/iOS)</option>
              <option>Custom Software</option>
              <option>AI Integration</option>
              <option>WhatsApp Automation</option>
              <option>Not sure yet</option>
            </select>
          </Field>
          <Field label="Project details">
            <textarea
              name="message"
              required
              rows={5}
              className="input"
              placeholder="What are you trying to build, and by when?"
            />
          </Field>

          {status === "error" && (
            <p className="font-mono text-[13px] text-red-600">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-primary mt-2 w-fit px-7 py-3 font-mono text-[13px] uppercase tracking-wide transition hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
        </form>
      )}

      <style>{`
        .input {
          width: 100%;
          border: 1px solid var(--line);
          background: var(--paper-raised);
          border-radius: 10px;
          padding: 12px 14px;
          font-size: 14px;
          color: var(--ink);
        }
        .input:focus {
          border-color: var(--blue);
          outline: none;
        }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink-soft">
        {label}
      </span>
      {children}
    </label>
  );
}
