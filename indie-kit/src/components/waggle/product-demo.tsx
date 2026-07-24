import { getStaticProductDemoEmbed } from "./product-demo-state";

const VIDEO_ID = "6z5ALzqvtIY";

export function WaggleProductDemo() {
  const embed = getStaticProductDemoEmbed(VIDEO_ID);

  return (
    <section
      id="product-demo"
      className="relative isolate z-10 overflow-hidden bg-transparent px-4 py-8 text-zinc-900 sm:px-6 sm:py-10 lg:px-10 lg:py-8 dark:text-zinc-100"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_75%,rgba(16,185,129,0.11),transparent_68%)] dark:bg-[radial-gradient(ellipse_70%_55%_at_50%_75%,rgba(16,185,129,0.08),transparent_68%)]"
      />

      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-zinc-500">
            05 — Product demo
          </div>
          <h2 className="mt-3 text-balance text-3xl font-medium leading-[1.06] tracking-[-0.025em] text-zinc-950 sm:text-4xl lg:text-4xl dark:text-zinc-50">
            See Waggle carry context across sessions.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-[1.6] text-zinc-600 sm:text-base dark:text-zinc-400">
            Watch an agent observe durable decisions, preserve them as a typed
            graph, and recall exactly what matters in the next conversation.
          </p>
        </div>

        <div className="mx-auto mt-6 max-w-3xl rounded-[22px] border border-zinc-200/90 bg-white/80 p-1.5 shadow-[0_28px_80px_-36px_rgba(24,24,27,0.45)] backdrop-blur-sm sm:rounded-[28px] sm:p-2.5 dark:border-zinc-800 dark:bg-zinc-900/80 dark:shadow-[0_30px_90px_-34px_rgba(0,0,0,0.85)]">
          <div className="relative aspect-video overflow-hidden rounded-[17px] bg-zinc-950 sm:rounded-[21px]">
            <iframe
              src={embed.src}
              title={embed.title}
              allow={embed.allow}
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WaggleProductDemo;
