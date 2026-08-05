"use client";

import { useState } from "react";
import { site, services } from "@/lib/site";
import Reveal from "@/components/Reveal";
import { PillGroup, TextInput, Textarea } from "@/components/FormFields";

const serviceOptions = [...services.map((s) => s.title), "Not sure yet"];
const budgetOptions = ["Under $2k", "$2k–$5k", "$5k–$15k", "$15k+", "Not sure yet"];
const timelineOptions = ["ASAP", "1–3 months", "3–6 months", "Just exploring"];
const additionalNeedsOptions = [
  "Mobile app",
  "AI features",
  "Admin panel",
  "Hosting",
  "Maintenance plan",
];

type Status = "idle" | "sending" | "sent" | "error";

export default function StartAProjectForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [industry, setIndustry] = useState("");
  const [currentSoftware, setCurrentSoftware] = useState("");
  const [expectedUsers, setExpectedUsers] = useState("");
  const [service, setService] = useState<string | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [timeline, setTimeline] = useState<string | null>(null);
  const [additionalNeeds, setAdditionalNeeds] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!budget) {
      setErrorMsg("Please select a budget range.");
      setStatus("error");
      return;
    }
    if (!timeline) {
      setErrorMsg("Please select a timeline.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    const data = {
      name,
      email,
      company,
      industry,
      currentSoftware,
      expectedUsers,
      service: service ?? "",
      budget,
      timeline,
      additionalNeeds,
      message,
      source: "project",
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
      setName("");
      setEmail("");
      setCompany("");
      setIndustry("");
      setCurrentSoftware("");
      setExpectedUsers("");
      setService(null);
      setBudget(null);
      setTimeline(null);
      setAdditionalNeeds([]);
      setMessage("");
    } catch {
      setErrorMsg("Could not reach the server. Try again.");
      setStatus("error");
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <Reveal>
        <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
          Start a Project
        </div>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">
          Tell us what you&apos;re building.
        </h1>
        <p className="mt-4 max-w-lg text-ink-soft">
          Reply within 1–2 business days. Or reach us directly at{" "}
          <a href={`mailto:${site.email}`} className="text-blue">
            {site.email}
          </a>
          . Just have a quick question?{" "}
          <a href="/contact" className="text-blue">
            Contact us
          </a>{" "}
          instead.
        </p>
      </Reveal>

      {status === "sent" ? (
        <Reveal>
          <div className="card mt-10 p-8">
            <h2 className="font-display text-xl font-semibold text-ink">Message sent.</h2>
            <p className="mt-2 text-ink-soft">
              Thanks — we&apos;ll get back to you at the email you gave us.
            </p>
          </div>
        </Reveal>
      ) : (
        <Reveal>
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

            <TextInput
              label="Company (optional)"
              name="company"
              value={company}
              onChange={setCompany}
            />

            <div className="grid gap-8 sm:grid-cols-2">
              <TextInput
                label="Industry (optional)"
                name="industry"
                value={industry}
                onChange={setIndustry}
              />
              <TextInput
                label="Expected number of users (optional)"
                name="expectedUsers"
                value={expectedUsers}
                onChange={setExpectedUsers}
              />
            </div>

            <TextInput
              label="Current software you use, if any (optional)"
              name="currentSoftware"
              value={currentSoftware}
              onChange={setCurrentSoftware}
            />

            <PillGroup
              label="Service you need"
              options={serviceOptions}
              selected={service ? [service] : []}
              onChange={(next) => setService(next[0] ?? null)}
            />

            <PillGroup
              label="Budget range"
              options={budgetOptions}
              selected={budget ? [budget] : []}
              onChange={(next) => setBudget(next[0] ?? null)}
            />

            <PillGroup
              label="Timeline"
              options={timelineOptions}
              selected={timeline ? [timeline] : []}
              onChange={(next) => setTimeline(next[0] ?? null)}
            />

            <PillGroup
              label="Anything else you need? (optional)"
              options={additionalNeedsOptions}
              selected={additionalNeeds}
              onChange={setAdditionalNeeds}
              multiple
            />

            <Textarea
              label="Project details"
              name="message"
              value={message}
              onChange={setMessage}
              required
            />

            {status === "error" && (
              <p className="font-mono text-[14px] text-red-600">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary mt-2 w-fit px-7 py-3 font-mono text-[14px] uppercase tracking-wide transition hover:opacity-90 disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        </Reveal>
      )}
    </section>
  );
}
