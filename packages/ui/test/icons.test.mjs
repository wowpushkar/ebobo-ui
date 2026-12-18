import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { Heart } from "lucide-react";
import { IconHeartFilled } from "@tabler/icons-react";
import { FavouriteIcon, Search01Icon } from "@hugeicons/core-free-icons";
import { iconPacks, resolveIconSettings } from "@ebobo/tokens";
import { Button, Checkbox, EboboProvider, Icon, IconProvider, Spinner, createIcon } from "@ebobo/ui";
import * as glyphs from "@ebobo/ui/icons";

for (const pack of Object.keys(iconPacks)) {
  test(pack + " renders every named and dynamic icon in the theme", () => {
    for (const [name, Glyph] of Object.entries(glyphs)) {
      const props = { className: "size-4", "aria-label": name };
      const themed = (node) => render(h(EboboProvider, { iconPack: pack, iconStroke: 1.75 }, node));
      const svg = themed(h(Glyph, props));
      assert.equal(svg, themed(h(Icon, { ...props, name })), name);
      assert.match(svg, /^<svg /);
      assert.equal(svg.match(/<svg /g).length, 1);
      assert.match(svg, /<(path|circle|rect|line|polyline|ellipse)\b/);
      assert.match(svg, /stroke-width="1.75"/);
      assert.ok(svg.includes('data-ebobo-icon="' + pack + '"'), name);
      assert.ok(svg.includes('aria-label="' + name + '"'));
      assert.ok(svg.includes("size-4"));
      assert.doesNotMatch(svg, /aria-hidden="true"|NaN|iconPack=|iconStroke=/);
    }
  });
}

test("pack and stroke cascade independently, siblings keep the project theme", () => {
  const markup = render(h(EboboProvider, { iconPack: "tabler", iconStroke: 1.25 },
    h(IconProvider, { iconPack: "hugeicons" },
      h(Button, { iconStroke: 2.5 }, h(glyphs.Search), h(glyphs.Bell, { iconPack: "lucide", strokeWidth: 3 })),
      h(Spinner, { "aria-label": "Busy" }),
    ),
    h(Checkbox, { defaultChecked: true }),
  ));
  const svg = markup.match(/<svg [^>]+>/g);
  assert.deepEqual(svg.map((s) => [
    s.match(/data-ebobo-icon="([^"]+)"/)[1], s.match(/stroke-width="([^"]+)"/)[1],
  ]), [["hugeicons", "2.5"], ["lucide", "3"], ["hugeicons", "1.25"], ["tabler", "1.25"]]);
  assert.match(svg[2], /role="status"/);
  assert.doesNotMatch(svg[2], /aria-hidden/);
  assert.doesNotMatch(markup, /iconPack=|iconStroke=/i);
});

test("native features stay local to the selected library", () => {
  const settings = {
    lucideProps: { nonScalingStroke: true },
    tablerProps: { stroke: 1, title: "Notify" },
    hugeiconsProps: { primaryColor: "red", altIcon: Search01Icon, showAlt: true },
  };
  const bell = (iconPack) => render(h(glyphs.Bell, { iconPack, ...settings }));
  assert.match(bell("lucide"), /vector-effect="non-scaling-stroke"/);
  assert.match(bell("tabler"), /stroke-width="1"/);
  assert.match(bell("tabler"), /<title>Notify<\/title>/);
  assert.doesNotMatch(bell("tabler"), /data-token-stroke|aria-hidden/);
  assert.match(bell("hugeicons"), /color="red"/);
  assert.equal(bell("hugeicons"), render(h(glyphs.Search, { iconPack: "hugeicons", color: "red" })));
  const Favorite = createIcon({ lucide: Heart, tabler: IconHeartFilled, hugeicons: FavouriteIcon });
  assert.match(render(h(Favorite, { iconPack: "tabler" })), /stroke="none"/);
});

test("the project token applies only when there is no explicit local override", () => {
  for (const iconPack of Object.keys(iconPacks)) {
    assert.match(render(h(glyphs.Check, { iconPack })), /data-token-stroke/);
    const svg = render(h(IconProvider, { iconStroke: 1.5 }, h(glyphs.Check, { iconPack })));
    assert.doesNotMatch(svg, /data-token-stroke/);
    assert.match(svg, /stroke-width="1.5"/);
  }
  assert.deepEqual(resolveIconSettings({}), { iconPack: "lucide", iconStroke: 2 });
  assert.deepEqual(resolveIconSettings({ iconPack: "unknown", iconStroke: 9 }), {
    iconPack: "lucide", iconStroke: 3,
  });
});
