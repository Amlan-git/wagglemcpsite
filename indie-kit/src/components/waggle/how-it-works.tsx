"use client";

import { Fragment } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  HOW_IT_WORKS_STAGES,
  type HowItWorksCodeLine,
  type HowItWorksStage,
} from "./how-it-works-content";
import {
  getPinnedSequenceHeight,
  usePinnedCardSequence,
} from "./pinned-card-sequence";

const STAGES = HOW_IT_WORKS_STAGES;

export function WaggleHowItWorks() {
  const {
    activeIndex: activeIdx,
    containerRef,
    direction,
    selectStage,
  } = usePinnedCardSequence(STAGES.length);

  return (
    <section
      id="section-04"
      className="relative isolate z-10 bg-transparent text-zinc-900 dark:text-zinc-100"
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

      {/* Mobile presents the stages directly. */}
      <div className="w-full px-6 pt-16 pb-10 sm:px-10 sm:pt-20 sm:pb-12 lg:hidden">
        <HowItWorksHeader />
        <div className="mt-8 space-y-5">
          {STAGES.map((stage) => (
            <StageCard key={stage.number} stage={stage} />
          ))}
        </div>
      </div>

      {/* Observe, Persist, and Recall each receive a full scroll interval. */}
      <div
        ref={containerRef}
        className="relative hidden lg:block"
        style={{ height: getPinnedSequenceHeight(STAGES.length) }}
      >
        <div className="sticky top-14 flex min-h-[calc(100svh-3.5rem)] items-start py-4">
          <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 2xl:px-20">
            <HowItWorksHeader />

            <ProgressBar
              activeIdx={activeIdx}
              onStageSelect={selectStage}
            />

            <div
              className="mx-auto mt-4 w-full max-w-6xl"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={STAGES[activeIdx].number}
                  id="how-it-works-stage-panel"
                  initial={{ opacity: 0, y: direction * 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: direction * -8 }}
                  transition={{
                    duration: 0.24,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <StageCard stage={STAGES[activeIdx]} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksHeader() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-500">
        04 — How it works
      </div>
      <h2 className="mt-3 text-balance text-3xl font-medium leading-[1.06] tracking-[-0.025em] text-zinc-950 sm:text-4xl lg:text-[42px] dark:text-zinc-50">
        From conversation to durable context.
      </h2>
      <p className="mt-3 mx-auto max-w-2xl text-[15px] leading-[1.55] text-zinc-600 dark:text-zinc-400">
        Waggle runs quietly behind your agent: observe what matters, preserve
        it as connected memory, and bring back the right context when a new
        session begins.
      </p>
      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500 shadow-sm shadow-zinc-900/5 lg:mt-3 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-500 dark:shadow-none">
        <span className="size-1 rounded-full bg-emerald-500 dark:bg-emerald-400" />
        One PostgreSQL decision · carried across sessions
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Progress bar — dots + connectors that darken with progress
// ─────────────────────────────────────────────────────────────────

function ProgressBar({
  activeIdx,
  onStageSelect,
}: {
  activeIdx: number;
  onStageSelect: (stageIndex: number) => void;
}) {
  return (
    <div className="mx-auto mt-5 flex max-w-xl items-start gap-2 px-4 sm:gap-3">
      {STAGES.map((stage, i) => {
        const isActive = i === activeIdx;
        const isPast = i < activeIdx;
        return (
          <Fragment key={stage.number}>
            <button
              type="button"
              onClick={() => onStageSelect(i)}
              aria-current={isActive ? "step" : undefined}
              aria-controls="how-it-works-stage-panel"
              aria-label={`Show ${stage.label} stage`}
              className="group flex shrink-0 cursor-pointer flex-col items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4 dark:focus-visible:ring-emerald-400 dark:focus-visible:ring-offset-zinc-950"
            >
              <div
                className={`relative flex size-7 items-center justify-center rounded-full font-mono text-[10px] uppercase tracking-wider transition-colors duration-500 group-hover:ring-4 group-hover:ring-emerald-500/10 ${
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
            </button>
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

function StageCard({ stage }: { stage: HowItWorksStage }) {
  return (
    <article className="overflow-hidden rounded-xl border border-zinc-200 bg-white/80 shadow-lg shadow-zinc-900/5 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/50 dark:shadow-black/20">
      <header className="flex items-center gap-3 border-b border-zinc-200 px-5 py-3 sm:px-7 lg:py-2 dark:border-zinc-800">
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
        <span className="ml-auto hidden font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400 sm:inline dark:text-zinc-600">
          Database decision
        </span>
      </header>

      <div className="grid gap-6 px-5 py-5 sm:px-7 sm:py-6 lg:py-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-9">
        {/* Prose */}
        <div>
          <h3 className="text-balance text-[19px] font-medium leading-snug tracking-[-0.015em] text-zinc-950 sm:text-[21px] lg:text-[19px] dark:text-zinc-50">
            {stage.title}
          </h3>
          <p className="mt-3 text-[13.5px] leading-[1.6] text-zinc-600 lg:mt-2 lg:leading-[1.5] dark:text-zinc-400">
            {stage.body}
          </p>

          <div className="mt-4 border-l-2 border-emerald-500/60 pl-3 lg:mt-3 dark:border-emerald-400/50">
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400/80">
              What this means
            </div>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-zinc-700 lg:mt-1 lg:leading-[1.5] dark:text-zinc-300">
              {stage.takeaway}
            </p>
          </div>

          <dl className="mt-4 grid gap-y-1.5 lg:mt-3 lg:gap-y-1">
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

function CodeBlock({ lines }: { lines: HowItWorksCodeLine[] }) {
  return (
    <pre className="overflow-x-auto rounded-md border border-zinc-200 bg-zinc-50/80 px-4 py-3.5 font-mono text-[11.5px] leading-[1.75] lg:py-2.5 lg:text-[10.5px] lg:leading-[1.5] dark:border-zinc-800 dark:bg-zinc-950/70">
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
