export type Value = string | number | boolean;
export type Values = Record<string, Value>;
export type Fields = Record<string, Value | readonly Value[]>;
export type Playground = { fields: Fields; template: string };

export function initialValues(fields: Fields): Values {
  return Object.fromEntries(Object.entries(fields).map(([name, field]) =>
    [name, Array.isArray(field) ? field[0] : field]));
}

export function choices(field: Fields[string]): readonly Value[] {
  return typeof field === "boolean" ? [false, true] : Array.isArray(field) ? field : [];
}

// Substitute literal props in the public example, never evaluate user input.
export function exampleCode(template: string, values: Values) {
  if (values.fill !== undefined) {
    const icon = String(values.size).startsWith("icon");
    const gradient = values.variant === "primary" && values.fill !== "project";
    template = template
      .replace(/import \{ ArrowDown \}[^\n]*\n\n/, (line) => icon ? line : "")
      .replace(/\n +gradient=\{[^\n]+/, gradient ? (values.fill === "solid" ? " gradient={false}" : " gradient") : "")
      .replace(/\n +aria-label=\{[^\n]+/, icon ? " aria-label={args.text}" : "")
      .replace(/\{args.size.startsWith[^\n]+/, icon ? "<ArrowDown />" : "{args.text}")
      .replace(" disabled={args.disabled}", values.disabled ? " disabled" : "");
  }
  // Fold static choices before inserting strings so TS never compares disjoint literal types.
  template = template
    .replace(/\{\.\.\.\(args.type === "single" \? (\{.*?\}) : (\{.*?\})\)\}/g,
      (_, single, multiple) => "{..." + (values.type === "single" ? single : multiple) + "}")
    .replace(/args.orientation === "(\w+)" \? ("[^"]+") : ("[^"]+"|undefined)/g,
      (_, direction, yes, no) => values.orientation === direction ? yes : no);
  return template.replace(/=\{args\.(\w+)\}|\bargs\.(\w+)\b/g, (_, prop, expression) => {
    const key = prop ?? expression;
    const value = values[key];
    if (value === undefined) throw Error("Unknown playground field " + key);
    const literal = JSON.stringify(value).replaceAll("<", "\\u003c");
    if (!prop) return literal;
    if (typeof value === "string" && !/["\\<&]/.test(value)) return "=" + literal;
    return "={" + literal + "}";
  });
}
