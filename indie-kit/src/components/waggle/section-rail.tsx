"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const SECTIONS = [
  { id: "section-01", label: "01" },
  { id: "section-02", label: "02" },
  { id: "section-03", label: "03" },
  { id: "section-04", label: "04" },
];

/**
 * Fixed left rail with section markers + a continuously-traveling pulse.
 * Hidden by default; fades in once any tracked section enters viewport.
 * Decoupled from scroll position — the pulse loops as ambient "system
 * is alive" signal, not as a scroll-progress bar.
 *
 * Only renders at xl+ to avoid overlapping content at smaller widths.
 */
export function SectionRail() {
  const [activeIdx, setActiveIdx] = useState(-1);

  useEffect(() => {
    const visible = new Set<number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idx = SECTIONS.findIndex((s) => s.id === entry.target.id);
          if (idx === -1) continue;
          if (entry.isIntersecting) visible.add(idx);
          else visible.delete(idx);
        }

        if (visible.size === 0) {
          setActiveIdx(-1);
        } else {
          // Earliest in-view section wins — keeps the rail in sync with
          // the section the visitor is actively reading, not the next one
          // that just peeked into view.
          setActiveIdx(Math.min(...Array.from(visible)));
        }
      },
      { threshold: 0, rootMargin: "-30% 0px -30% 0px" }
    );

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {activeIdx !== -1 && (
        <motion.aside
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -6 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
          aria-hidden
        >
          <div className="relative flex flex-col items-start gap-12 py-2">
            {/* Vertical dotted line — drawn behind markers, top-to-bottom */}
            <div className="absolute left-[3px] top-2 bottom-2 border-l border-dashed border-zinc-300 dark:border-zinc-800" />

            {/* Traveling pulse — loops independent of scroll position */}
            <motion.span
              className="absolute left-[3px] -translate-x-1/2 size-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400/90 shadow-[0_0_10px_rgba(16,185,129,0.55)] dark:shadow-[0_0_10px_rgba(52,211,153,0.65)]"
              animate={{ top: ["-2%", "102%"] }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* Markers */}
            {SECTIONS.map((s, i) => {
              const isActive = i === activeIdx;
              const isPast = i < activeIdx;
              return (
                <div key={s.id} className="relative z-10 flex items-center gap-3">
                  <span
                    className={`size-1.5 rounded-full ring-4 ring-zinc-50 dark:ring-zinc-950 transition-colors duration-500 ${
                      isActive
                        ? "bg-emerald-500 dark:bg-emerald-400"
                        : isPast
                          ? "bg-zinc-500 dark:bg-zinc-400"
                          : "bg-zinc-300 dark:bg-zinc-700"
                    }`}
                  />
                  <span
                    className={`font-mono text-[10.5px] uppercase tracking-[0.22em] transition-colors duration-500 ${
                      isActive
                        ? "text-zinc-900 dark:text-zinc-100"
                        : isPast
                          ? "text-zinc-500 dark:text-zinc-400"
                          : "text-zinc-400 dark:text-zinc-600"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export default SectionRail;
