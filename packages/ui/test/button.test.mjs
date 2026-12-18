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

test("only primary has the tinted shadow, including asChild", () => {
  for (const variant of ["outline", "secondary", "ghost", "destructive", "link"]) {
    assert.doesNotMatch(buttonVariants({ variant }), /--ebobo-shadow-primary/);
  }
  assert.match(buttonVariants({ variant: "outline" }), /\bshadow-xs\b/);
  const link = render(h(Button, { asChild: true }, h("a", { href: "/" }, "Открыть")));
  assert.match(link, /--ebobo-shadow-primary/);
  assert.doesNotMatch(link, /\sshadow=/);
});
