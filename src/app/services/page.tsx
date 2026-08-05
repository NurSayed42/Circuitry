import type { Metadata } from "next";
import ServicesClient from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Custom Software Development Services — Circuitry Labs",
  description:
    "Custom software development, AI solutions, mobile app development, and backend engineering for startups, growing businesses, and software partners.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}