import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-dark-band">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(600px circle at 85% 10%, rgba(255,106,26,0.18), transparent 60%), radial-gradient(500px circle at 10% 90%, rgba(255,106,26,0.10), transparent 60%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.1fr_1fr] md:items-center md:py-32">
        <div className="fade-up">
          <div className="card-dark inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-dark-band-ink-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-blue" />
            Available for new builds
          </div>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-dark-band-ink md:text-5xl lg:text-6xl">
            We build the system behind your web, mobile, and AI product —
            <span className="text-blue"> not just one piece of it.</span>
          </h1>
          <p className="mt-6 max-w-md text-base text-dark-band-ink-soft">
            One team, one architecture, three surfaces: website, Android/iOS app,
            and the software that ties them together — including where AI
            actually earns its place.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="btn-primary px-6 py-3 font-mono text-[13px] uppercase tracking-wide"
            >
              Start a Project
            </Link>
            <Link
              href="/work"
              className="btn-outline-dark px-6 py-3 font-mono text-[13px] uppercase tracking-wide"
            >
              View Work
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <Stat value="2" label="Systems shipped & deployed" />
            <Stat value="4-in-1" label="Web, mobile, software & AI — one team" />
            <Stat value="Direct" label="Access to the engineer building it" />
          </div>
        </div>

        <SchematicDiagram />
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-extrabold text-dark-band-ink md:text-3xl">
        {value}
      </div>
      <div className="mt-1 font-mono text-[11px] uppercase tracking-wide text-dark-band-ink-soft">
        {label}
      </div>
    </div>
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
      <path d="M110 90 L240 190" stroke="#FF6A1A" strokeWidth="2" fill="none" className="draw-line" />
      <path
        d="M370 90 L240 190"
        stroke="#FF6A1A"
        strokeWidth="2"
        fill="none"
        className="draw-line"
        style={{ animationDelay: "0.15s" }}
      />
      <path
        d="M110 290 L240 190"
        stroke="#FF6A1A"
        strokeWidth="2"
        fill="none"
        className="draw-line"
        style={{ animationDelay: "0.3s" }}
      />
      <path
        d="M240 190 L240 340"
        stroke="#FFB020"
        strokeWidth="2"
        fill="none"
        className="draw-line"
        style={{ animationDelay: "0.45s" }}
      />

      <ModuleNode x={110} y={90} label="MODULE" name="WEB" />
      <ModuleNode x={370} y={90} label="MODULE" name="MOBILE" />
      <ModuleNode x={110} y={290} label="MODULE" name="AI / SOFTWARE" />

      <g transform="translate(240,190)">
        <rect x="-58" y="-24" width="116" height="48" rx="8" fill="#FF6A1A" stroke="#FF6A1A" strokeWidth="1.5" />
        <text x="0" y="-3" textAnchor="middle" fontFamily="var(--font-body)" fontSize="9" fill="#FFFFFF" letterSpacing="1">
          DEPLOYED
        </text>
        <text x="0" y="13" textAnchor="middle" fontFamily="var(--font-display)" fontSize="13" fill="#FFFFFF" fontWeight="700">
          Your system
        </text>
      </g>

      <g transform="translate(240,340)">
        <circle r="6" fill="#FFB020" />
        <text x="16" y="4" fontFamily="var(--font-body)" fontSize="10" fill="#F5F6F9" opacity="0.7">
          users
        </text>
      </g>
    </svg>
  );
}

function ModuleNode({ x, y, label, name }: { x: number; y: number; label: string; name: string }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x="-60" y="-26" width="120" height="52" rx="8" fill="#121A30" stroke="rgba(255,255,255,0.14)" />
      <text x="0" y="-6" textAnchor="middle" fontFamily="var(--font-body)" fontSize="8" fill="#FF6A1A" letterSpacing="1.5">
        {label}
      </text>
      <text x="0" y="12" textAnchor="middle" fontFamily="var(--font-body)" fontSize="12" fill="#F5F6F9" letterSpacing="0.5">
        {name}
      </text>
    </g>
  );
}
