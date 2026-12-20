import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { Slider } from "@ebobo/ui";
import { sliderScale } from "../dist/lib/slider-scale.js";

test("irregular stops preserve the numerical scale, endpoints and arrow order", () => {
  const scale = sliderScale(-10, 100, null, [60, 35, -20, 2.5, 200, NaN], true);
  assert.deepEqual(scale.ticks, [-10, 2.5, 35, 60, 100]);
  assert.deepEqual([-10, 2, 20, 49, 88].map(scale.snap), [-10, 2.5, 35, 60, 100]);
  assert.equal(scale.adjacent(60, -1), 35);
  assert.equal(scale.adjacent(2.5, 1), 35);
  assert.equal(scale.adjacent(100, 1), 100);
  assert.equal(scale.distance(2.5, 60), 2);
});

test("fractional steps merge with off-grid marks and limit only decorative dots", () => {
  const scale = sliderScale(0, 0.5, 0.1, [0.2, 0.35], true);
  assert.deepEqual(scale.ticks, [0, 0.1, 0.2, 0.3, 0.35, 0.4, 0.5]);
  assert.equal(scale.snap(0.36), 0.35);
  assert.equal(scale.snap(0.3), 0.3);
  assert.equal(scale.adjacent(0.3, 1), 0.35);
  assert.equal(scale.adjacent(0.35, -1), 0.3);
  assert.equal(sliderScale(0, 1, null, [], false).pointerStep, 1);
  const large = sliderScale(0, 1e6, 0.001, [17], true);
  assert.ok(large.ticks.length <= 202 && large.ticks.includes(17));
  assert.equal(large.pointerStep, 0.001);
});

test("marks are optional, styleable and highlighted inside a selected range", () => {
  const plain = render(h(Slider, { defaultValue: [2] }));
  assert.doesNotMatch(plain, /data-slot="slider-marks"/);
  const marks = { 0: 0, 10: null, 25: "Четверть", 60: { label: h("b", null, "Порог"), style: { color: "red" } }, 101: "Лишняя" };
  const html = render(h(Slider, { marks, value: [10, 60], step: null }));
  assert.equal(html.match(/data-slot="slider-mark"/g).length, 5);
  assert.equal(html.match(/data-slot="slider-label"/g).length, 3);
  assert.match(html, /data-value="25" data-active="true" style="left:25%"/);
  assert.match(html, /data-value="0" data-active="false"/);
  assert.match(html, /style="color:red"><b>Порог/);
  assert.doesNotMatch(html, /Лишняя/);
  const hidden = render(h(Slider, { marks, showLabels: false, value: [10, 60], included: false }));
  assert.doesNotMatch(hidden, /data-slot="slider-(range|label)"/);
  assert.match(hidden, /data-value="25" data-active="false"/);
  assert.match(hidden, /data-value="10" data-active="true"/);
});

test("tick positions use the same direction as the thumbs", () => {
  for (const [orientation, dir, inverted, position] of [
    ["horizontal", "ltr", false, "left:25%"],
    ["horizontal", "rtl", false, "left:75%"],
    ["horizontal", "rtl", true, "left:25%"],
    ["vertical", "ltr", false, "top:75%"],
    ["vertical", "rtl", true, "top:25%"],
  ]) {
    const html = render(h(Slider, { orientation, dir, inverted, marks: { 25: "25%" } }));
    assert.ok(html.includes('style="' + position + '"'));
  }
});
