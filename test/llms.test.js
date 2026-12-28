import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

describe("llms.txt", () => {
  it("is a Jekyll template that names the site", () => {
    const text = readFileSync(join(process.cwd(), "llms.txt"), "utf8");
    expect(text.startsWith("---\n")).toBe(true);
    expect(text).toContain("# {{ site.title }}");
  });
});

describe("the title of the home page", () => {
  it("names Flisk", () => {
    expect(readFileSync(join(process.cwd(), "_config.yml"), "utf8")).toMatch(/^home_title: ".*Flisk/m);
  });
  it("keeps Flisk in the browser tab after the script picks a view", () => {
    const titles = readFileSync(join(process.cwd(), "assets/js/app.js"), "utf8").match(/document\.title = .*/g);
    expect(titles?.length).toBeGreaterThan(0);
    for (const title of titles) expect(title).toMatch(/Flisk/);
  });
});
