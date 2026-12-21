import assert from "node:assert/strict";
import { test } from "node:test";
import { controlShadows, defaultMesh, meshImage, normalizeMesh, resolveTheme, themes } from "@ebobo/tokens";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { Badge, Bubble, BubbleContent, Button, Calendar, EboboProvider, Input, InputGroup, InputGroupInput, Switch, resolveThemeSettings } from "@ebobo/ui";

test("each named theme has a default mode and can override it locally", () => {
  assert.deepEqual(resolveTheme(), { name: "monochrome", mode: "system" });
  assert.equal(resolveTheme("blue-pidorok").mode, "dark");
  assert.equal(resolveTheme("vanilla-pizda").mode, "light");
  assert.deepEqual(resolveTheme({ name: "vanilla-pizda", mode: "dark" }), { name: "vanilla-pizda", mode: "dark" });
  assert.deepEqual(resolveTheme("light"), { name: "monochrome", mode: "light" });
});

test("saved modes are independent, migrate legacy settings and discard invalid values", () => {
  const prior = resolveThemeSettings({ theme: "light", accent: "#2563EB" });
  assert.equal(prior.palette, "blue-pidorok");
  assert.equal(prior.accent, null);
  assert.deepEqual(prior.modes, { monochrome: "system", "blue-pidorok": "light", "vanilla-pizda": "light" });
  const active = resolveThemeSettings({ ...prior, palette: "vanilla-pizda", modes: { ...prior.modes, "vanilla-pizda": "dark" }, accent: "#cc99cc" });
  assert.equal(active.modes["blue-pidorok"], "light");
  assert.equal(active.modes["vanilla-pizda"], "dark");
  assert.equal(active.accent, "#cc99cc");
  assert.deepEqual(resolveThemeSettings({ palette: "bad", modes: { monochrome: "bad" }, accent: "red" }), resolveThemeSettings());
});

test("scoped themes render their own palette, ink and primary shadow without changing the document", () => {
  for (const [name, palette] of Object.entries(themes)) {
    const html = render(h(EboboProvider, { scoped: true, theme: name }, h(Button, null, "Заказать")));
    assert.ok(html.includes('data-ebobo-palette="' + name + '"'));
    assert.ok(html.includes("--primary:" + palette[palette.mode === "dark" ? "dark" : "light"]));
    assert.match(html, /--ebobo-shadow-primary/);
    if ("mesh" in palette) {
      assert.match(html, /--primary-foreground:#000000/);
      assert.ok(html.includes("--ebobo-button-overlay:" + palette.hoverOverlay));
      assert.match(html, /hover:inset-shadow-/);
      for (const color of ["sky", "lavender", "peach", "pink", "vanilla"]) assert.ok(html.includes("--ebobo-mesh-" + color));
    } else assert.match(html, /--ebobo-primary-image:initial/);
  }
  const inherited = render(h(EboboProvider, { scoped: true }, h(Button)));
  assert.doesNotMatch(inherited, /data-ebobo-palette|--primary:/);
});

test("focus uses an accent border and a translucent ring in either mode", () => {
  for (const mode of ["light", "dark"]) {
    for (const [name, palette] of Object.entries(themes)) {
      for (const accent of [undefined, "#2572eb"]) {
        const html = render(h(EboboProvider, { scoped: true, theme: { name, mode }, accent }, h(Input)));
        for (const property of ["--ring", "--sidebar-ring"]) {
          assert.ok(html.includes(property + ":" + (accent ?? palette[mode]) + ";"));
        }
        assert.match(html, /focus-visible:border-ring\s/);
        assert.match(html, /focus-visible:ring-ring\/50\s/);
        assert.match(html, /aria-invalid:ring-destructive/);
      }
    }
  }
});

test("numeric input groups put the translucent focus ring on the wrapper", () => {
  const html = render(h(InputGroup, null, h(InputGroupInput, { type: "number" })));
  const wrapper = html.split(">")[0];
  assert.match(wrapper, /:focus-visible[^"]*:border-ring\s/);
  assert.match(wrapper, /:ring-ring\/50\s/);
});

test("calendar focus raises the day cell above adjacent range buttons", () => {
  const from = new Date(2026, 11, 7);
  const to = new Date(2026, 11, 24);
  const html = render(h(Calendar, { mode: "range", defaultMonth: from, selected: { from, to } }));
  assert.ok(html.includes("group-data-[focused=true]/day:ring-ring/50"));
  const cells = [...html.matchAll(/<td [^>]+data-day="2026-12-(07|16|24)"[^>]*>/g)];
  assert.equal(cells.length, 3);
  for (const [cell] of cells) {
    assert.ok(cell.includes("focus-within:z-20") && cell.includes("data-[focused=true]:z-20"));
  }
});

test("primary uses the same shadow-xs as outline regardless of its fill", () => {
  assert.match(render(h(Button, { variant: "outline" })), /\bshadow-xs\b/);
  assert.equal(controlShadows.primary, "var(--shadow-xs, 0 1px 2px 0 rgb(0 0 0 / 5%))");
});

test("pastel mesh stops, fallback and link ink have readable contrast", () => {
  const { mesh, foreground, ink, light } = themes["vanilla-pizda"];
  const luminance = (hex) => {
    const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
      .map((n) => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4);
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  };
  const contrast = (lighter, darker) => (luminance(lighter) + 0.05) / (luminance(darker) + 0.05);
  for (const stop of [light, ...mesh.match(/#[0-9a-f]{6}/g)]) {
    assert.ok(contrast(stop, foreground) >= 4.5, stop);
  }
  assert.ok(contrast("#ffffff", ink.light) >= 4.5);
  assert.ok(contrast(ink.dark, "#171717") >= 4.5);
});

test("mesh fills cover transparent borders without tiling the opposite edge", () => {
  for (const [component, prefix] of [
    [h(Badge, null, "В работе"), ""],
    [h(Bubble, null, h(BubbleContent, null, "Сообщение")), "*:data-[slot=bubble-content]:"],
    [h(Switch, { checked: true }), "data-checked:"],
  ]) {
    const classes = render(component).match(/class="([^"]+)"/)[1].split(" ");
    for (const rule of ["bg-[image:var(--ebobo-primary-image)]", "bg-origin-border", "bg-no-repeat"]) {
      assert.ok(classes.includes(prefix + rule), prefix + rule);
    }
  }
});

test("mesh edits change radial geometry and base colors, and defaults restore the original CSS", () => {
  const mesh = { sky: { x: 25, y: 30, size: 150, color: "#ccffdd" }, base: { angle: 90, pink: "#fdeef1", stop: 55 } };
  const css = meshImage(mesh);
  assert.match(css, /ellipse 99% 168% at 25% 30%, #ccffdd/);
  assert.match(css, /linear-gradient\(90deg, #ffeac1, #fdeef1 55%, #ffc1af\)/);
  assert.equal(css.match(/radial-gradient/g).length, 4);
  assert.equal(normalizeMesh(defaultMesh), undefined);
  assert.equal(meshImage(defaultMesh), themes["vanilla-pizda"].mesh);
  const html = render(h(EboboProvider, { scoped: true, theme: "vanilla-pizda", mesh }, h(Button)));
  assert.ok(html.includes("--ebobo-primary-image:" + css));
  for (const props of [{ theme: "monochrome" }, { theme: "vanilla-pizda", accent: "#2266ff" }]) {
    assert.ok(!render(h(EboboProvider, { scoped: true, ...props, mesh }, h(Button))).includes("radial-gradient"));
  }
});

test("saved edits are sparse, validated and preserved across theme changes", () => {
  const mesh = {
    sky: { size: 400, x: -30, y: Infinity, color: "red);url(invalid)" },
    peach: { color: "#ABCDEF", size: 100 }, vanilla: null,
    base: { angle: -50, start: "#fff", stop: 72.3 }, rogue: "ignored",
  };
  const expected = { sky: { x: 0, size: 200 }, peach: { color: "#abcdef" }, base: { angle: 0, stop: 72 } };
  assert.deepEqual(normalizeMesh(mesh), expected);
  assert.deepEqual(resolveThemeSettings({ palette: "monochrome", mesh }).mesh, expected);
  assert.doesNotMatch(meshImage(mesh), /url\(|Infinity/);
});

test("mesh hover follows the theme and fill without changing the saved spot colors", () => {
  const mesh = { sky: { x: 25 }, hover: "shade" };
  assert.deepEqual(resolveThemeSettings({ mesh }).mesh, mesh);
  assert.deepEqual(normalizeMesh({ ...mesh, hover: "lighten" }), { sky: { x: 25 } });
  assert.equal(normalizeMesh({ hover: "unknown" }), undefined);
  const scope = (props) => render(h(EboboProvider, { scoped: true, theme: "vanilla-pizda", ...props }, h(Button)));
  assert.match(scope({}), /--ebobo-mesh-flow:none/);
  assert.match(scope({ mesh: { hover: "flow" } }), /--ebobo-mesh-flow:&quot;&quot;/);
  assert.match(scope({ mesh: { hover: "darken" } }), /--ebobo-button-overlay:0 0 0 100vmax rgb\(0 0 0/);
  assert.equal(scope({ mesh: { hover: "darken" } }), scope({ mesh: { hover: "shade" } }));
  assert.match(scope({ mesh }), /--ebobo-mesh-flow:none/);
  assert.match(scope({ buttonGradient: false }), /--ebobo-button-flow:none/);
  assert.match(scope({ accent: "#2266ff" }), /--ebobo-mesh-flow:none/);
  assert.match(scope({ theme: "blue-pidorok" }), /--ebobo-mesh-flow:none/);
  assert.equal(meshImage(mesh), meshImage({ ...mesh, hover: "flow" }));
});

test("flow speed and intensity are bounded, independent and retained under shade", () => {
  assert.equal(normalizeMesh({ speed: 1, intensity: 100 }), undefined);
  assert.equal(normalizeMesh({ speed: NaN, intensity: Infinity }), undefined);
  assert.deepEqual(normalizeMesh({ speed: -1, intensity: 250 }), { speed: 0.25, intensity: 200 });
  assert.deepEqual(normalizeMesh({ speed: 9, intensity: -1 }), { speed: 3, intensity: 0 });
  assert.deepEqual(normalizeMesh({ speed: 1.239, intensity: 81.9 }), { speed: 1.25, intensity: 82 });
  const mesh = { speed: 2, intensity: 50, hover: "shade", peach: { x: 20 } };
  assert.deepEqual(resolveThemeSettings({ mesh }).mesh, mesh);
  assert.equal(meshImage(mesh), meshImage({ peach: { x: 20 } }));
  const renderFlow = (settings) => render(h(EboboProvider, {
    scoped: true, theme: "vanilla-pizda", mesh: settings,
  }, h(Button)));
  const html = renderFlow({ ...mesh, hover: "flow" });
  assert.match(html, /--ebobo-mesh-speed:2;/);
  assert.match(html, /--ebobo-mesh-intensity:0.5;/);
  assert.match(html, /--ebobo-mesh-flow:&quot;&quot;/);
  assert.match(renderFlow({ intensity: 0 }), /--ebobo-mesh-flow:none/);
});

test("both switch variants share the unchecked track color in light and dark modes", () => {
  for (const variant of ["default", "ios"]) {
    for (const size of ["sm", "default"]) {
      const classes = render(h(Switch, { size, variant, checked: false })).match(/class="([^"]+)"/)[1].split(" ");
      assert.deepEqual(classes.filter(c => c.startsWith("dark:data-unchecked:bg-")), ["dark:data-unchecked:bg-muted-foreground/40"]);
      assert.deepEqual(classes.filter(c => c.startsWith("data-unchecked:bg-")), ["data-unchecked:bg-muted-foreground/30"]);
    }
  }
});

test("Vanilla adds a light shadow only to the white switch thumb and keeps the track flat", () => {
  for (const name of Object.keys(themes)) {
    for (const variant of ["default", "ios"]) {
      for (const size of ["sm", "default"]) {
        const html = render(h(EboboProvider, { scoped: true, theme: name }, h(Switch, { size, variant, checked: true })));
        const vanilla = name === "vanilla-pizda";
        assert.ok(html.includes("--ebobo-switch-thumb:" + (vanilla ? "#ffffff" : "initial")));
        assert.ok(html.includes("data-checked:bg-[var(--ebobo-switch-thumb,var(--primary-foreground))]"));
        assert.ok(html.includes("--ebobo-switch-shadow:" + (vanilla ? "0 0 #0000" : "initial")));
        assert.ok(html.includes("--ebobo-switch-ring:" + (vanilla ? "0px" : "initial")));
        assert.ok(html.includes("--ebobo-switch-thumb-shadow:" + (vanilla ? "0 1px 2px rgb(0 0 0 / 12%)" : "initial")));
        const track = html.match(/<button[^>]+data-slot="switch"[^>]*>/)[0];
        const thumb = html.match(/<span[^>]+data-slot="switch-thumb"[^>]*>/)[0];
        assert.ok(track.includes("shadow-[var(--ebobo-switch-shadow,var(--shadow-xs))]"));
        assert.doesNotMatch(track, /--ebobo-switch-thumb-shadow/);
        const fallback = variant === "ios" ? "var(--shadow-xs)" : "0_0_#0000";
        assert.ok(thumb.includes("shadow-[var(--ebobo-switch-thumb-shadow," + fallback + ")]"));
        assert.match(html, /focus-visible:ring-ring\/50/);
      }
    }
  }
});
