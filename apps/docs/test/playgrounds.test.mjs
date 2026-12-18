import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import ts from "typescript";
import { playground } from "../server/playgrounds.ts";
import { choices, exampleCode, initialValues } from "../src/controls.ts";

test("the public TSX of each control choice typechecks against the UI package", () => {
  const dir = resolve(import.meta.dirname, "../src/examples");
  const files = new Map();
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".tsx"))) {
    const slug = file.slice(0, -4);
    const { template, fields } = playground(slug, readFileSync(resolve(dir, file), "utf8").replaceAll('import.meta.env.BASE_URL + "meridian.html', '"https://denpushkar.ru/ebobo-ui/meridian.html'));
    const initial = initialValues(fields);
    const samples = [initial];
    for (const [name, field] of Object.entries(fields)) {
      const options = typeof field === "string" ? ['"<Button /> & {args.variant}'] : choices(field);
      for (const value of options) {
        if (value !== initial[name]) samples.push({ ...initial, [name]: value });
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
