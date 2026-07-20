"use client";

import { Fragment, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";

type CodeLine = { line: string; tone?: "prompt" | "ok" | "muted" };

type Stage = {
  number: string;
  label: string;
  title: string;
  body: string;
  code: CodeLine[];
  meta: { label: string; value: string }[];
};

const STAGES: Stage[] = [
  {
    number: "01",
    label: "Observe",
    title: "Capture durable turns as typed memory.",
    body: "After a turn with a decision, preference, or correction, the agent calls observe_conversation(). The verbatim transcript is stored first, then a typed graph is extracted on top of it — Decision, Reason, Depends_on, Update, Contradicts — with edges inferred automatically.",
    code: [
      { line: 'agent.callTool("observe_conversation", { ... })', tone: "prompt" },
      { line: "" },
      { line: "→ turn_id            tn_8c4f9a", tone: "muted" },
      { line: "✓ verbatim_stored    true", tone: "ok" },
      {
        line: "✓ nodes_extracted    4   Decision · Reason · Depends_on · Update",
        tone: "ok",
      },
      {
        line: "✓ edges_inferred     6   because · requires · extends · related_to · ...",
        tone: "ok",
      },
    ],
    meta: [
      {
        label: "Tools",
        value: "observe_conversation · store_node · store_edge",
      },
      {
        label: "Edges",
        value: "relates_to · contradicts · depends_on · updates · derived_from",
      },
    ],
  },
  {
    number: "02",
    label: "Persist",
    title: "Append-only graph. Never overwrite.",
    body: "Nodes and edges live in SQLite at ~/.waggle/waggle.db by default — Neo4j is one env var away. Updates and contradictions create new nodes linked to the old ones; the original positions stay queryable. Temporal bounds let you query the graph at any point in time.",
    code: [
      { line: "~/.waggle/waggle.db", tone: "prompt" },
      { line: "" },
      { line: "→ 238 nodes · 412 edges", tone: "muted" },
      { line: "→ embeddings    all-MiniLM-L6-v2", tone: "muted" },
      { line: "→ dedup         cosine ≥ 0.88", tone: "muted" },
      {
        line: "→ temporal      valid_from / valid_to · as_of queries",
        tone: "muted",
      },
      {
        line: "✓ append-only — Contradicts edges preserve prior positions",
        tone: "ok",
      },
    ],
    meta: [
      {
        label: "Backends",
        value: "SQLite (default) · Neo4j (WAGGLE_BACKEND=neo4j)",
      },
      {
        label: "Tuning",
        value: "WAGGLE_DB_PATH · WAGGLE_MODEL · WAGGLE_DEDUP_THRESHOLD",
      },
    ],
  },
  {
    number: "03",
    label: "Recall",
    title: "Recursive context assembly under budget.",
    body: "On a fresh chat, the agent calls build_context(). The recursive controller decomposes the query into subqueries, retrieves across graph + vector + BM25, expands through typed edges, resolves update chains and contradictions, ranks high-signal nodes, and compresses the result into a token-budgeted brief.",
    code: [
      { line: 'agent.callTool("build_context", {', tone: "prompt" },
      { line: '  query:        "Continue from where we left off",', tone: "prompt" },
      { line: '  project:      "waggle-mcp",', tone: "prompt" },
      { line: "  token_budget: 1000,", tone: "prompt" },
      { line: "  depth:        2", tone: "prompt" },
      { line: "})", tone: "prompt" },
      { line: "" },
      {
        line: "→ decompose → retrieve → expand → resolve → rank → compress",
        tone: "muted",
      },
      {
        line: "✓ context brief     972 / 1000 tokens · 11 nodes · 4 edges",
        tone: "ok",
      },
    ],
    meta: [
      {
        label: "Pipeline",
        value: "RecursiveContextController · alias: recursive_context",
      },
      {
        label: "Defaults",
        value: "budget 1200 tok · depth 2 · max 6 subqueries",
      },
    ],
  },
];

export function WaggleHowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      Math.floor(latest * STAGES.length),
      STAGES.length - 1
    );
    setActiveIdx((prev) => (prev === idx ? prev : idx));
  });

  return (
    <section
      id="section-04"
      className="relative isolate bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
    >
      {/* Mood blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_50%_at_85%_20%,rgba(56,189,248,0.08),transparent_60%)] dark:bg-[radial-gradient(ellipse_55%_50%_at_85%_20%,rgba(56,189,248,0.10),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_45%_at_15%_85%,rgba(52,211,153,0.06),transparent_60%)] dark:bg-[radial-gradient(ellipse_50%_45%_at_15%_85%,rgba(52,211,153,0.07),transparent_60%)]"
      />

      {/* Mobile presents the stages directly; larger screens use the pinned scroll story. */}
      <div className="w-full px-6 py-20 sm:px-10 lg:hidden">
        <HowItWorksHeader />
        <div className="mt-8 space-y-5">
          {STAGES.map((stage) => (
            <StageCard key={stage.number} stage={stage} />
          ))}
        </div>
      </div>

      {/* Outer scroll container — N viewport heights tall */}
      <div
        ref={containerRef}
        className="relative hidden lg:block"
        style={{ height: `${STAGES.length * 100}vh` }}
      >
        {/* Sticky inner — pins the viewport-centered content */}
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="w-full px-6 py-10 sm:px-10 lg:px-14 lg:py-14 xl:px-16 2xl:px-20">
            <HowItWorksHeader />

            {/* Progress bar */}
            <ProgressBar activeIdx={activeIdx} />

            {/* Stage cards — grid overlap so they share one cell */}
            <div className="mx-auto mt-8 grid w-full max-w-4xl lg:mt-10">
              {STAGES.map((stage, i) => {
                const isShown = i === activeIdx;
                return (
                  <motion.div
                    key={stage.number}
                    initial={false}
                    animate={{
                      opacity: isShown ? 1 : 0,
                      y: isShown ? 0 : 12,
                      scale: isShown ? 1 : 0.985,
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{ gridArea: "1 / 1" }}
                    aria-hidden={!isShown}
                    className={isShown ? "" : "pointer-events-none"}
                  >
                    <StageCard stage={stage} />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksHeader() {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-500">
        04 — How it works
      </div>
      <h2 className="mt-4 text-balance text-3xl font-medium leading-[1.06] tracking-[-0.025em] text-zinc-950 sm:text-4xl lg:text-[44px] dark:text-zinc-50">
        The mechanism, from observe to recall.
      </h2>
      <p className="mt-4 mx-auto max-w-xl text-[15px] leading-[1.6] text-zinc-600 dark:text-zinc-400">
        Scroll to walk the actual MCP pipeline — observe, persist, recall — one
        stage at a time.
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Progress bar — dots + connectors that darken with progress
// ─────────────────────────────────────────────────────────────────

function ProgressBar({ activeIdx }: { activeIdx: number }) {
  return (
    <div className="mx-auto mt-8 flex max-w-xl items-start gap-2 px-4 sm:mt-10 sm:gap-3">
      {STAGES.map((stage, i) => {
        const isActive = i === activeIdx;
        const isPast = i < activeIdx;
        return (
          <Fragment key={stage.number}>
            <div className="flex shrink-0 flex-col items-center gap-2">
              <div
                className={`relative flex size-7 items-center justify-center rounded-full font-mono text-[10px] uppercase tracking-wider transition-colors duration-500 ${
                  isActive
                    ? "bg-emerald-500 text-zinc-50 ring-4 ring-emerald-500/15 dark:bg-emerald-400 dark:text-zinc-950 dark:ring-emerald-400/15"
                    : isPast
                      ? "bg-zinc-800 text-zinc-50 dark:bg-zinc-200 dark:text-zinc-950"
                      : "bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-600"
                }`}
              >
                {stage.number}
              </div>
              <span
                className={`font-mono text-[9.5px] uppercase tracking-[0.2em] transition-colors duration-500 sm:text-[10.5px] ${
                  isActive
                    ? "text-zinc-900 dark:text-zinc-100"
                    : isPast
                      ? "text-zinc-500 dark:text-zinc-400"
                      : "text-zinc-400 dark:text-zinc-600"
                }`}
              >
                {stage.label}
              </span>
            </div>
            {i < STAGES.length - 1 && (
              <div
                className={`mt-3.5 h-px flex-1 transition-colors duration-500 ${
                  i < activeIdx
                    ? "bg-emerald-500 dark:bg-emerald-400"
                    : "bg-zinc-200 dark:bg-zinc-800"
                }`}
              />
            )}
          </Fragment>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Stage card
// ─────────────────────────────────────────────────────────────────

function StageCard({ stage }: { stage: Stage }) {
  return (
    <article className="overflow-hidden rounded-xl border border-zinc-200 bg-white/80 shadow-lg shadow-zinc-900/5 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/50 dark:shadow-black/20">
      <header className="flex items-center gap-3 border-b border-zinc-200 px-5 py-3 sm:px-7 dark:border-zinc-800">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-600">
          Stage
        </span>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-700 dark:text-zinc-300">
          {stage.number}
        </span>
        <span className="size-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-400/90">
          {stage.label}
        </span>
      </header>

      <div className="grid gap-6 px-5 py-5 sm:px-7 sm:py-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
        {/* Prose */}
        <div>
          <h3 className="text-balance text-[19px] font-medium leading-snug tracking-[-0.015em] text-zinc-950 sm:text-[21px] dark:text-zinc-50">
            {stage.title}
          </h3>
          <p className="mt-3 text-[13.5px] leading-[1.6] text-zinc-600 dark:text-zinc-400">
            {stage.body}
          </p>

          <dl className="mt-4 grid gap-y-1.5">
            {stage.meta.map((m) => (
              <div
                key={m.label}
                className="grid grid-cols-[80px_1fr] items-baseline gap-3 sm:grid-cols-[95px_1fr]"
              >
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
                  {m.label}
                </dt>
                <dd className="font-mono text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Code */}
        <CodeBlock lines={stage.code} />
      </div>
    </article>
  );
}

function CodeBlock({ lines }: { lines: CodeLine[] }) {
  return (
    <pre className="overflow-x-auto rounded-md border border-zinc-200 bg-zinc-50/80 px-4 py-3.5 font-mono text-[11.5px] leading-[1.75] dark:border-zinc-800 dark:bg-zinc-950/70">
      {lines.map((l, i) => {
        const cls =
          l.tone === "ok"
            ? "text-emerald-700 dark:text-emerald-400/90"
            : l.tone === "prompt"
              ? "text-zinc-800 dark:text-zinc-200"
              : l.tone === "muted"
                ? "text-zinc-500 dark:text-zinc-500"
                : "text-zinc-700 dark:text-zinc-300";
        return (
          <div key={i} className={cls}>
            {l.line || " "}
          </div>
        );
      })}
    </pre>
  );
}

export default WaggleHowItWorks;
