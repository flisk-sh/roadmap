// Run with: node --test scripts/flisk-sans.test.mjs   (the built-page check runs after `jekyll build`, which writes _site/)
// The typeface is Flisk Sans: every page links the one shared stylesheet from flisk.si and no old font host is left.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const LINK = '<link rel="stylesheet" href="https://flisk.si/assets/fonts/flisk-sans.css?v=1">';
const OLD = /fontshare|fonts\.googleapis|fonts\.gstatic|Satoshi|DM Sans|JetBrains/;

const htmlFiles = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? htmlFiles(p) : p.endsWith(".html") ? [p] : [];
  });

test("the layout every page uses links Flisk Sans before the site stylesheet", () => {
  const layout = readFileSync(join(root, "_layouts/default.html"), "utf8");
  assert.ok(layout.includes(LINK));
  assert.ok(layout.indexOf(LINK) < layout.indexOf("/assets/css/style.css"));
  assert.match(readFileSync(join(root, "_layouts/view.html"), "utf8"), /^layout: default$/m);
  for (const p of ["404.html", "about.html", "badges.html", "findings.html"]) {
    assert.match(readFileSync(join(root, p), "utf8"), /^layout: default$/m, p);
  }
});

test("the stylesheet and layout name Flisk Sans, headlines at 450, and no old font", () => {
  const css = readFileSync(join(root, "assets/css/style.css"), "utf8");
  assert.match(css, /--font-body: "Flisk Sans"/);
  assert.match(css, /h1, h2, h3 \{ font-weight: 450; [^}]*letter-spacing: -0\.016em/);
  assert.doesNotMatch(css, OLD);
  const layout = readFileSync(join(root, "_layouts/default.html"), "utf8");
  assert.doesNotMatch(layout, OLD);
  assert.match(layout, /Flisk Sans loads from GitHub[^<]*IP address/); // the footer says who sees the visitor's IP
  assert.doesNotMatch(layout, /content-security-policy/i); // GitHub Pages sends no policy, and none is set in a tag
});

test("the shareable CV page links Flisk Sans too", () => {
  const app = readFileSync(join(root, "assets/js/app.js"), "utf8");
  assert.ok(app.includes('<link rel=\\"stylesheet\\" href=\\"https://flisk.si/assets/fonts/flisk-sans.css?v=1\\">'));
  assert.ok(app.includes('\\"Flisk Sans\\"'));
});

test("every built page links Flisk Sans (needs _site from jekyll build)", { skip: !existsSync(join(root, "_site")) }, () => {
  const pages = htmlFiles(join(root, "_site"));
  assert.ok(pages.length > 10);
  for (const f of pages) {
    const html = readFileSync(f, "utf8");
    if (!html.includes("<head>")) continue; // a redirect stub is not a page
    assert.ok(html.includes(LINK), f);
    assert.doesNotMatch(html, /fontshare|fonts\.googleapis|fonts\.gstatic/, f);
  }
});
