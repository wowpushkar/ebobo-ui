import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readExamples } from "../server/examples.ts";
import { version } from "../src/access.ts";
import { pages, pageMarkdown } from "../src/catalog.ts";
import { changelog, releaseNotes, releases } from "../src/changelog.ts";

test("the current release appears in the catalogue, MCP and the packaged changelog", () => {
  assert.ok(pages.includes(changelog));
  assert.equal(releases[0].version, version);
  const notes = releaseNotes(releases[0]);
  assert.ok(pageMarkdown(changelog).includes(notes));
  assert.ok(readFileSync(new URL("../../../CHANGELOG.md", import.meta.url), "utf8").includes(notes));
  assert.equal(new Set(changelog.sections.map(s => s.id)).size, releases.length);
});

test("release links point to existing pages and examples", () => {
  const examples = readExamples();
  for (const { groups } of releases) {
    for (const { changes } of groups) {
      for (const [, path] of changes) {
        if (path === "/gradient/") continue;
        const [route, hash] = path.split("#");
        const page = pages.find(p => p.path + "/" === route);
        assert.ok(page, path);
        if (!hash) continue;
        const ids = page.sections.map(s => s.id);
        const example = examples[page.slug];
        if (example) ids.push("example", "variants", "playground", ...(example.demos ?? []).map(d => d.id));
        assert.ok(ids.includes(hash), path);
      }
    }
  }
});
