import { writeFile } from "node:fs/promises";
import { colors, controlHeights, font, radii, spacing, tokens } from "../dist/index.js";

const properties = (values) => Object.entries(values).map(([name, value]) => `  --${name}: ${value};\n`).join("");
const rule = (selector, values) => `${selector} {\n${properties(values)}}\n`;
const controls = Object.fromEntries(Object.entries(controlHeights).map(([size, value]) => ["ebobo-control-" + size, value]));

const css = rule(":root", {
  ...colors.light,
  ...controls,
  "ebobo-font-family": font.family,
  "ebobo-spacing": spacing,
  radius: radii.base,
}) + rule('.dark, [data-ebobo-theme="dark"]', colors.dark) + rule('[data-ebobo-theme="light"]', colors.light);

await Promise.all([
  writeFile(new URL("../dist/tokens.css", import.meta.url), css),
  writeFile(new URL("../dist/tokens.json", import.meta.url), JSON.stringify(tokens, null, 2) + "\n"),
]);
