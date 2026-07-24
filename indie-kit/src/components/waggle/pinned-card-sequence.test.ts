import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("maps scroll progress across every card with clamped boundaries", async () => {
  const sequenceModule = await import("./pinned-card-sequence").catch(
    () => null
  );

  assert.ok(sequenceModule, "the shared pinned-card controller should exist");

  const { getPinnedStageIndex } = sequenceModule;

  assert.equal(getPinnedStageIndex(-0.2, 3), 0);
  assert.equal(getPinnedStageIndex(0, 3), 0);
  assert.equal(getPinnedStageIndex(0.32, 3), 0);
  assert.equal(getPinnedStageIndex(0.34, 3), 1);
  assert.equal(getPinnedStageIndex(0.67, 3), 2);
  assert.equal(getPinnedStageIndex(1, 3), 2);
  assert.equal(getPinnedStageIndex(1.4, 3), 2);
});

test("targets the center of each card interval and preserves final-card dwell", async () => {
  const sequenceModule = await import("./pinned-card-sequence").catch(
    () => null
  );

  assert.ok(sequenceModule, "the shared pinned-card controller should exist");

  const { getPinnedStageProgress, getPinnedSequenceHeight } = sequenceModule;

  assert.equal(getPinnedStageProgress(0, 3), 1 / 6);
  assert.equal(getPinnedStageProgress(1, 3), 1 / 2);
  assert.equal(getPinnedStageProgress(2, 3), 5 / 6);
  assert.equal(getPinnedSequenceHeight(3), "265svh");
  assert.equal(getPinnedSequenceHeight(5), "375svh");
});

test("wires Sections 01 and 04 to the shared desktop controller", async () => {
  const [aboutSource, howItWorksSource] = await Promise.all([
    readFile(new URL("./about.tsx", import.meta.url), "utf8"),
    readFile(new URL("./how-it-works.tsx", import.meta.url), "utf8"),
  ]);

  for (const source of [aboutSource, howItWorksSource]) {
    assert.match(source, /usePinnedCardSequence/);
    assert.match(source, /style=\{\{ height: getPinnedSequenceHeight\(/);
    assert.match(source, /sticky top-14/);
    assert.match(source, /min-h-\[calc\(100svh-3\.5rem\)\]/);
    assert.doesNotMatch(source, /sticky top-0/);
    assert.doesNotMatch(source, /sticky[^"]*overflow-hidden/);
  }

  assert.match(aboutSource, /lg:hidden[\s\S]*TABS\.map/);
  assert.match(howItWorksSource, /lg:hidden[\s\S]*STAGES\.map/);
});

test("keeps desktop headlines, controls, and cards in one compact viewport", async () => {
  const [aboutSource, howItWorksSource] = await Promise.all([
    readFile(new URL("./about.tsx", import.meta.url), "utf8"),
    readFile(new URL("./how-it-works.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(
    aboutSource,
    /sticky top-14 flex min-h-\[calc\(100svh-3\.5rem\)\] items-start py-4[\s\S]*<AboutHeader \/>[\s\S]*className="mt-6"[\s\S]*<AboutTabs[\s\S]*mx-auto mt-5 max-w-6xl/
  );
  assert.match(aboutSource, /px-5 py-2\.5 lg:py-2/);
  assert.match(aboutSource, /sm:p-10 lg:px-6 lg:py-5/);
  assert.match(aboutSource, /space-y-4 lg:space-y-2/);
  assert.match(aboutSource, /lg:leading-\[1\.45\]/);
  assert.match(
    howItWorksSource,
    /sticky top-14 flex min-h-\[calc\(100svh-3\.5rem\)\] items-start py-4[\s\S]*<HowItWorksHeader \/>[\s\S]*<ProgressBar[\s\S]*mx-auto mt-4 w-full max-w-6xl/
  );
  assert.match(howItWorksSource, /mx-auto mt-5 flex max-w-xl/);
  assert.match(howItWorksSource, /sm:py-6 lg:py-4/);
  assert.match(
    howItWorksSource,
    /lg:text-\[10\.5px\] lg:leading-\[1\.5\]/
  );
  assert.doesNotMatch(aboutSource, /Desktop heading enters normally/);
  assert.doesNotMatch(howItWorksSource, /Desktop heading enters before/);
});

test("keeps the Product Demo centered and compact enough for one viewport", async () => {
  const [howItWorksSource, productDemoSource] = await Promise.all([
    readFile(new URL("./how-it-works.tsx", import.meta.url), "utf8"),
    readFile(new URL("./product-demo.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(howItWorksSource, /items-start py-4/);
  assert.match(productDemoSource, /sm:py-10/);
  assert.match(productDemoSource, /lg:py-8/);
  assert.match(productDemoSource, /lg:text-4xl/);
  assert.match(productDemoSource, /mx-auto mt-6 max-w-3xl/);
  assert.doesNotMatch(productDemoSource, /max-w-4xl/);
  assert.doesNotMatch(productDemoSource, /lg:pb-32/);
});

test("keeps every ancestor of the pinned stories out of overflow scroll contexts", async () => {
  const [
    globalsSource,
    marketingLayoutSource,
    websiteLayoutSource,
    rootLayoutSource,
    aboutSource,
  ] = await Promise.all([
      readFile(new URL("../../app/globals.css", import.meta.url), "utf8"),
      readFile(
        new URL("../../app/(marketing)/layout.tsx", import.meta.url),
        "utf8"
      ),
      readFile(
        new URL("../../app/(website-layout)/layout.tsx", import.meta.url),
        "utf8"
      ),
      readFile(new URL("../../app/layout.tsx", import.meta.url), "utf8"),
      readFile(new URL("./about.tsx", import.meta.url), "utf8"),
    ]);

  assert.match(globalsSource, /overflow-x:\s*clip/);
  assert.doesNotMatch(globalsSource, /overflow-x:\s*hidden/);
  assert.match(marketingLayoutSource, /overflow-x-clip/);
  assert.doesNotMatch(marketingLayoutSource, /overflow-x-hidden/);
  assert.match(websiteLayoutSource, /overflow-x-clip/);
  assert.doesNotMatch(websiteLayoutSource, /overflow-x-hidden/);
  assert.match(aboutSource, /isolate z-10 overflow-clip bg-transparent/);
  assert.match(rootLayoutSource, /<html[^>]*className="relative"/);
});
