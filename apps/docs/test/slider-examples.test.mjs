import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import { exampleDir, readExamples } from "../server/examples.ts";
import { components, pageMarkdown } from "../src/catalog.ts";

test("the Slider page and its Markdown include every runnable example with public imports", () => {
  const example = readExamples().slider;
  const page = components.find(c => c.slug === "slider");
  const markdown = pageMarkdown(page, example);
  const files = readdirSync(exampleDir + "/slider").filter(f => f.endsWith(".tsx")).sort();
  assert.deepEqual(example.demos.map(d => d.id + ".tsx").sort(), files);
  assert.equal(new Set(example.demos.map(d => d.id)).size, files.length);
  for (const demo of example.demos) {
    assert.ok(markdown.includes("## " + demo.title));
    assert.ok(markdown.includes(demo.code));
    assert.match(demo.code, /from "ebobo-ui"/);
    assert.doesNotMatch(demo.code, /@ebobo\//);
  }
});
