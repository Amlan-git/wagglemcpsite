"use client";

import { useEffect, useState } from "react";

type MemoryNode = {
  type: string;
  title: string;
  body: string;
  meta: string;
  edges: { to: string; label: string }[];
  tone?: "contradicts" | "updated";
};

const NODES: readonly MemoryNode[] = [
  {
    type: "Decision",
    title: "Use Supabase Auth with PKCE flow.",
    body: "Selected over NextAuth for built-in RLS and native social login.",
    meta: "stored · 2 days ago",
    edges: [
      { to: "Reason", label: "because" },
      { to: "Updated", label: "extended by" },
    ],
  },
  {
    type: "Reason",
    title: "Social login + RLS without extra infra.",
    body: "PKCE is required for native flows; Supabase covers Apple, Google, GitHub.",
    meta: "derived · 2 days ago",
    edges: [{ to: "Depends_on", label: "requires" }],
  },
  {
    type: "Depends_on",
    title: "Postgres on Supabase.",
    body: "Same project; RLS policies share the auth schema.",
    meta: "linked · 2 days ago",
    edges: [],
  },
  {
    type: "Updated",
    title: "Add Apple Sign-In to provider list.",
    body: "Mobile clients now require it. Does not change the PKCE decision.",
    meta: "today",
    edges: [{ to: "Decision", label: "extends" }],
    tone: "updated",
  },
  {
    type: "Contradicts",
    title: "Earlier plan: NextAuth + custom Postgres.",
    body: "Preserved for audit. Superseded but linked — not silently overwritten.",
    meta: "archived · 1 week ago",
    edges: [{ to: "Decision", label: "superseded by" }],
    tone: "contradicts",
  },
];

const PROMPTS = [
  'waggle-mcp recall "auth approach"',
  'waggle-mcp recall "what changed today?"',
  'waggle-mcp recall "what did we rule out?"',
];

// Per-node dwell. Contradicts holds longer — it's the moment the
// "preserved vs. overwritten" story lands.
function dwellFor(node: MemoryNode): number {
  if (node.tone === "contradicts") return 5400;
  return 3300;
}

// When a node is active, optionally light a second node in the mini-graph
// to make the linked relationship visible (Contradicts stays connected to
// Decision — both nodes persist, the edge is preserved).
const LINKED_HIGHLIGHT: Record<number, number> = {
  4: 0, // Contradicts ↔ Decision
};

export function MemoryInspector() {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState<number | null>(null);

  useEffect(() => {
    if (pinned !== null) return;
    const t = setTimeout(() => {
      setActive((a) => (a + 1) % NODES.length);
    }, dwellFor(NODES[active]));
    return () => clearTimeout(t);
  }, [active, pinned]);

  const currentIdx = pinned ?? active;
  const node = NODES[currentIdx];
  const linkedIdx = LINKED_HIGHLIGHT[currentIdx];

  return (
    <div
      className="overflow-hidden rounded-xl border border-zinc-200 bg-white/70 font-mono text-[12.5px] shadow-2xl shadow-zinc-900/10 backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:shadow-black/40"
      onMouseLeave={() => setPinned(null)}
      aria-label="Waggle memory inspector demo"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-900">
        <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-zinc-500">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60 opacity-75 dark:bg-emerald-400/60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
          </span>
          waggle-mcp · live
        </div>
        <div className="text-[11px] text-zinc-400 dark:text-zinc-600">
          <span className="text-zinc-500">{node.type.toLowerCase()}</span> · 38
          ms · 32 tokens
        </div>
      </div>

      {/* Body — two panes */}
      <div className="grid grid-cols-[148px_1fr] divide-x divide-zinc-200 dark:divide-zinc-900">
        {/* Left rail */}
        <div className="p-3">
          <div className="mb-2 px-1 text-[10px] uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
            Nodes · 5
          </div>
          <ul className="space-y-0.5">
            {NODES.map((n, i) => {
              const isActive = i === currentIdx;
              return (
                <li key={n.type}>
                  <button
                    type="button"
                    onMouseEnter={() => setPinned(i)}
                    onFocus={() => setPinned(i)}
                    className={`group flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-[11.5px] transition ${
                      isActive
                        ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
                        : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    <span
                      className={`size-1 rounded-full transition ${
                        isActive
                          ? "bg-emerald-500 dark:bg-emerald-400"
                          : "bg-zinc-300 group-hover:bg-zinc-500 dark:bg-zinc-700"
                      }`}
                    />
                    {n.type}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Mini graph */}
          <div className="mt-5 border-t border-zinc-200 pt-3 dark:border-zinc-900">
            <div className="mb-1 px-1 text-[10px] uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
              Graph
            </div>
            <MiniGraph activeIdx={currentIdx} linkedIdx={linkedIdx} />
          </div>
        </div>

        {/* Right pane — cross-fade between nodes */}
        <div className="relative min-h-[300px]">
          {NODES.map((n, i) => {
            const isShown = i === currentIdx;
            return (
              <div
                key={n.type}
                aria-hidden={!isShown}
                className={`absolute inset-0 p-5 transition-all duration-500 ease-out ${
                  isShown
                    ? "opacity-100 translate-y-0"
                    : "pointer-events-none opacity-0 translate-y-2"
                }`}
              >
                <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-zinc-500">
                  <span className="text-zinc-400 dark:text-zinc-600">→</span>
                  {n.type}
                  {n.tone === "contradicts" && (
                    <span className="ml-2 rounded border border-zinc-300 px-1.5 py-px text-[9.5px] tracking-[0.15em] text-zinc-500 dark:border-zinc-800">
                      preserved
                    </span>
                  )}
                  {n.tone === "updated" && (
                    <span className="ml-2 rounded border border-emerald-500/50 px-1.5 py-px text-[9.5px] tracking-[0.15em] text-emerald-700 dark:border-emerald-500/30 dark:text-emerald-400/80">
                      new
                    </span>
                  )}
                </div>
                {n.tone === "contradicts" ? (
                  <ContradictionDiff />
                ) : (
                  <>
                    <div className="mt-3 font-sans text-[15.5px] font-medium leading-snug tracking-[-0.01em] text-zinc-900 dark:text-zinc-100">
                      {n.title}
                    </div>
                    <p className="mt-3 text-[12.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {n.body}
                    </p>
                    <div className="mt-4 text-[10.5px] uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
                      {n.meta}
                    </div>
                  </>
                )}

                {n.edges.length > 0 && (
                  <div className="mt-5 border-t border-zinc-200 pt-3 dark:border-zinc-900">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
                      Connected
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {n.edges.map((e) => (
                        <li
                          key={e.to + e.label}
                          className="flex items-center gap-2 text-[11.5px]"
                        >
                          <span className="text-zinc-400 dark:text-zinc-600">↳</span>
                          <span className="text-zinc-500">{e.label}</span>
                          <span className="text-zinc-700 dark:text-zinc-300">{e.to}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom prompt — typing terminal */}
      <PromptTyper />
    </div>
  );
}

function PromptTyper() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">(
    "typing"
  );

  useEffect(() => {
    const target = PROMPTS[promptIdx];
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (typed.length < target.length) {
        t = setTimeout(
          () => setTyped(target.slice(0, typed.length + 1)),
          38 + Math.random() * 30
        );
      } else {
        t = setTimeout(() => setPhase("holding"), 1500);
      }
    } else if (phase === "holding") {
      t = setTimeout(() => setPhase("deleting"), 700);
    } else {
      if (typed.length > 0) {
        t = setTimeout(() => setTyped(target.slice(0, typed.length - 1)), 18);
      } else {
        setPromptIdx((p) => (p + 1) % PROMPTS.length);
        setPhase("typing");
      }
    }
    return () => clearTimeout(t);
  }, [typed, phase, promptIdx]);

  return (
    <div className="border-t border-zinc-200 bg-white/70 px-4 py-3 dark:border-zinc-900 dark:bg-zinc-950/80">
      <div className="flex items-center gap-3 leading-tight">
        <span className="select-none text-zinc-400 dark:text-zinc-600">$</span>
        <span className="text-zinc-900 dark:text-zinc-200">
          {typed}
          <span className="ml-[1px] inline-block h-[1em] w-[7px] translate-y-[0.16em] animate-pulse bg-zinc-700/70 dark:bg-zinc-300/80" />
        </span>
      </div>
    </div>
  );
}

function ContradictionDiff() {
  return (
    <div className="mt-3.5">
      <div className="grid grid-cols-[36px_1fr] items-baseline gap-x-3">
        {/* WAS row */}
        <div className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-600">
          was
        </div>
        <div>
          <div className="font-sans text-[14px] font-medium leading-snug text-zinc-500 line-through decoration-zinc-300 decoration-1 dark:decoration-zinc-700">
            NextAuth + custom Postgres
          </div>
          <div className="mt-1 text-[10.5px] uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
            archived · 1 week ago
          </div>
        </div>

        {/* connector */}
        <div className="flex justify-center pt-2 pb-2 text-zinc-300 dark:text-zinc-700">↕</div>
        <div className="pt-2 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-300 dark:text-zinc-700">
          superseded_by
        </div>

        {/* NOW row */}
        <div className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-400/80">
          now
        </div>
        <div>
          <div className="font-sans text-[14.5px] font-medium leading-snug tracking-[-0.01em] text-zinc-900 dark:text-zinc-100">
            Supabase Auth with PKCE flow
          </div>
          <div className="mt-1 text-[10.5px] uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
            active · today
          </div>
        </div>
      </div>

      <p className="mt-5 text-[11.5px] leading-relaxed text-zinc-500">
        Both versions retrievable. Updates create new nodes; old positions are
        linked, not lost.
      </p>
    </div>
  );
}

function MiniGraph({
  activeIdx,
  linkedIdx,
}: {
  activeIdx: number;
  linkedIdx?: number;
}) {
  const POS = [
    { x: 60, y: 14 }, // 0 Decision (top center)
    { x: 14, y: 48 }, // 1 Reason
    { x: 14, y: 82 }, // 2 Depends_on
    { x: 106, y: 48 }, // 3 Updated
    { x: 106, y: 82 }, // 4 Contradicts
  ];
  const EDGES: [number, number][] = [
    [0, 1], // Decision → Reason
    [1, 2], // Reason → Depends_on
    [0, 3], // Decision → Updated
    [4, 0], // Contradicts → Decision (superseded by)
  ];

  return (
    <svg
      viewBox="0 0 120 96"
      className="h-24 w-full"
      aria-hidden
      role="presentation"
    >
      {EDGES.map(([a, b], i) => {
        const isLive =
          a === activeIdx ||
          b === activeIdx ||
          (linkedIdx !== undefined &&
            (a === linkedIdx || b === linkedIdx));
        const isPreservedLink =
          linkedIdx !== undefined &&
          ((a === activeIdx && b === linkedIdx) ||
            (a === linkedIdx && b === activeIdx));
        return (
          <line
            key={i}
            x1={POS[a].x}
            y1={POS[a].y}
            x2={POS[b].x}
            y2={POS[b].y}
            strokeWidth={isPreservedLink ? "1.2" : isLive ? "1" : "0.7"}
            strokeDasharray={isLive ? "0" : "2 2.5"}
            className={`transition-all duration-500 ${
              isPreservedLink
                ? "stroke-emerald-600/80 dark:stroke-emerald-400/75"
                : isLive
                  ? "stroke-emerald-500/50 dark:stroke-emerald-400/45"
                  : "stroke-zinc-300 dark:stroke-zinc-700/55"
            }`}
          />
        );
      })}

      {POS.map((p, i) => {
        const isActive = i === activeIdx;
        const isLinked = i === linkedIdx;
        return (
          <g key={i} className="transition-all duration-300">
            {isActive && (
              <circle
                cx={p.x}
                cy={p.y}
                r="5"
                className="fill-emerald-500/20 stroke-emerald-500/50 dark:fill-emerald-400/20 dark:stroke-emerald-400/50"
                strokeWidth="0.6"
              >
                <animate
                  attributeName="r"
                  values="3.5;6.5;3.5"
                  dur="2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.9;0.15;0.9"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
            )}
            <circle
              cx={p.x}
              cy={p.y}
              r={isActive ? 2.6 : isLinked ? 2.4 : 2}
              className={`transition-all duration-300 ${
                isActive
                  ? "fill-emerald-500 dark:fill-emerald-400"
                  : isLinked
                    ? "fill-emerald-600 dark:fill-emerald-500"
                    : "fill-zinc-300 dark:fill-zinc-600"
              }`}
            />
          </g>
        );
      })}
    </svg>
  );
}

export default MemoryInspector;
