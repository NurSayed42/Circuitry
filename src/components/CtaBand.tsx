import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function CtaBand({
  heading,
  cta = "Start a Project",
}: {
  heading: string;
  cta?: string;
}) {
  return (
    <section className="border-t border-line bg-paper py-14">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 text-center">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
          {heading}
        </h2>
        <Link
          href="/contact"
          className="btn-primary px-7 py-3 font-mono text-[13px] uppercase tracking-wide transition hover:opacity-90"
        >
          {cta}
        </Link>
      </Reveal>
    </section>
  );
}
