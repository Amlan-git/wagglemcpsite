import assert from "node:assert/strict";
import test from "node:test";

import { getStaticProductDemoEmbed } from "./product-demo-state";

test("builds a muted autoplay privacy-enhanced YouTube embed", () => {
  const embed = getStaticProductDemoEmbed("6z5ALzqvtIY");
  const url = new URL(embed.src);

  assert.equal(url.origin, "https://www.youtube-nocookie.com");
  assert.equal(url.pathname, "/embed/6z5ALzqvtIY");
  assert.equal(url.searchParams.get("autoplay"), "1");
  assert.equal(url.searchParams.get("mute"), "1");
  assert.equal(url.searchParams.get("controls"), "1");
  assert.equal(url.searchParams.get("playsinline"), "1");
  assert.equal(url.searchParams.get("rel"), "0");
});

test("provides accessible iframe metadata and playback permissions", () => {
  const embed = getStaticProductDemoEmbed("6z5ALzqvtIY");

  assert.equal(embed.title, "See how Waggle works");
  assert.match(embed.allow, /autoplay/);
  assert.match(embed.allow, /picture-in-picture/);
});
