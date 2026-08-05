import type { Metadata } from "next";
import StartAProjectForm from "@/components/StartAProjectForm";

export const metadata: Metadata = {
  title: "Start a Project — Circuitry Labs",
  description:
    "Tell us what you're building — service, budget, and timeline — and we'll reply within 1–2 business days with what it actually takes to ship it.",
};

export default function StartAProjectPage() {
  return <StartAProjectForm />;
}
