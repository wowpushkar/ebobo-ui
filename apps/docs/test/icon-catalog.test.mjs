import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HugeiconsIcon } from "@hugeicons/react";
import * as roles from "@ebobo/ui/icons";
import { buildIndex } from "../server/icon-catalog.ts";
import { filled, packages, snippet } from "../src/icon-data.ts";
import { matchComparisons, ranker } from "../src/icon-search.ts";

const require = createRequire(import.meta.url);
const { entries, chunks, comparisons } = buildIndex();
const triples = comparisons.map((ids) => ids.map((id) => entries[id]));

for (const [pack, source] of Object.entries(packages)) {
  test(pack + " covers every official icon exactly once and renders it", () => {
    const library = require(source);
    const expected = new Set(Object.values(pack === "hugeicons" ? library : library.icons));
    const icons = entries.filter((icon) => icon.pack === pack);
    assert.equal(icons.length, expected.size);
    for (const icon of icons) {
      const glyph = library[icon.name];
      assert.ok(expected.delete(glyph), icon.name);
      assert.equal(chunks[icon.chunk].pack, pack);
      assert.ok(chunks[icon.chunk].names.includes(icon.name), icon.name);
      assert.ok(icon.category);
      const element = pack === "hugeicons"
        ? createElement(HugeiconsIcon, { icon: glyph }) : createElement(glyph);
      assert.match(renderToStaticMarkup(element), /^<svg\b/, icon.name);
    }
    assert.equal(expected.size, 0);
  });
}

test("search handles Russian terms, tags, aliases and style variants", () => {
  const match = (pack, name, query) => ranker(query)(entries.find((i) => i.pack === pack && i.name === name));
  assert.equal(match("lucide", "Search", "поиск"), 1);
  assert.ok(match("lucide", "House", "Home") >= 0);
  assert.ok(match("tabler", "IconSearch", "magnifier") >= 0);
  assert.ok(match("hugeicons", "ClockHour2Icon", "ClockHourTwoIcon") >= 0);
  assert.equal(match("hugeicons", "ArrowDown01Icon", "стрелка вниз"), 1);
  assert.ok(match("tabler", "IconHeartFilled", "heart") < match("tabler", "IconHeartBrokenFilled", "heart"));
  assert.equal(match("tabler", "IconArrowDown", "icon-arrow-down"), 0);
  assert.equal(match("lucide", "Star", "not-an-icon-name"), -1);
});

test("copied JSX uses native props, including filled and colliding names", () => {
  const code = (pack, name) => snippet({ pack, name }, 32, 1.75);
  assert.match(code("lucide", "Search"), /<Search size=\{32\} strokeWidth=\{1.75\}/);
  assert.match(code("tabler", "IconSearch"), /<IconSearch size=\{32\} stroke=\{1.75\}/);
  assert.equal(filled({ pack: "tabler", name: "IconHeartFilled" }), true);
  assert.doesNotMatch(code("tabler", "IconHeartFilled"), /stroke/);
  assert.match(code("hugeicons", "Search01Icon"), /<HugeiconsIcon icon=\{Search01Icon\} size=\{32\} strokeWidth=\{1.75\}/);
  assert.match(code("hugeicons", "HugeiconsIcon"), /HugeiconsIcon as HugeiconsLogo.*\n\n<HugeiconsIcon icon=\{HugeiconsLogo\}/);
});

test("comparisons contain three outline icons in column order and match every UI role", () => {
  const lucide = require(packages.lucide);
  const byGlyph = new Map();
  for (const row of triples) {
    assert.deepEqual(row.map((entry) => entry.pack), ["lucide", "tabler", "hugeicons"]);
    assert.ok(!row.some(filled));
    byGlyph.set(lucide[row[0].name], row);
  }
  assert.equal(byGlyph.size, triples.length);
  const drawing = (element) => renderToStaticMarkup(element).replace(/^<svg[^>]*>/, "");
  for (const [name, role] of Object.entries(roles)) {
    const row = byGlyph.get(lucide[name]);
    assert.ok(row, name);
    for (const { pack, name: symbol } of row) {
      const source = require(packages[pack])[symbol];
      const preview = pack === "hugeicons" ? createElement(HugeiconsIcon, { icon: source, strokeWidth: 1.75 })
        : createElement(source, pack === "tabler" ? { stroke: 1.75 } : { strokeWidth: 1.75 });
      assert.equal(drawing(preview), drawing(createElement(role, { iconPack: pack, iconStroke: 1.75 })), name + " " + pack);
    }
  }
});

test("search and category filters preserve complete comparison rows", () => {
  const names = (query, category = "") =>
    matchComparisons(triples, category, query).matches[0]?.map((entry) => entry.name);
  assert.deepEqual(names("поиск"), ["Search", "IconSearch", "Search01Icon"]);
  assert.deepEqual(names("IconHome"), ["House", "IconHome", "Home01Icon"]);
  assert.deepEqual(names("IconPhoto"), ["Image", "IconPhoto", "Image01Icon"]);
  assert.deepEqual(names("стрелка вниз", "Стрелки"), ["ArrowDown", "IconArrowDown", "ArrowDown02Icon"]);
  assert.deepEqual(names("ArrowDown01Icon"), ["ChevronDown", "IconChevronDown", "ArrowDown01Icon"]);
  assert.equal(names("no-such-icon-123456"), undefined);
});
