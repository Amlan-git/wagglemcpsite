"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { NeuroNoise } from "@paper-design/shaders-react";
import MemoryInspector from "./memory-inspector";

const INSTALL_COMMANDS = [
  "pipx install waggle-mcp",
  "waggle-mcp setup --yes",
  "waggle-mcp doctor",
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1400);
      }}
      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/10 px-2.5 py-1 font-mono text-[11px] tracking-tight text-zinc-300 transition hover:border-white/20 hover:bg-white/15 hover:text-white"
      aria-label="Copy install commands"
    >
      {copied ? (
        <>
          <Check className="size-3 text-emerald-300" /> Copied
        </>
      ) : (
        <>
          <Copy className="size-3" /> Copy
        </>
      )}
    </button>
  );
}

function HeroInstallCard() {
  return (
    <div className="font-mono">
      {/* Card header */}
      <div className="flex items-center justify-between rounded-t-lg border border-b-0 border-white/10 bg-zinc-950/55 px-4 py-2.5 shadow-sm shadow-black/20 backdrop-blur-md">
        <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.22em] text-zinc-400">
          <Terminal className="size-3 text-sky-300" />
          Install
        </div>
        <CopyButton text={INSTALL_COMMANDS.join("\n")} />
      </div>

      {/* Commands */}
      <pre className="overflow-x-auto rounded-b-lg border border-white/10 bg-black/55 px-4 py-4 text-[13.5px] leading-[1.85] text-zinc-100 shadow-sm shadow-black/20 backdrop-blur-md">
        {INSTALL_COMMANDS.map((cmd, i) => (
          <div key={cmd} className="flex gap-3">
            <span className="select-none text-sky-300/70">$</span>
            <span>
              {cmd}
              {i === INSTALL_COMMANDS.length - 1 && (
                <span className="ml-2 inline-block h-[1em] w-[7px] translate-y-[0.16em] animate-pulse bg-sky-200/80 align-middle" />
              )}
            </span>
          </div>
        ))}
      </pre>

      {/* Caption */}
      <p className="mt-3 px-1 text-[12.5px] text-zinc-400">
        Ready in ~60 seconds.{" "}
        <span className="text-zinc-500">
          No account, no API key, no Docker.
        </span>
      </p>
    </div>
  );
}

function MetaBlock({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-400">
        {label}
      </div>
      <div className="mt-3 text-sm leading-relaxed text-zinc-300">
        {value}
      </div>
    </div>
  );
}

export function WaggleHero() {
  return (
    <section className="relative isolate overflow-hidden bg-black text-zinc-100">
      <NeuroNoise
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full opacity-95"
        width="100%"
        height="100%"
        colorFront="#ffffff"
        colorMid="#47a6ff"
        colorBack="#000000"
        brightness={0.05}
        contrast={0.3}
        speed={1}
        scale={1}
        rotation={0}
        fit="cover"
        minPixelRatio={1}
        maxPixelCount={1600000}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_62%_80%_at_24%_42%,rgba(0,0,0,0.78),rgba(0,0,0,0.32)_48%,rgba(0,0,0,0.72)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.32)_0%,transparent_34%,rgba(0,0,0,0.72)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_80%_58%_at_50%_24%,black_18%,transparent_78%)] [-webkit-mask-image:radial-gradient(ellipse_80%_58%_at_50%_24%,black_18%,transparent_78%)]"
      />

      <div className="w-full px-6 pt-24 pb-24 sm:px-10 sm:pt-28 lg:px-14 lg:pt-32 lg:pb-28 xl:px-16 2xl:px-20">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300/60 opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-sky-300" />
          </span>
          <span>v0.1 · MCP server · open source</span>
        </div>

        {/* Two-column: text + dynamic visual */}
        <div className="mt-10 grid items-start gap-12 lg:mt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 2xl:gap-20">
          <div className="max-w-[680px]">
            <h1 className="text-balance text-[44px] font-medium leading-[1.04] tracking-[-0.025em] text-white sm:text-[52px] lg:text-[60px]">
              Your AI agent can now remember.
            </h1>
            <p className="mt-7 text-balance text-lg leading-[1.55] text-zinc-300 sm:text-xl">
              Waggle is a local-first MCP memory layer. It stores the
              decisions, reasons, and contradictions your agents need to pick
              up where the last session ended.
            </p>

            {/* Install card replaces the old CTA buttons */}
            <div className="mt-10">
              <HeroInstallCard />
            </div>
          </div>

          {/* Dynamic product visual */}
          <div className="lg:pl-2">
            <MemoryInspector />
            <p className="mt-3 px-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-zinc-500">
              Hover a node to explore · auto-cycles every 3.4s
            </p>
          </div>
        </div>

        {/* Supporting strip — works with + runs locally */}
        <div className="mt-20 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-2 lg:mt-24 lg:gap-16 lg:pt-14">
          <MetaBlock
            label="Works with"
            value="Claude · Cursor · Codex · Gemini CLI · Antigravity"
          />
          <MetaBlock
            label="Runs locally"
            value="SQLite by default · no cloud account · no Docker required"
          />
        </div>
      </div>
    </section>
  );
}

export default WaggleHero;
