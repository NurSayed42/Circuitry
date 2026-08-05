"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { TextInput, Textarea } from "@/components/FormFields";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const data = { name, email, message, source: "general" };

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
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setErrorMsg("Could not reach the server. Try again.");
      setStatus("error");
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <div className="font-mono text-[12px] uppercase tracking-widest text-blue">Contact</div>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">
        Get in touch.
      </h1>
      <p className="mt-4 max-w-lg text-ink-soft">
        Usually responds within 24 business hours. Free consultation available, NDA
        available upon request. Or reach us directly at{" "}
        <a href={`mailto:${site.email}`} className="text-blue">
          {site.email}
        </a>
        . Have a project in mind?{" "}
        <a href="/start-a-project" className="text-blue">
          Start a project
        </a>{" "}
        instead.
      </p>

      {status === "sent" ? (
        <div className="card mt-10 p-8">
          <h2 className="font-display text-xl font-semibold text-ink">Message sent.</h2>
          <p className="mt-2 text-ink-soft">
            Thanks — we&apos;ll get back to you at the email you gave us.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-12 grid gap-10">
          <div className="grid gap-8 sm:grid-cols-2">
            <TextInput label="Name" name="name" value={name} onChange={setName} required />
            <TextInput
              label="Email"
              name="email"
              type="email"
              value={email}
              onChange={setEmail}
              autoComplete="email"
              required
            />
          </div>

          <Textarea label="Message" name="message" value={message} onChange={setMessage} required />

          {status === "error" && (
            <p className="font-mono text-[14px] text-red-600">{errorMsg}</p>
          )}

          <motion.button
            type="submit"
            disabled={status === "sending"}
            whileHover={status === "sending" ? undefined : { scale: 1.03 }}
            whileTap={status === "sending" ? undefined : { scale: 0.97 }}
            className="btn-primary mt-2 w-fit px-8 py-3.5 font-mono text-[14px] uppercase tracking-wide disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </motion.button>
        </form>
      )}
    </section>
  );
}
