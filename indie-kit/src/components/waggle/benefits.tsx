import { Reveal } from "./reveal";

const BENEFITS: { title: string; body: string }[] = [
  {
    title: "Local-first by default",
    body: "Decisions, reasoning, and code context stay on the machine that wrote them. No data crosses the network unless you explicitly export it.",
  },
  {
    title: "No account, no recurring bill",
    body: "pipx install is the whole setup. SQLite ships with Python. Nothing to expense, no plan to upgrade, no usage cap.",
  },
  {
    title: "Microsecond retrieval",
    body: "Cloud memory layers add a 50–500 ms network round-trip to every recall. Waggle reads from a local file — recall completes before the agent notices.",
  },
  {
    title: "Your memory is a file",
    body: "Export the whole graph as a portable .abhi checkpoint. Hand it off, version it, archive it, move it between machines. No vendor lock-in by design.",
  },
];

const COMPARISON: { dimension: string; cloud: string; waggle: string }[] = [
  {
    dimension: "Where memory lives",
    cloud: "Vendor servers",
    waggle: "Your machine · SQLite on disk",
  },
  {
    dimension: "Setup",
    cloud: "Account · API key · billing",
    waggle: "pipx install waggle-mcp",
  },
  {
    dimension: "Pricing model",
    cloud: "Recurring · per-call or per-seat",
    waggle: "Free · ships with Python",
  },
  {
    dimension: "Works offline",
    cloud: "Network required",
    waggle: "Yes — on a plane, in a tunnel",
  },
  {
    dimension: "Recall latency",
    cloud: "50–500 ms over the network",
    waggle: "Microseconds · local file read",
  },
  {
    dimension: "Portability",
    cloud: "Locked to vendor store",
    waggle: ".abhi checkpoint you own and export",
  },
];

export function WaggleBenefits() {
  return (
    <section
      id="section-03"
      className="relative isolate overflow-hidden bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
    >
      {/* Mood blobs — warm emerald grounds "yours", amber for warmth,
          sky upper-right balances on day theme. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_20%_25%,rgba(52,211,153,0.16),transparent_55%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_20%_25%,rgba(52,211,153,0.09),transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_45%_at_50%_80%,rgba(251,191,36,0.12),transparent_60%)] dark:bg-[radial-gradient(ellipse_50%_45%_at_50%_80%,rgba(251,191,36,0.05),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_45%_at_85%_15%,rgba(125,211,252,0.10),transparent_60%)] dark:hidden"
      />
      <div className="w-full px-6 py-28 sm:px-10 lg:px-14 lg:py-36 xl:px-16 2xl:px-20">
        {/* Top block — heading + benefit cards */}
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.8fr)] lg:gap-20 2xl:gap-24">
          <Reveal className="lg:sticky lg:top-24 lg:self-start">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-500">
              03 — Local-first by design
            </div>
            <h2 className="mt-5 text-balance text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-zinc-950 sm:text-4xl dark:text-zinc-50">
              Memory that lives where your code does.
            </h2>
            <p className="mt-5 max-w-md text-base leading-[1.6] text-zinc-600 dark:text-zinc-400">
              Most AI memory tools route your project history through a cloud
              service. Waggle keeps it local — SQLite on disk, queryable in
              microseconds, portable as a file you own.
            </p>
          </Reveal>

          <div className="grid gap-y-10 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-12">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={0.1 + i * 0.08}>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-600">
                  0{i + 1} / 04
                </div>
                <h3 className="mt-3 text-[17px] font-medium leading-snug tracking-[-0.01em] text-zinc-950 dark:text-zinc-50">
                  {b.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {b.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Comparison table */}
        <div className="mt-24 lg:mt-32">
          <Reveal>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-500">
              How it compares
            </div>
            <h3 className="mt-4 text-balance text-2xl font-medium leading-[1.1] tracking-[-0.02em] text-zinc-950 sm:text-3xl dark:text-zinc-50">
              Cloud memory layers vs. Waggle.
            </h3>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              The same six dimensions every team eventually ends up evaluating —
              in the order they typically come up.
            </p>
          </Reveal>

          {/* Header row — desktop only */}
          <div className="mt-12 hidden border-t border-zinc-200 sm:block dark:border-zinc-900">
            <div className="grid grid-cols-[200px_1fr_1fr] gap-x-8 border-b border-zinc-200 py-4 font-mono text-[10.5px] uppercase tracking-[0.22em] lg:grid-cols-[240px_1fr_1fr] dark:border-zinc-900">
              <div className="text-zinc-300 dark:text-zinc-700">Dimension</div>
              <div className="text-zinc-400 dark:text-zinc-600">Cloud memory layers</div>
              <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                <span className="size-1 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                Waggle
              </div>
            </div>
          </div>

          {/* Mobile heading separator */}
          <div className="mt-10 border-t border-zinc-200 sm:hidden dark:border-zinc-900" />

          {/* Rows */}
          <ul className="divide-y divide-zinc-200 dark:divide-zinc-900">
            {COMPARISON.map(({ dimension, cloud, waggle }, i) => (
              <Reveal
                as="li"
                key={dimension}
                delay={0.05 + i * 0.04}
                className="grid grid-cols-1 gap-y-2 py-6 sm:grid-cols-[200px_1fr_1fr] sm:items-start sm:gap-x-8 sm:gap-y-0 sm:py-5 lg:grid-cols-[240px_1fr_1fr]"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  {dimension}
                </div>
                <div className="flex items-start gap-3 text-[14.5px] leading-relaxed text-zinc-500">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-zinc-300 sm:hidden dark:text-zinc-700">
                    Cloud
                  </span>
                  <span>{cloud}</span>
                </div>
                <div className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-zinc-900 dark:text-zinc-100">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-emerald-700 sm:hidden dark:text-emerald-400/80">
                    Waggle
                  </span>
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-emerald-500 sm:mt-[0.6rem] dark:bg-emerald-400" />
                  <span>{waggle}</span>
                </div>
              </Reveal>
            ))}
          </ul>

          {/* Closing line */}
          <Reveal delay={0.1}>
            <p className="mt-12 max-w-2xl text-[13px] leading-relaxed text-zinc-500">
              Cloud memory layers earn their keep when memory has to be shared
              across teams and machines at scale. Waggle is the opposite trade:
              built for the individual developer who wants the simplest possible
              answer to &ldquo;where does my agent&apos;s memory live?&rdquo;
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default WaggleBenefits;
