import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("continues the hero atmosphere with one restrained shader behind sections 01–05", async () => {
  const [pageSource, ambientSource] = await Promise.all([
    readFile(
      new URL("../../app/(marketing)/waggle/page.tsx", import.meta.url),
      "utf8"
    ),
    readFile(new URL("./ambient-continuation.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(
    pageSource,
    /<WaggleHero \/>[\s\S]*<AmbientContinuation>[\s\S]*<WaggleAbout \/>[\s\S]*<WaggleBeforeAfter \/>[\s\S]*<WaggleBenefits \/>[\s\S]*<WaggleHowItWorks \/>[\s\S]*<WaggleProductDemo \/>[\s\S]*<\/AmbientContinuation>/
  );
  assert.match(ambientSource, /@paper-design\/shaders-react/);
  assert.match(ambientSource, /speed=\{0\.18\}/);
  assert.match(ambientSource, /opacity-\[0\.09\]/);
  assert.match(ambientSource, /dark:opacity-\[0\.07\]/);
  assert.match(ambientSource, /bg-zinc-50/);
  assert.match(ambientSource, /dark:bg-zinc-950/);
});

test("keeps the ambient shader decorative, desktop-only, and reduced-motion safe", async () => {
  const ambientSource = await readFile(
    new URL("./ambient-continuation.tsx", import.meta.url),
    "utf8"
  );

  assert.match(ambientSource, /aria-hidden/);
  assert.match(ambientSource, /hidden md:block/);
  assert.match(ambientSource, /motion-reduce:hidden/);
  assert.match(ambientSource, /pointer-events-none/);
  assert.match(ambientSource, /sticky top-0 h-svh/);
  assert.match(ambientSource, /matchMedia\("\(min-width: 768px\)"\)/);
  assert.match(
    ambientSource,
    /matchMedia\(\s*"\(prefers-reduced-motion: reduce\)"\s*\)/
  );
  assert.match(ambientSource, /\{shaderEnabled && \(/);
});

test("lets the ambient layer show through every post-hero section", async () => {
  const sectionSources = await Promise.all(
    [
      "./about.tsx",
      "./before-after.tsx",
      "./benefits.tsx",
      "./how-it-works.tsx",
      "./product-demo.tsx",
    ].map((path) => readFile(new URL(path, import.meta.url), "utf8"))
  );

  for (const source of sectionSources) {
    assert.match(
      source,
      /<section[\s\S]{0,160}className="[^"]*z-10[^"]*bg-transparent[^"]*"/
    );
  }
});
