import type { Metadata } from "next";
import ServicesClient from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Custom Software & AI Solutions — SyntaxHubIT",
  description:
    "Enterprise software, web platforms, mobile applications, and AI solutions built around your business — from MVPs to production platforms.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}