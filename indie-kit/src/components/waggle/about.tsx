"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  getPinnedSequenceHeight,
  usePinnedCardSequence,
} from "./pinned-card-sequence";
import { Reveal } from "./reveal";

type TabId =
  | "local-first"
  | "typed-graph"
  | "preserves-change"
  | "mcp-native"
  | "portable";

const TABS: { id: TabId; label: string }[] = [
  { id: "local-first", label: "Local-first" },
  { id: "typed-graph", label: "Typed graph" },
  { id: "preserves-change", label: "Preserves change" },
  { id: "mcp-native", label: "MCP-native" },
  { id: "portable", label: "Portable" },
];

export function WaggleAbout() {
  const {
    activeIndex: active,
    containerRef,
    direction,
    selectStage,
  } = usePinnedCardSequence(TABS.length);

  return (
    <section
      id="section-01"
      className="relative isolate z-10 overflow-clip bg-transparent text-zinc-900 dark:text-zinc-100"
    >
      {/* Mood blobs — violet for principles, soft rose adds atmospheric
          depth on day theme, emerald floor anchors the live MCP feel. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_55%_at_85%_20%,rgba(167,139,250,0.17),transparent_55%)] dark:bg-[radial-gradient(ellipse_55%_55%_at_85%_20%,rgba(167,139,250,0.10),transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_45%_at_20%_80%,rgba(52,211,153,0.10),transparent_60%)] dark:bg-[radial-gradient(ellipse_50%_45%_at_20%_80%,rgba(52,211,153,0.05),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_50%_at_20%_15%,rgba(251,207,232,0.18),transparent_60%)] dark:hidden"
      />

      {/* Mobile keeps every principle in normal document flow. */}
      <div className="w-full px-6 py-20 sm:px-10 lg:hidden">
        <Reveal>
          <AboutHeader />
        </Reveal>
        <div className="mt-10 space-y-5">
          {TABS.map((tab, index) => (
            <Reveal key={tab.id} delay={Math.min(index * 0.05, 0.2)}>
              <AboutPanelCard tab={tab} index={index} scope="mobile" />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Each principle receives a 55svh scroll interval while the card stays pinned. */}
      <div
        ref={containerRef}
        className="relative hidden lg:block"
        style={{ height: getPinnedSequenceHeight(TABS.length) }}
      >
        <div className="sticky top-14 flex min-h-[calc(100svh-3.5rem)] items-start py-4">
          <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 2xl:px-20">
            <AboutHeader />

            <div className="mt-6">
              <AboutTabs active={active} onSelect={selectStage} />
            </div>

            <div className="relative mx-auto mt-5 max-w-6xl" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={TABS[active].id}
                  initial={{ opacity: 0, y: direction * 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: direction * -8 }}
                  transition={{
                    duration: 0.24,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <AboutPanelCard
                    tab={TABS[active]}
                    index={active}
                    scope="desktop"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutHeader() {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-500">
        01 — About Waggle
      </div>
      <h2 className="mt-5 text-balance text-3xl font-medium leading-[1.06] tracking-[-0.025em] text-zinc-950 sm:text-4xl lg:mt-3 lg:text-[42px] dark:text-zinc-50">
        Five principles. One memory layer.
      </h2>
      <p className="mt-5 mx-auto max-w-xl text-base leading-[1.6] text-zinc-600 lg:mt-3 dark:text-zinc-400">
        Scroll through what makes Waggle different from cloud-based memory
        tools. Each principle is a non-negotiable in how the system was built.
      </p>
    </div>
  );
}

function AboutTabs({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex justify-center">
      <div
        role="tablist"
        aria-label="Waggle core capabilities"
        className="flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-zinc-200 bg-white/70 p-1.5 shadow-sm shadow-zinc-900/5 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/60 dark:shadow-none"
      >
        {TABS.map((tab, index) => {
          const isActive = index === active;
          return (
            <button
              key={tab.id}
              id={`desktop-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls="desktop-about-panel"
              onClick={() => onSelect(index)}
              className={`group relative flex min-h-9 items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition ${
                isActive
                  ? "bg-zinc-950 text-zinc-50 shadow-sm dark:bg-zinc-50 dark:text-zinc-950"
                  : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-100"
              }`}
            >
              <span
                className={`size-1 rounded-full transition ${
                  isActive
                    ? "bg-emerald-400"
                    : "bg-zinc-300 group-hover:bg-zinc-500 dark:bg-zinc-700"
                }`}
              />
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AboutPanelCard({
  tab,
  index,
  scope,
}: {
  tab: (typeof TABS)[number];
  index: number;
  scope: "desktop" | "mobile";
}) {
  return (
    <article className="overflow-hidden rounded-xl border border-zinc-200 bg-white/70 shadow-2xl shadow-zinc-900/10 dark:border-zinc-800 dark:bg-zinc-900/60 dark:shadow-black/40">
      <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50/30 px-5 py-2.5 lg:py-2 dark:border-zinc-900 dark:bg-zinc-950/30">
        <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-600">
          waggle://{tab.id}
        </span>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-zinc-300 dark:text-zinc-700">
          0{index + 1} / 0{TABS.length}
        </span>
      </div>
      <div
        id={
          scope === "desktop"
            ? "desktop-about-panel"
            : `mobile-panel-${tab.id}`
        }
        role={scope === "desktop" ? "tabpanel" : undefined}
        aria-labelledby={
          scope === "desktop" ? `desktop-tab-${tab.id}` : undefined
        }
      >
        {renderPanel(tab.id)}
      </div>
    </article>
  );
}

function renderPanel(id: TabId) {
  switch (id) {
    case "local-first":
      return <LocalFirstPanel />;
    case "typed-graph":
      return <TypedGraphPanel />;
    case "preserves-change":
      return <PreservesChangePanel />;
    case "mcp-native":
      return <MCPNativePanel />;
    case "portable":
      return <PortablePanel />;
  }
}

// ─────────────────────────────────────────────────────────────────
// Shared panel skeleton
// ─────────────────────────────────────────────────────────────────

function Panel({
  title,
  body,
  children,
  markers,
}: {
  title: string;
  body: string;
  children: React.ReactNode;
  markers?: string[];
}) {
  return (
    <div className="grid gap-10 p-6 sm:p-10 lg:px-6 lg:py-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
      <div>
        <h3 className="text-balance text-[22px] font-medium leading-[1.15] tracking-[-0.02em] text-zinc-950 sm:text-[26px] lg:text-[24px] dark:text-zinc-50">
          {title}
        </h3>
        <p className="mt-4 text-[14.5px] leading-[1.6] text-zinc-600 lg:mt-3 dark:text-zinc-400">
          {body}
        </p>

        {markers && (
          <ul className="mt-7 space-y-2 lg:mt-5 lg:space-y-1.5">
            {markers.map((m) => (
              <li
                key={m}
                className="flex items-start gap-2.5 text-[13px] text-zinc-600 dark:text-zinc-400"
              >
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="lg:pl-2">{children}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Panel 1 — Local-first
// ─────────────────────────────────────────────────────────────────

function LocalFirstPanel() {
  return (
    <Panel
      title="Memory that lives on your machine."
      body="SQLite by default. No cloud account, no API key, no Docker. Your decisions, code context, and reasoning never cross the network unless you explicitly export them."
      markers={[
        "Zero network roundtrips for recall",
        "Works offline — plane, tunnel, restricted networks",
        "Your IP and project history don't leave your machine",
      ]}
    >
      <Terminal>
        <Line cmd="ls -la ~/.waggle/" />
        <Output>
          <span className="text-zinc-700 dark:text-zinc-300">memory.sqlite</span>
          <span className="text-zinc-400 dark:text-zinc-600">  4.2 MB</span>
        </Output>
        <Output>
          <span className="text-zinc-700 dark:text-zinc-300">index.idx</span>
          <span className="text-zinc-400 dark:text-zinc-600">     128 KB</span>
        </Output>
        <Output>
          <span className="text-zinc-700 dark:text-zinc-300">config.toml</span>
          <span className="text-zinc-400 dark:text-zinc-600">    1.4 KB</span>
        </Output>
        <Spacer />
        <Line cmd="waggle-mcp status" />
        <Output>
          <span className="text-emerald-600 dark:text-emerald-400">●</span>
          <span className="text-zinc-700 dark:text-zinc-300">  running locally</span>
        </Output>
        <Output>
          <span className="text-zinc-500">238 nodes · 412 edges</span>
        </Output>
        <Output>
          <span className="text-zinc-500">last write 4 min ago</span>
        </Output>
      </Terminal>
    </Panel>
  );
}

// ─────────────────────────────────────────────────────────────────
// Panel 2 — Typed graph
// ─────────────────────────────────────────────────────────────────

function TypedGraphPanel() {
  return (
    <Panel
      title="Not flat notes. A graph of typed relationships."
      body="Decisions, reasons, dependencies, updates, and contradictions are first-class node types with typed edges between them. Agents follow reasoning chains, not just keyword matches."
      markers={[
        "Five built-in node types · extensible",
        "Edges carry semantic labels, not just pointers",
        "Recall walks the graph, not a vector blob",
      ]}
    >
      <SchemaPanel
        sections={[
          {
            label: "Node types",
            rows: [
              ["Decision", "what was chosen"],
              ["Reason", "why it was chosen"],
              ["Depends_on", "what it requires"],
              ["Updated", "how it changed"],
              ["Contradicts", "what it replaced"],
            ],
          },
          {
            label: "Edge labels",
            rows: [
              ["because", "Decision → Reason"],
              ["requires", "any → Depends_on"],
              ["extends", "Updated → Decision"],
              ["superseded_by", "Contradicts → Decision"],
              ["related_to", "any → any"],
            ],
          },
        ]}
      />
    </Panel>
  );
}

// ─────────────────────────────────────────────────────────────────
// Panel 3 — Preserves change
// ─────────────────────────────────────────────────────────────────

function PreservesChangePanel() {
  return (
    <Panel
      title="Old plans stay linked. They don't get erased."
      body="When a decision changes, Waggle creates a new node connected to the old one with a typed edge. Both versions remain retrievable — no silent overwrites, no lost reasoning, no audit gaps."
      markers={[
        "Every change is an append, never a replace",
        "Old positions queryable by edge or by date",
        "The reason something was abandoned is part of the record",
      ]}
    >
      <DiffPanel />
    </Panel>
  );
}

// ─────────────────────────────────────────────────────────────────
// Panel 4 — MCP-native
// ─────────────────────────────────────────────────────────────────

function MCPNativePanel() {
  return (
    <Panel
      title="Plugs into every MCP-compatible agent."
      body="Implements the Model Context Protocol spec. Setup detects and configures Claude Code, Cursor, Codex, Gemini CLI, and Antigravity automatically. One install, every agent."
      markers={[
        "waggle-mcp setup detects installed clients",
        "Writes the right config in the right place",
        "Drops in alongside any other MCP server",
      ]}
    >
      <ClientList />
    </Panel>
  );
}

// ─────────────────────────────────────────────────────────────────
// Panel 5 — Portable
// ─────────────────────────────────────────────────────────────────

function PortablePanel() {
  return (
    <Panel
      title="Your memory is a file you own."
      body="Export the entire graph as a portable .abhi checkpoint. Version it in git, share it across machines, archive it as project history. No vendor lock-in, no proprietary store."
      markers={[
        "git-track project memory alongside code",
        "Hand context off to a teammate as one file",
        "Restore an archived project's state on a new machine",
      ]}
    >
      <Terminal>
        <Line cmd="waggle-mcp export project-2026.abhi" />
        <Output>
          <span className="text-emerald-600 dark:text-emerald-400">✓</span>
          <span className="text-zinc-700 dark:text-zinc-300">  exported 238 nodes, 412 edges</span>
        </Output>
        <Output>
          <span className="text-emerald-600 dark:text-emerald-400">✓</span>
          <span className="text-zinc-700 dark:text-zinc-300">  wrote project-2026.abhi (2.4 MB)</span>
        </Output>
        <Spacer />
        <Line cmd="waggle-mcp import project-2026.abhi" />
        <Output>
          <span className="text-emerald-600 dark:text-emerald-400">✓</span>
          <span className="text-zinc-700 dark:text-zinc-300">  restored 238 nodes, 412 edges</span>
        </Output>
        <Output>
          <span className="text-zinc-500">memory now matches checkpoint</span>
        </Output>
      </Terminal>
    </Panel>
  );
}

// ─────────────────────────────────────────────────────────────────
// Visual primitives
// ─────────────────────────────────────────────────────────────────

function Terminal({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-zinc-200 bg-white/80 p-4 font-mono text-[12.5px] leading-[1.7] lg:p-3 lg:text-[11.5px] lg:leading-[1.6] dark:border-zinc-800 dark:bg-zinc-950/70">
      {children}
    </div>
  );
}

function Line({ cmd }: { cmd: string }) {
  return (
    <div className="flex gap-3 text-zinc-800 dark:text-zinc-200">
      <span className="select-none text-zinc-400 dark:text-zinc-600">$</span>
      <span>{cmd}</span>
    </div>
  );
}

function Output({ children }: { children: React.ReactNode }) {
  return <div className="pl-5 text-zinc-600 dark:text-zinc-400">{children}</div>;
}

function Spacer() {
  return <div className="h-3" />;
}

function SchemaPanel({
  sections,
}: {
  sections: { label: string; rows: [string, string][] }[];
}) {
  return (
      <div className="rounded-md border border-zinc-200 bg-white/80 p-5 font-mono text-[12.5px] lg:p-3 lg:text-[11.5px] dark:border-zinc-800 dark:bg-zinc-950/70">
        {sections.map((section, i) => (
          <div key={section.label} className={i > 0 ? "mt-6 lg:mt-3" : ""}>
            <div className="mb-3 text-[10.5px] uppercase tracking-[0.22em] text-zinc-400 lg:mb-2 dark:text-zinc-600">
              {section.label}
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 lg:gap-y-1">
            {section.rows.map(([k, v]) => (
              <div key={k} className="contents">
                <div className="flex items-center gap-2 text-zinc-800 dark:text-zinc-200">
                  <span className="size-1 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                  {k}
                </div>
                <div className="text-zinc-500">{v}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function DiffPanel() {
  return (
    <div className="rounded-md border border-zinc-200 bg-white/80 p-5 font-mono text-[12.5px] dark:border-zinc-800 dark:bg-zinc-950/70">
      <div className="grid grid-cols-[38px_1fr] items-baseline gap-x-3">
        <div className="pt-0.5 text-[10px] uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-600">
          was
        </div>
        <div>
          <div className="font-sans text-[14.5px] font-medium leading-snug text-zinc-500 line-through decoration-zinc-300 decoration-1 dark:decoration-zinc-700">
            NextAuth + custom Postgres
          </div>
          <div className="mt-1 text-[10.5px] uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
            archived · 1 week ago
          </div>
        </div>

        <div className="flex justify-center pt-2 pb-2 text-zinc-300 dark:text-zinc-700">↕</div>
        <div className="pt-2 pb-2 text-[10px] uppercase tracking-[0.2em] text-zinc-300 dark:text-zinc-700">
          superseded_by
        </div>

        <div className="pt-0.5 text-[10px] uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-400/80">
          now
        </div>
        <div>
          <div className="font-sans text-[15px] font-medium leading-snug tracking-[-0.01em] text-zinc-900 dark:text-zinc-100">
            Supabase Auth with PKCE flow
          </div>
          <div className="mt-1 text-[10.5px] uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
            active · today
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-zinc-200 pt-3 dark:border-zinc-900">
        <div className="text-[10px] uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-600">
          Both queryable
        </div>
        <div className="mt-2 grid grid-cols-1 gap-1 text-[11.5px] text-zinc-600 dark:text-zinc-400">
          <Line cmd={`waggle-mcp recall "auth approach"          → now`} />
          <Line cmd={`waggle-mcp recall "what did we rule out?"  → was`} />
        </div>
      </div>
    </div>
  );
}

function ClientList() {
  const CLIENTS: { name: string; path: string }[] = [
    { name: "Claude Code", path: "~/.claude/config.json" },
    { name: "Cursor", path: "~/.cursor/mcp.json" },
    { name: "Codex", path: "codex.toml" },
    { name: "Gemini CLI", path: "gemini config" },
    { name: "Antigravity", path: "antigravity.yaml" },
  ];

  return (
    <div className="space-y-4 lg:space-y-2">
      <div className="rounded-md border border-zinc-200 bg-white/80 p-5 font-mono text-[12.5px] lg:p-3 lg:text-[11.5px] dark:border-zinc-800 dark:bg-zinc-950/70">
        <div className="mb-3 text-[10.5px] uppercase tracking-[0.22em] text-zinc-400 lg:mb-2 lg:text-[9.5px] dark:text-zinc-600">
          Detected on setup
        </div>
        <ul className="space-y-1.5 lg:space-y-1">
          {CLIENTS.map((c) => (
            <li
              key={c.name}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3"
            >
              <span className="text-emerald-600 dark:text-emerald-400">✓</span>
              <span className="text-zinc-800 dark:text-zinc-200">{c.name}</span>
              <span className="text-[11px] text-zinc-400 dark:text-zinc-600">{c.path}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-md border border-zinc-200 bg-white/80 p-5 font-mono text-[12px] leading-[1.7] lg:p-3 lg:text-[11px] lg:leading-[1.45] dark:border-zinc-800 dark:bg-zinc-950/70">
        <div className="mb-3 text-[10.5px] uppercase tracking-[0.22em] text-zinc-400 lg:mb-2 lg:text-[9.5px] dark:text-zinc-600">
          What gets written
        </div>
        <pre className="overflow-x-auto text-zinc-700 dark:text-zinc-300">
{`{
  "mcpServers": {
    "waggle": {
      "command": "waggle-mcp",
      "args": ["serve"]
    }
  }
}`}
        </pre>
      </div>
    </div>
  );
}

export default WaggleAbout;
