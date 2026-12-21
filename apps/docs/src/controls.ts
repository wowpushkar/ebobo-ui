export type Value = string | number | boolean | null;
export type Values = Record<string, Value>;
export type Fields = Record<string, Value | readonly Value[]>;
export type Playground = { fields: Fields; template: string };

export const inputTypeOnly: Record<string, string> = { phoneMask: "tel", passwordToggle: "password" };

export function usesPalette(variant: Value) {
  return variant === "soft" || variant === "solid";
}

export const inputExamples: Record<string, { label: string; placeholder?: string; autoComplete?: string; name?: string }> = {
  email: { label: "Рабочая почта", placeholder: "name@example.org", autoComplete: "email" },
  text: { label: "Имя и фамилия", placeholder: "Анна Петрова", autoComplete: "name", name: "name" },
  password: { label: "Пароль", placeholder: "Введите пароль", autoComplete: "current-password" },
  search: { label: "Поиск заказов", placeholder: "Номер заказа или имя клиента", name: "q" },
  number: { label: "Количество товаров", placeholder: "3", name: "quantity" },
  date: { label: "Дата доставки", name: "deliveryDate" },
  file: { label: "Файл с заказами", name: "orders" },
  tel: { label: "Контактный телефон", placeholder: "+7 (900) 000-00-00", autoComplete: "tel" },
  url: { label: "Сайт компании", placeholder: "https://example.org", autoComplete: "url" },
};

// Changing type selects a fresh example. Changing state keeps the edited placeholder.
export function sampleValues(slug: string, values: Values, name?: string, value?: Value): Values {
  const next = name && value !== undefined ? { ...values, [name]: value } : values;
  if (slug !== "input") return next;
  const preset = inputExamples[String(next.type)];
  return {
    ...next,
    inputLabel: preset.label,
    inputId: "example-" + next.type,
    inputName: preset.name ?? next.type,
    inputMask: next.type === "tel" && next.phoneMask ? "phone-ru" : null,
    inputToggle: next.type === "password" ? next.passwordToggle : null,
    inputMin: next.type === "number" ? 1 : null,
    readOnly: next.type === "file" ? false : next.readOnly,
    submitDisabled: Boolean(next.disabled || (next.type !== "file" && next.readOnly)),
    placeholder: next.type === values.type ? next.placeholder : preset.placeholder ?? null,
    autoComplete: preset.autoComplete ?? null,
  };
}

export function initialValues(fields: Fields): Values {
  return Object.fromEntries(Object.entries(fields).map(([name, field]) =>
    [name, Array.isArray(field) ? field[0] : field]));
}

export function choices(field: Fields[string]): readonly Value[] {
  return typeof field === "boolean" ? [false, true] : Array.isArray(field) ? field : [];
}

// Substitute literal props in the public example, never evaluate user input.
export function exampleCode(template: string, values: Values) {
  if (values.color && !usesPalette(values.variant)) template = template.replace(" color={args.color}", "");
  if (values.inputLabel) {
    template = template.replace("{args.inputLabel}", String(values.inputLabel));
    template = template.replace(/\s+[\w-]+=\{args\.(\w+)\}/g, (attr, key) =>
      values[key] === null || (values[key] === false && key !== "inputToggle") ? "" : attr);
  }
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
    .replace(/args.range \? (\[[^\]]+\]) : (\[[^\]]+\])/g, (_, range, single) => values.range ? range : single)
    .replace(/args.marks \? (\{[^}]+\}) : undefined/g, (_, marks) => values.marks ? marks : "undefined")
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
