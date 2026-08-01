"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      router.push("/admin/dashboard");
    } else {
      setError("Wrong password.");
    }
  }

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-6 py-20">
      <div className="font-mono text-[11px] uppercase tracking-widest text-blue">
        Studio access
      </div>
      <h1 className="mt-2 font-display text-2xl font-semibold text-ink">Admin login</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          className="rounded-lg border border-line bg-paper-raised px-4 py-3 text-sm"
        />
        {error && <p className="font-mono text-[12px] text-red-600">{error}</p>}
        <button
          type="submit"
          className="rounded-full bg-ink px-6 py-3 font-mono text-[13px] uppercase tracking-wide text-paper hover:bg-blue"
        >
          Log in
        </button>
      </form>
      <p className="mt-6 text-xs text-ink-soft">
        Default password is set via the <code>ADMIN_PASSWORD</code> environment variable.
      </p>
    </section>
  );
}
