import Reveal from "@/components/Reveal";

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
};

/**
 * Not wired into any page yet — there's no real testimonial content.
 * Ready to use once there is: import it, pass real testimonials as props,
 * and mount it in page.tsx. Renders nothing if the array is empty so it's
 * safe to leave imported-but-unused without a visual gap.
 */
export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="mb-12 max-w-lg">
          <div className="font-mono text-[11px] uppercase tracking-widest text-blue">
            What clients say
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink">
            Straight from the people we&apos;ve built for.
          </h2>
        </div>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.author} delay={i * 0.08}>
            <div className="card h-full p-6">
              <p className="text-sm leading-relaxed text-ink-soft">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-4 font-display text-sm font-semibold text-ink">{t.author}</div>
              <div className="font-mono text-[11px] text-ink-soft">
                {t.role}, {t.company}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
