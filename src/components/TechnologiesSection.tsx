import { techIcons } from "@/lib/techIcons";
import Reveal from "@/components/Reveal";

const technologies = [
  "Spring Boot",
  "React",
  "Next.js",
  "Flutter",
  "React Native",
  "Python",
  "Docker",
  "AWS",
  "PostgreSQL",
  "OpenAI",
  "Claude",
  "Gemini",
];

export default function TechnologiesSection({ condensed = false }: { condensed?: boolean }) {
  if (condensed) {
    return (
      <section className="bg-white py-10">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-zinc-200 py-6">
              <span className="font-mono text-[12px] uppercase tracking-widest text-zinc-500">
                Technologies
              </span>
              {technologies.map((t) => {
                const Icon = techIcons[t];
                return (
                  <span key={t} className="inline-flex items-center gap-1.5 text-zinc-600">
                    {Icon && <Icon className="h-4 w-4" />}
                    <span className="font-mono text-sm">{t}</span>
                  </span>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section id="technologies" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="text-center font-mono text-[12px] uppercase tracking-widest text-blue">
            Technologies
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {technologies.map((t, i) => {
            const Icon = techIcons[t];
            return (
              <Reveal key={t} delay={i * 0.03}>
                <div className="flex flex-col items-center gap-2 rounded-xl border border-zinc-200 px-3 py-5 text-center transition-colors duration-300 hover:border-[#2563EB]/40">
                  {Icon && <Icon className="h-6 w-6 text-zinc-700" />}
                  <span className="font-mono text-sm text-zinc-600">{t}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
