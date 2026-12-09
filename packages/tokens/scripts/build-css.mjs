import { writeFile } from "node:fs/promises";
import { colors, controlHeight, cssVariables, font, radius, space } from "../dist/index.js";

function rule(selector, scheme, density) {
  const values = Object.entries(cssVariables(scheme, density));
  return selector + " {\n" + values.map(([key, value]) => "  " + key + ": " + value + ";").join("\n") + "\n}";
}

function group(type, values, serialize) {
  return {
    $type: type,
    ...Object.fromEntries(Object.entries(values).map(([key, value]) => [key, { $value: serialize(value) }])),
  };
}

function rgb(value) {
  return {
    colorSpace: "srgb",
    components: value.slice(1).match(/.{2}/g).map((part) => parseInt(part, 16) / 255),
    hex: value,
  };
}

const dimension = (value) => ({ value, unit: "px" });
const css = [
  rule(':root, [data-ebobo-theme="light"]', "light", "comfortable"),
  rule('[data-ebobo-theme="dark"]', "dark", "comfortable"),
  rule('[data-ebobo-theme="light"][data-ebobo-density="compact"]', "light", "compact"),
  rule('[data-ebobo-theme="dark"][data-ebobo-density="compact"]', "dark", "compact"),
].join("\n\n");

const dtcg = {
  $schema: "https://www.designtokens.org/schemas/2025.10/format.json",
  color: {
    light: group("color", colors.light, rgb),
    dark: group("color", colors.dark, rgb),
  },
  radius: group("dimension", radius, dimension),
  space: group("dimension", space, dimension),
  controlHeight: {
    comfortable: group("dimension", controlHeight.comfortable, dimension),
    compact: group("dimension", controlHeight.compact, dimension),
  },
  font: {
    family: { $type: "fontFamily", $value: font.family.split(", ") },
    size: { $type: "dimension", $value: dimension(font.size) },
    lineHeight: { $type: "number", $value: font.lineHeight },
  },
};

await Promise.all([
  writeFile(new URL("../dist/tokens.css", import.meta.url), css + "\n"),
  writeFile(new URL("../dist/tokens.json", import.meta.url), JSON.stringify(dtcg, null, 2) + "\n"),
]);
