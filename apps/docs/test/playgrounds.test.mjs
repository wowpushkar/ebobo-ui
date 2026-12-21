import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import ts from "typescript";
import { playground } from "../server/playgrounds.ts";
import { choices, exampleCode, initialValues, inputTypeOnly, sampleValues } from "../src/controls.ts";

test("the Badge constructor emits color only for palette variants", () => {
  const { fields, template } = playground("badge", "");
  const initial = initialValues(fields);
  assert.match(exampleCode(template, initial), /variant="soft" color="blue"/);
  for (const variant of choices(fields.variant)) {
    const code = exampleCode(template, { ...initial, color: "red", variant });
    assert.equal(code.includes('color="red"'), ["solid", "soft"].includes(variant));
  }
});

test("Input variants use matching labels, placeholders and autocomplete in the preview and copied TSX", () => {
  const source = readFileSync(new URL("../src/examples/input.tsx", import.meta.url), "utf8");
  const { fields, template } = playground("input", source);
  const initial = sampleValues("input", initialValues(fields));
  const labels = new Set();
  for (const type of choices(fields.type)) {
    const args = sampleValues("input", initial, "type", type);
    const code = exampleCode(template, args);
    assert.ok(code.includes(`<Label htmlFor="example-${type}">${args.inputLabel}</Label>`));
    assert.ok(code.includes(`id="example-${type}"`));
    assert.ok(code.includes(`type="${type}"`));
    assert.ok(code.includes(`name="${args.inputName}"`));
    assert.match(code, /<form .*autoComplete="on"/);
    assert.match(code, /type="submit"/);
    assert.match(code, /event.preventDefault\(\)/);
    assert.equal(code.includes('mask="phone-ru"'), type === "tel");
    assert.equal(code.includes("min={1}"), type === "number");
    assert.ok(args.inputLabel && !labels.has(args.inputLabel));
    labels.add(args.inputLabel);
    if (type !== "email") assert.doesNotMatch(code, /Рабочая почта|name@example.org|autoComplete="email"/);
    if (type === "date" || type === "file") assert.doesNotMatch(code.split("<Input")[1], /placeholder=|autoComplete=/);
    else assert.ok(code.includes(`placeholder="${args.placeholder}"`));
    if (type === "password") {
      assert.match(code, /autoComplete="current-password"/);
      assert.match(code, /passwordToggle=\{true\}/);
      const hidden = sampleValues("input", args, "passwordToggle", false);
      assert.match(exampleCode(template, hidden), /passwordToggle=\{false\}/);
    } else assert.doesNotMatch(code, /passwordToggle/);
  }
  const edited = sampleValues("input", initial, "placeholder", "Ваша почта");
  assert.equal(sampleValues("input", edited, "disabled", true).placeholder, "Ваша почта");
  assert.equal(sampleValues("input", edited, "type", "password").placeholder, "Введите пароль");
});

test("the public TSX of each control choice typechecks against the UI package", () => {
  const dir = resolve(import.meta.dirname, "../src/examples");
  const files = new Map();
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".tsx"))) {
    const slug = file.slice(0, -4);
    const { template, fields } = playground(slug, readFileSync(resolve(dir, file), "utf8").replaceAll('import.meta.env.BASE_URL + "meridian.html', '"https://denpushkar.ru/ebobo-ui/meridian.html'));
    const initial = sampleValues(slug, initialValues(fields));
    const samples = [initial];
    for (const [name, field] of Object.entries(fields)) {
      const options = typeof field === "string" ? ['"<Button /> & {args.variant}'] : choices(field);
      for (const value of options) {
        const base = inputTypeOnly[name] ? sampleValues(slug, initial, "type", inputTypeOnly[name]) : initial;
        if (value !== initial[name]) samples.push(sampleValues(slug, base, name, value));
      }
    }
    assert.ok(samples.length > 1, slug);
    for (const [index, values] of samples.entries()) {
      const code = exampleCode(template, values);
      if (index) assert.notEqual(code, exampleCode(template, initial), slug + " unused field " + index);
      files.set(resolve(dir, slug + "." + index + ".tsx"), code);
    }
  }
  const options = {
    strict: true, noEmit: true, skipLibCheck: true, target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, jsx: ts.JsxEmit.ReactJSX,
  };
  const host = ts.createCompilerHost(options);
  const getSourceFile = host.getSourceFile;
  host.getSourceFile = (name, ...args) => files.has(name)
    ? ts.createSourceFile(name, files.get(name), options.target, true)
    : getSourceFile(name, ...args);
  const program = ts.createProgram([...files.keys()], options, host);
  const errors = ts.getPreEmitDiagnostics(program).map(({ file, messageText }) =>
    file?.fileName.split("/").pop() + " " + ts.flattenDiagnosticMessageText(messageText, " "));
  assert.equal(errors.length, 0, [...new Set(errors.map((e) => e.replace(/\.\d+\.tsx/g, "")))].join("\n"));
});
