"use client";

import { useEffect, useState, type ReactNode } from "react";
import { NeuroNoise } from "@paper-design/shaders-react";

export function AmbientContinuation({ children }: { children: ReactNode }) {
  const [shaderEnabled, setShaderEnabled] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const update = () =>
      setShaderEnabled(desktop.matches && !reducedMotion.matches);

    update();
    desktop.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      desktop.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="relative isolate bg-zinc-50 dark:bg-zinc-950">
      {shaderEnabled && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 hidden md:block motion-reduce:hidden overflow-clip"
        >
          <div className="sticky top-0 h-svh w-full">
            <NeuroNoise
              className="h-full w-full opacity-[0.09] mix-blend-multiply dark:opacity-[0.07] dark:mix-blend-screen"
              width="100%"
              height="100%"
              colorFront="#f8fafc"
              colorMid="#7dd3fc"
              colorBack="#8b5cf6"
              brightness={0.08}
              contrast={0.22}
              speed={0.18}
              scale={1.35}
              rotation={0.08}
              fit="cover"
              minPixelRatio={1}
              maxPixelCount={1200000}
            />
          </div>
        </div>
      )}

      {children}
    </div>
  );
}

export default AmbientContinuation;
