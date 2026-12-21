import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { Button, buttonVariants } from "@ebobo/ui";

test("primary is implicit and default still resolves to the same styles", () => {
  assert.match(render(h(Button)), /data-variant="primary"/);
  for (const gradient of [undefined, true, false]) {
    const implicit = buttonVariants({ gradient });
    assert.equal(buttonVariants({ variant: "primary", gradient }), implicit);
    assert.equal(buttonVariants({ variant: "default", gradient }), implicit);
    assert.match(implicit, /--ebobo-shadow-primary/);
  }
});

test("the primary shadow token remains independently overridable, including asChild", () => {
  for (const variant of ["outline", "secondary", "ghost", "destructive", "link"]) {
    assert.doesNotMatch(buttonVariants({ variant }), /--ebobo-shadow-primary/);
  }
  assert.match(buttonVariants({ variant: "outline" }), /\bshadow-xs\b/);
  const link = render(h(Button, { asChild: true }, h("a", { href: "/" }, "Открыть")));
  assert.match(link, /--ebobo-shadow-primary/);
  assert.doesNotMatch(link, /\sshadow=/);
});

test("primary paints to the outer edge without repeating the gradient or losing the focus border", () => {
  for (const variant of ["primary", "default"]) {
    for (const gradient of [undefined, true, false]) {
      const html = render(h(Button, { variant, gradient }));
      assert.match(html, /bg-clip-border bg-origin-border bg-no-repeat/);
      assert.doesNotMatch(html, /bg-clip-padding/);
      assert.match(html, /focus-visible:border-ring/);
    }
  }
  assert.match(render(h(Button, { variant: "outline" })), /bg-clip-padding/);
});

test("hover overrides the theme locally on primary buttons and slotted links", () => {
  for (const hover of ["lighten", "darken"]) {
    for (const gradient of [undefined, true, false]) {
      const html = render(h(Button, { hover, gradient, asChild: true }, h("a", { href: "/" }, "Далее")));
      assert.ok(html.includes("--ebobo-button-" + hover));
      assert.match(html, /--ebobo-local-flow:none/);
      assert.doesNotMatch(html, / hover=/);
    }
  }
  assert.doesNotMatch(render(h(Button)), /--ebobo-local-flow:none/);
});
