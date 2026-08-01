import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-navy text-paper">
      <div className="blueprint-grid absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.1fr_1fr] md:items-center md:py-32">
        <div className="fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-paper/15 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-paper/60">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            Available for new builds
          </div>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
            We build the system behind your web, mobile, and AI product —
            <span className="text-blue-soft"> not just one piece of it.</span>
          </h1>
          <p className="mt-6 max-w-md text-base text-paper/65">
            One team, one architecture, three surfaces: website, Android/iOS app,
            and the software that ties them together — including where AI
            actually earns its place.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-blue px-6 py-3 font-mono text-[13px] uppercase tracking-wide text-white transition hover:bg-blue-soft hover:text-ink"
            >
              Start a project
            </Link>
            <Link
              href="/work"
              className="rounded-full border border-paper/25 px-6 py-3 font-mono text-[13px] uppercase tracking-wide text-paper transition hover:border-paper/60"
            >
              See our work
            </Link>
          </div>
        </div>

        <SchematicDiagram />
      </div>
    </section>
  );
}

function SchematicDiagram() {
  return (
    <svg
      viewBox="0 0 480 380"
      className="w-full max-w-md justify-self-center md:justify-self-end"
      role="img"
      aria-label="Diagram showing web, mobile, and software modules wired into a single deployed system"
    >
      {/* connecting lines */}
      <path
        d="M110 90 L240 190"
        stroke="#2B5FE2"
        strokeWidth="2"
        fill="none"
        className="draw-line"
      />
      <path
        d="M370 90 L240 190"
        stroke="#2B5FE2"
        strokeWidth="2"
        fill="none"
        className="draw-line"
        style={{ animationDelay: "0.15s" }}
      />
      <path
        d="M110 290 L240 190"
        stroke="#2B5FE2"
        strokeWidth="2"
        fill="none"
        className="draw-line"
        style={{ animationDelay: "0.3s" }}
      />
      <path
        d="M240 190 L240 340"
        stroke="#E8A33D"
        strokeWidth="2"
        fill="none"
        className="draw-line"
        style={{ animationDelay: "0.45s" }}
      />

      {/* module nodes */}
      <ModuleNode x={110} y={90} label="MODULE" name="WEB" />
      <ModuleNode x={370} y={90} label="MODULE" name="MOBILE" />
      <ModuleNode x={110} y={290} label="MODULE" name="AI / SOFTWARE" />

      {/* central node */}
      <g transform="translate(240,190)">
        <rect x="-58" y="-24" width="116" height="48" rx="8" fill="#0E1526" stroke="#E8A33D" strokeWidth="1.5" />
        <text x="0" y="-3" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill="#E8A33D" letterSpacing="1">
          DEPLOYED
        </text>
        <text x="0" y="13" textAnchor="middle" fontFamily="var(--font-display)" fontSize="13" fill="#EDF0F4" fontWeight="600">
          Your system
        </text>
      </g>

      {/* output node */}
      <g transform="translate(240,340)">
        <circle r="6" fill="#E8A33D" />
        <text x="16" y="4" fontFamily="var(--font-mono)" fontSize="10" fill="#EDF0F4" opacity="0.7">
          users
        </text>
      </g>
    </svg>
  );
}

function ModuleNode({ x, y, label, name }: { x: number; y: number; label: string; name: string }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x="-60" y="-26" width="120" height="52" rx="8" fill="#12192E" stroke="rgba(180,196,224,0.3)" />
      <text x="0" y="-6" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="#2B5FE2" letterSpacing="1.5">
        {label}
      </text>
      <text x="0" y="12" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="12" fill="#EDF0F4" letterSpacing="0.5">
        {name}
      </text>
    </g>
  );
}
