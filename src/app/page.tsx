import Link from "next/link";

const FESTIVAL_STATS = [
  { label: "Competitions", value: "40+" },
  { label: "Workshops", value: "15+" },
  { label: "Festival Days", value: "04" },
  { label: "Tech Domains", value: "06" },
] as const;

const DOMAINS = [
  {
    code: "01",
    title: "Autonomous Systems",
    description:
      "Swarm robotics, bipedal kinematics, and real-time edge SLAM navigation challenges.",
  },
  {
    code: "02",
    title: "Applied AI & Compute",
    description:
      "Multi-agent architectures, hardware-accelerated inference, and synthetic reasoning.",
  },
  {
    code: "03",
    title: "Aerospace & Propulsion",
    description:
      "High-altitude UAVs, flight telemetry systems, and micro-satellite payload design.",
  },
  {
    code: "04",
    title: "Cyber & Quantum Lab",
    description:
      "Capture-the-flag arenas, post-quantum cryptography, and hardware security audits.",
  },
] as const;

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-28">
          {/* Hero Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-xs tracking-widest text-cyan-300 uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
              <span>Edition 2026 // Systems Online</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[3.75rem] lg:leading-[1.06]">
              Architect the{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                Next Frontier
              </span>{" "}
              of Technology
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Welcome to <span className="font-semibold text-white">TECHKRITI &apos;26</span> —
              four days of high-voltage engineering battles, autonomous robotics,
              aerospace showcases, and deep-dive technical workshops built for
              builders and researchers.
            </p>

            {/* Primary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/workshops"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-semibold tracking-wide text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.35)] transition hover:bg-cyan-300 hover:shadow-[0_0_36px_rgba(34,211,238,0.5)]"
              >
                <span>Explore Workshops</span>
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10H16M16 10L11 5M16 10L11 15"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              <a
                href="#domains"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium tracking-wide text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/[0.07] hover:text-white"
              >
                <span>Festival Tracks</span>
              </a>
            </div>

            {/* Telemetry Stats */}
            <dl className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
              {FESTIVAL_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-mono text-[11px] tracking-widest text-slate-400 uppercase">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Futuristic HUD Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/12 bg-[#0b1020]/80 p-6 shadow-[0_20px_70px_rgba(2,6,23,0.8)] backdrop-blur-xl">
              {/* Corner brackets */}
              <span className="pointer-events-none absolute -top-px -left-px h-5 w-5 rounded-tl-2xl border-t-2 border-l-2 border-cyan-400/70" />
              <span className="pointer-events-none absolute -right-px -bottom-px h-5 w-5 rounded-br-2xl border-r-2 border-b-2 border-indigo-400/70" />

              <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs text-slate-400">
                <span className="text-cyan-300">FESTIVAL_TELEMETRY // V2.6</span>
                <span className="rounded bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-300">
                  ACTIVE
                </span>
              </div>

              {/* Orbital SVG Graphic */}
              <div className="relative my-6 flex items-center justify-center py-4">
                <div className="absolute h-44 w-44 rounded-full bg-cyan-400/10 blur-2xl" />
                <svg
                  viewBox="0 0 220 220"
                  fill="none"
                  className="relative h-48 w-48"
                  aria-hidden="true"
                >
                  <circle
                    cx="110"
                    cy="110"
                    r="88"
                    stroke="rgba(34,211,238,0.22)"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="64"
                    stroke="rgba(129,140,248,0.35)"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    cx="110"
                    cy="110"
                    rx="96"
                    ry="34"
                    transform="rotate(-24 110 110)"
                    stroke="rgba(34,211,238,0.55)"
                    strokeWidth="1.3"
                  />
                  <ellipse
                    cx="110"
                    cy="110"
                    rx="96"
                    ry="34"
                    transform="rotate(32 110 110)"
                    stroke="rgba(168,85,247,0.45)"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="110"
                    cy="110"
                    r="18"
                    fill="rgba(34,211,238,0.16)"
                    stroke="#22d3ee"
                    strokeWidth="1.6"
                  />
                  <circle cx="110" cy="110" r="5" fill="#22d3ee" />
                  <circle cx="192" cy="74" r="3.5" fill="#34d399" />
                  <circle cx="38" cy="144" r="3.5" fill="#818cf8" />
                </svg>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-4 font-mono text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="text-slate-400">PRIMARY_TRACKS</span>
                  <span>AI • ROBOTICS • AERO</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span className="text-slate-400">WORKSHOP_PORTAL</span>
                  <Link
                    href="/workshops"
                    className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 transition hover:text-cyan-200"
                  >
                    /workshops →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Festival Domains Preview */}
      <section id="domains" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
              {"// Core Pillars"}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Engineered Across Four Frontiers
            </h2>
          </div>
          <Link
            href="/workshops"
            className="font-mono text-xs tracking-wider text-slate-300 transition hover:text-cyan-300"
          >
            VIEW WORKSHOP SCHEDULE →
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DOMAINS.map((domain) => (
            <div
              key={domain.code}
              className="group rounded-xl border border-white/10 bg-white/[0.025] p-5 transition duration-300 hover:border-cyan-400/35 hover:bg-white/[0.045]"
            >
              <span className="font-mono text-xs text-cyan-400/80">
                [{domain.code}]
              </span>
              <h3 className="mt-3 text-base font-semibold text-white transition-colors group-hover:text-cyan-200">
                {domain.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {domain.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
