import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { palette, radii, defaultMesh } from "@ebobo/tokens";
import { Badge } from "@ebobo/ui/badge";

const css = readFileSync(new URL("../dist/styles.css", import.meta.url), "utf8");

function luminance(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(pair => {
    const n = parseInt(pair, 16) / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function softInk(hex, dark) {
  const ink = dark ? 255 : 0;
  return "#" + hex.slice(1).match(/../g).map(channel =>
    Math.round(ink * 0.85 + parseInt(channel, 16) * 0.15).toString(16).padStart(2, "0")).join("");
}

test("all palette tones darken monotonically and Badge text has at least 4.5:1 contrast", () => {
  const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  for (const [name, scale] of Object.entries(palette)) {
    assert.deepEqual(Object.keys(scale).map(Number), steps);
    let previous = Infinity;
    for (const step of steps) {
      const current = luminance(scale[step]);
      assert.ok(current < previous, name + step);
      previous = current;
      assert.ok(css.includes(`--ebobo-${name}-${step}:`));
      assert.ok(css.includes(`--ebobo-tone-${step}:var(--ebobo-${name}-${step})`));
    }
    for (const step of [50, 100, 900, 950]) {
      const ink = luminance(softInk(scale[step], step >= 900));
      const bg = luminance(scale[step]);
      assert.ok((Math.max(ink, bg) + .05) / (Math.min(ink, bg) + .05) >= 4.5, name + step);
    }
    for (const [light, dark] of [[0,700], [0,800], [300,950], [200,950]]) {
      const ratio = (luminance(scale[light] ?? "#ffffff") + .05) / (luminance(scale[dark]) + .05);
      assert.ok(ratio >= 4.5, name + " " + light + "/" + dark + " " + ratio);
    }
  }
});

test("Badge keeps its existing default and color selects a soft status without leaking to HTML", () => {
  assert.match(render(h(Badge)), /data-variant="default"/);
  assert.match(render(h(Badge, { variant: "soft" })), /data-ebobo-color="gray"/);
  assert.doesNotMatch(render(h(Badge, { variant: "outline", color: "red" })), /data-ebobo-color| color=/);
  for (const color of Object.keys(palette)) {
    const status = render(h(Badge, { color }, "Статус"));
    assert.match(status, /data-variant="soft"/);
    assert.match(status, /text-black\/85/);
    assert.match(status, /dark:text-white\/85/);
    assert.ok(status.includes('data-ebobo-color="' + color + '"'));
    assert.doesNotMatch(status, / color=|ebobo-primary-image/);
    const link = render(h(Badge, { asChild: true, color, variant: "solid" }, h("a", { href: "/" }, "Статус")));
    assert.match(link, /^<a .*data-variant="solid"/);
    assert.ok(link.includes('data-ebobo-color="' + color + '"'));
  }
});

test("theme defaults set a 16px radius and a lightening hover", () => {
  assert.equal(radii.base, "16px");
  assert.ok(css.includes("--radius:16px"));
  assert.equal(defaultMesh.hover, "lighten");
});
