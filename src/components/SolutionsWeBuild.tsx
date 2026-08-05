import {
  BarChart3,
  Bot,
  Boxes,
  Building2,
  CalendarCheck,
  FileStack,
  LayoutDashboard,
  Users,
} from "lucide-react";
import Reveal from "@/components/Reveal";

const solutions = [
  { label: "ERP", icon: Building2 },
  { label: "CRM", icon: Users },
  { label: "Customer Portal", icon: LayoutDashboard },
  { label: "Booking", icon: CalendarCheck },
  { label: "Inventory", icon: Boxes },
  { label: "AI Assistant", icon: Bot },
  { label: "Dashboard", icon: BarChart3 },
  { label: "Document Automation", icon: FileStack },
];

export default function SolutionsWeBuild() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-xl">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
              Solutions We Build
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
              Solutions built for how your business actually runs.
            </h2>
            <p className="mt-4 text-zinc-600">
              Whatever system your team needs — internal tool or customer-facing
              platform — chances are we&apos;ve already built something like it.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {solutions.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.04}>
              <div className="flex h-full items-center gap-3 rounded-xl border border-zinc-200 px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-soft text-blue">
                  <s.icon className="h-4.5 w-4.5" strokeWidth={1.7} />
                </span>
                <span className="font-display text-sm font-semibold text-zinc-900">
                  {s.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
