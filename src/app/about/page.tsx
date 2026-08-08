import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import FounderSection from "@/components/FounderSection";
import EngineeringPrinciples from "@/components/EngineeringPrinciples";
import HowWeWorkCards from "@/components/HowWeWorkCards";
import MeetTheTeam from "@/components/MeetTheTeam";
import WhoWeHelp from "@/components/WhoWeHelp";
import WhyChooseUs from "@/components/WhyChooseUs";
import FounderNote from "@/components/FounderNote";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About SyntaxHubIT | Founder-Led Product Engineering Company",
  description:
    "Learn about SyntaxHubIT, a founder-led product engineering company building custom software, AI-powered solutions, and modern applications for startups, growing businesses, and software companies.",
};

const whyReasons = [
  "Founder-led Delivery",
  "Documentation Included",
  "Source Code Ownership",
  "Long-Term Support",
  "Direct Engineer Access",
  "Engineering Standards",
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 py-20">
        <Reveal>
          <div className="font-mono text-[12px] uppercase tracking-widest text-blue">About</div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">
            About SyntaxHubIT
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">
            SyntaxHubIT is a founder-led product engineering company based in
            Bangladesh.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            We started SyntaxHubIT after working on production software projects
            and seeing how many businesses struggle with software that becomes
            difficult to maintain, expensive to extend, or disconnected from how their
            teams actually work.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            Our goal is simple: build software that&apos;s reliable today and
            maintainable years from now.
          </p>
        </Reveal>
      </section>

      <FounderSection />

      <EngineeringPrinciples />

      <HowWeWorkCards />

      <MeetTheTeam />

      <WhoWeHelp />

      <WhyChooseUs
        eyebrow="Why SyntaxHubIT"
        heading="Why companies work with SyntaxHubIT."
        reasons={whyReasons}
      />

      <FounderNote />

      <CtaBand
        heading="Looking for a long-term engineering partner?"
        cta="Let's Discuss Your Project"
        href="/start-a-project"
      />
    </>
  );
}
