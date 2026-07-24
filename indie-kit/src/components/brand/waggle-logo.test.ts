import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("defines stable wordmark and icon asset metadata", async () => {
  const brandModule = await import("./waggle-logo-config").catch(() => null);

  assert.ok(brandModule, "brand asset config should exist");

  assert.deepEqual(brandModule.getWaggleLogoAsset("wordmark"), {
    alt: "Waggle",
    height: 223,
    src: "/assets/waggle-wordmark.png",
    width: 543,
  });
  assert.deepEqual(brandModule.getWaggleLogoAsset("icon"), {
    alt: "Waggle",
    height: 512,
    src: "/assets/waggle-icon.png",
    width: 512,
  });
});

test("defines cache-safe favicon URLs for every browser entry point", async () => {
  const brandModule = await import("./waggle-logo-config");

  assert.deepEqual(brandModule.getWaggleFaviconUrls(), {
    ico: "/favicon.ico?v=20260722-3",
    png: "/assets/waggle-icon.png?v=20260722-3",
  });
});

test("keeps only Waggle assets in branding and favicon paths", async () => {
  const favicon = await readFile(new URL("../../app/favicon.ico", import.meta.url));
  const emailLayout = await readFile(
    new URL("../../emails/components/Layout.tsx", import.meta.url),
    "utf8"
  );

  assert.deepEqual([...favicon.subarray(0, 4)], [0, 0, 1, 0]);
  await assert.rejects(
    access(new URL("../../../public/assets/logo.png", import.meta.url)),
    { code: "ENOENT" }
  );
  await assert.rejects(
    access(new URL("../../../public/assets/icon.svg", import.meta.url)),
    { code: "ENOENT" }
  );
  assert.doesNotMatch(emailLayout, /\/assets\/logo\.png/);
  assert.match(emailLayout, /\/assets\/waggle-wordmark\.png/);
});
