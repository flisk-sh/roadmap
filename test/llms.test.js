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
