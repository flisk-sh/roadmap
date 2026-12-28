// Run with: node --test scripts/chinese.test.mjs   (after `jekyll build`, which writes _site/)
// Every page has a Chinese one under /zh/, and the two name each other (docs/adr/0003).
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const site = fileURLToPath(new URL("../_site/", import.meta.url));
const read = (path) => readFileSync(join(site, path), "utf8");
const pages = readdirSync(site, { recursive: true }).map((p) => p.replaceAll("\\", "/")).filter((p) => p.endsWith("index.html"));
const english = pages.filter((p) => !p.startsWith("zh/"));
const url = (page) => `https://roadmap.flisk.si/${page.replace(/index\.html$/, "")}`;

test("every English page has a Chinese one, and no Chinese page is alone", () => {
  assert.ok(english.length > 50);
  assert.deepEqual(pages.filter((p) => p.startsWith("zh/")).sort(), english.map((p) => `zh/${p}`).sort());
});

test("both pages carry the same hreflang links and their own canonical address", () => {
  const sitemap = read("sitemap.xml");
  for (const page of english) {
    for (const [file, lang] of [[page, "en"], [`zh/${page}`, "zh-Hans"]]) {
      const html = read(file);
      assert.ok(html.includes(`<html lang="${lang}">`), file);
      assert.ok(html.includes(`<link rel="canonical" href="${url(file)}">`), file);
      assert.deepEqual([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => [m[1], m[2]]),
        [["en", url(page)], ["zh", url(`zh/${page}`)], ["x-default", url(page)]], file);
      assert.ok(sitemap.includes(`<loc>${url(file)}</loc>`), file);
    }
  }
});

test("links on a Chinese page stay in Chinese, except the one to English", () => {
  for (const page of english) {
    const html = read(`zh/${page}`).replace(/<a id="lang"[^>]*>/, "");
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) assert.match(href, /^\/zh\//, page);
  }
});

test("the page that does not exist has no other language", () => {
  assert.doesNotMatch(read("404.html"), /hreflang="x-default"/);
});

test("the Chinese data has the same tools, roles and skills as the English data", () => {
  const [en, zh] = ["assets/data.json", "assets/data.zh.json"].map((p) => JSON.parse(read(p)));
  const ids = (d) => [Object.values(d.tools), d.roles.roles, d.skills].flat(2).map((x) => [x.id, x.name && x.ring ? x.name : "", x.ring]);
  assert.deepEqual(ids(zh), ids(en));
  assert.match(zh.families[0].name, /[\u4e00-\u9fff]/);
  assert.ok(zh.ui["Compare"]);
  assert.equal(en.ui, undefined);
});
