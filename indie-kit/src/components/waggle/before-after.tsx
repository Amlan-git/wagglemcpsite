import { Reveal } from "./reveal";

const ROWS: { before: string; after: string }[] = [
  {
    before: "Paste project context into every new chat.",
    after: "Agent retrieves the relevant memory automatically.",
  },
  {
    before: "Chat history is trapped inside one session.",
    after: "Memory persists across sessions and tools.",
  },
  {
    before: "Flat notes and stale summary files.",
    after: "Typed graph of decisions, reasons, and updates.",
  },
  {
    before: "Changed requirements get lost.",
    after: "Updates and contradictions stay explicit.",
  },
  {
    before: "Context window bloats with every recap.",
    after: "Compact, token-budgeted recall packs.",
  },
  {
    before: "The agent knows what was said.",
    after: "The agent understands what changed, and why.",
  },
];

export function WaggleBeforeAfter() {
  return (
    <section
      id="section-02"
      className="relative isolate overflow-hidden bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
    >
      {/* Mood blobs — cool sky leans into the "With Waggle" column,
          emerald floor-left grounds the comparison, soft amber on day
          theme adds warmth. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_85%_45%,rgba(56,189,248,0.13),transparent_60%)] dark:bg-[radial-gradient(ellipse_55%_60%_at_85%_45%,rgba(56,189,248,0.08),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_50%_at_30%_85%,rgba(52,211,153,0.10),transparent_60%)] dark:bg-[radial-gradient(ellipse_45%_50%_at_30%_85%,rgba(52,211,153,0.05),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_40%_45%_at_15%_15%,rgba(251,191,36,0.08),transparent_60%)] dark:hidden"
      />
      <div className="w-full px-6 py-28 sm:px-10 lg:px-14 lg:py-36 xl:px-16 2xl:px-20">
        {/* Section number + heading */}
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.8fr)] lg:gap-20 2xl:gap-24">
          <Reveal className="lg:sticky lg:top-24 lg:self-start">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-500">
              02 — In practice
            </div>
            <h2 className="mt-5 text-balance text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-zinc-950 sm:text-4xl dark:text-zinc-50">
              The difference isn&apos;t a longer prompt.
            </h2>
            <p className="mt-5 max-w-md text-base leading-[1.6] text-zinc-600 dark:text-zinc-400">
              It&apos;s an agent that actually understands the project
              it&apos;s working inside — across every session, on every
              machine.
            </p>
          </Reveal>

          <div>
            {/* Column labels */}
            <Reveal
              delay={0.1}
              className="hidden grid-cols-2 gap-x-10 border-b border-zinc-200 pb-4 sm:grid dark:border-zinc-900"
            >
              <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-600">
                Without Waggle
              </div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">
                With Waggle
              </div>
            </Reveal>

            {/* Rows */}
            <ul>
              {ROWS.map((row, i) => (
                <Reveal
                  as="li"
                  key={row.after}
                  delay={0.15 + i * 0.05}
                  className="grid grid-cols-1 gap-y-2 border-b border-zinc-200 py-7 sm:grid-cols-2 sm:gap-x-10 dark:border-zinc-900"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-zinc-300 dark:text-zinc-700">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[15.5px] leading-[1.55] text-zinc-500 line-through decoration-zinc-300 decoration-1 dark:decoration-zinc-800">
                      {row.before}
                    </p>
                  </div>
                  <div className="flex items-baseline gap-4 sm:pl-0">
                    <span className="font-mono text-[11px] text-zinc-300 sm:hidden dark:text-zinc-700">
                      →
                    </span>
                    <p className="text-[15.5px] leading-[1.55] text-zinc-900 dark:text-zinc-100">
                      {row.after}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WaggleBeforeAfter;
