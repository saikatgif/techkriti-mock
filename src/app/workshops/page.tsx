import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Workshops",
  description:
    "Hands-on technical workshops at TECHKRITI '26. Full lineup and registration schedule coming soon.",
};

const UPCOMING_TRACKS = [
  {
    id: "WS-01",
    title: "Autonomous Robotics & ROS 2",
    track: "Robotics",
    status: "TBA // 2026",
  },
  {
    id: "WS-02",
    title: "Applied LLM & Agentic Systems",
    track: "Artificial Intelligence",
    status: "TBA // 2026",
  },
  {
    id: "WS-03",
    title: "UAV Avionics & Flight Control",
    track: "Aerospace",
    status: "TBA // 2026",
  },
  {
    id: "WS-04",
    title: "Offensive Security & Exploit Lab",
    track: "Cybersecurity",
    status: "TBA // 2026",
  },
] as const;

export default function WorkshopsPage() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      {/* Page Header */}
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs tracking-widest text-indigo-300 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
          <span>{"// Workshops_Directory"}</span>
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Hands-On Workshops
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
          Deep-dive technical sessions led by industry engineers and researchers.
          The 2026 workshop curriculum and seat registrations are currently being
          finalized.
        </p>
      </div>

      {/* Clean Placeholder Status Banner */}
      <div className="mt-10 rounded-2xl border border-dashed border-cyan-400/30 bg-[#0b1020]/70 p-6 backdrop-blur-md sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
              STATUS // LINEUP_INCOMING
            </p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              Workshop Registrations Opening Soon
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-slate-400">
              This is a placeholder view for the TECHKRITI &apos;26 Workshops
              catalog. Detailed syllabi, hardware kit info, and slot timings
              will appear here once published.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-medium text-slate-100 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200"
          >
            <span>← Back to Home</span>
          </Link>
        </div>
      </div>

      {/* Teaser Placeholder Cards */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {UPCOMING_TRACKS.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5"
          >
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-slate-400">{item.id}</span>
              <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-cyan-300">
                {item.status}
              </span>
            </div>

            <div className="mt-4">
              <p className="font-mono text-[11px] tracking-wider text-indigo-300 uppercase">
                {item.track}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
