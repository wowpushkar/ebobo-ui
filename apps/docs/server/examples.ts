import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import ts from "typescript";
import { components, type Demo, type Examples, type Part, type Prop } from "../src/catalog.ts";

const ui = resolve(import.meta.dirname, "../../../packages/ui/src");
export const exampleDir = resolve(import.meta.dirname, "../src/examples");

const demos: Record<string, Omit<Demo, "code">[]> = {
  button: [
    { id: "hover", title: "При наведении", text: "Сравни осветление (lighten) и затемнение (darken). Свойство hover у кнопки имеет приоритет над настройками градиента. Без него кнопка наследует эффект темы." },
  ],
  badge: [
    { id: "colors", title: "Цвета статусов", text: "Передай color без variant, чтобы получить мягкую заливку с тонкой обводкой (soft). Для сплошной заливки выбери solid. Оба варианта без color используют gray. Остальные варианты сохраняют цвета темы." },
  ],
  input: [
    { id: "password", title: "Видимость пароля", text: "Нажми на глаз, чтобы показать или скрыть введённый пароль. Кнопка появляется при type=\"password\". Чтобы убрать её, передай passwordToggle={false}." },
    { id: "autofill", title: "Автозаполнение", text: "Выбери сохранённый контакт в подсказках браузера или введи данные вручную. Маска phone-ru принимает номера с +7, с 8 или без кода страны. Для других стран убери свойство mask." },
  ],
  slider: [
    { id: "zoom", title: "С полем ввода", text: "Введи точный масштаб или измени его кнопками с шагом 5%." },
    { id: "price", title: "Диапазон цен", text: "Выбранный диапазон подсвечивается на гистограмме. Минимальный интервал — 5 000 ₽." },
    { id: "quality", title: "Выбор по подписям", text: "Выбери разрешение видео. В режиме «Авто» ручной выбор недоступен." },
    { id: "tracking", title: "Дробный шаг", text: "Меняй расстояние между буквами с шагом 0,01 em." },
    { id: "equalizer", title: "Вертикальные шкалы", text: "Настрой пять частотных полос от −12 до +12 дБ. Сброс вернёт все значения к нулю." },
    { id: "reminder", title: "Обратная шкала", text: "Встреча в 14:00. Чем правее бегунок, тем ближе напоминание к началу встречи." },
  ],
};

function publicSource(file: string) {
  return readFileSync(file, "utf8").trim()
    .replaceAll("@ebobo/ui", "ebobo-ui")
    .replaceAll("@ebobo/tokens", "ebobo-ui/tokens")
    .replaceAll('import.meta.env.BASE_URL + "meridian.html', '"https://denpushkar.ru/ebobo-ui/meridian.html');
}

// Omit the hundreds of shared React DOM attributes, keeping useful input and event props.
const htmlProps = new Set(
  "type disabled required name checked placeholder defaultValue value rows readOnly maxLength min max step onClick onChange autoComplete htmlFor href".split(
    " ",
  ),
);

function getParts(checker: ts.TypeChecker, source: ts.SourceFile): Part[] {
  const parts: Part[] = [];
  for (const symbol of checker.getExportsOfModule(checker.getSymbolAtLocation(source)!)) {
    if (!/^[A-Z]/.test(symbol.name)) continue;
    const sig = checker.getTypeOfSymbolAtLocation(symbol, source).getCallSignatures()[0];
    const param = sig?.getParameters()[0];
    if (!param) continue;
    const root = checker.getTypeOfSymbolAtLocation(param, source);
    const variants = root.isUnion() ? root.types : [root];
    const initial: Record<string, string> = {};
    const binding = sig.getDeclaration()?.parameters[0]?.name;
    if (binding && ts.isObjectBindingPattern(binding)) {
      for (const field of binding.elements) {
        if (field.initializer) initial[field.name.getText()] = field.initializer.getText();
      }
    }
    const props = new Map<string, Prop>();
    for (const variant of variants) {
      for (const field of variant.getProperties()) {
        const name = field.name;
        if (
          /^(_|aria-|data-)/.test(name) ||
          ["key", "ref", "style", "dangerouslySetInnerHTML"].includes(name)
        )
          continue;
        const isHtml = field.declarations?.every((d) =>
          d.getSourceFile().fileName.includes("/@types/react/"),
        );
        const isControl =
          /Input|Textarea|Select|Option|Button|Checkbox|Toggle|Radio|Switch|Slider/.test(symbol.name);
        if (
          isHtml &&
          !(name in initial) &&
          !(isControl && htmlProps.has(name)) &&
          !["children", "className", "htmlFor", "href", "onClick"].includes(name)
        )
          continue;
        if (
          symbol.name.startsWith("ChartLegend") &&
          /^on[A-Z]/.test(name) &&
          !["onClick", "onBBoxUpdate"].includes(name)
        )
          continue;
        const type = checker
          .typeToString(
            checker.getTypeOfSymbolAtLocation(field, source),
            source,
            ts.TypeFormatFlags.NoTruncation,
          )
          .replace(/import\("[^"]+"\)\./g, "")
          .replace(/ \| undefined$/, "");
        if (type === "never" || type === "undefined") continue;
        const existing = props.get(name);
        if (existing) {
          if (!existing.type.split(" | ").includes(type) && existing.type !== type)
            existing.type += " | " + type;
        } else {
          const required = variants.every((v) => {
            const prop = v.getProperty(name);
            return prop && !(prop.flags & ts.SymbolFlags.Optional);
          });
          props.set(name, { name, type, required, initial: initial[name] });
        }
      }
    }
    // Plain HTML wrappers still expose their children and styling hooks.
    if (!props.size) {
      for (const name of ["children", "className"]) {
        const field = root.getProperty(name);
        if (field)
          props.set(name, {
            name,
            type: name === "children" ? "ReactNode" : "string",
            required: !(field.flags & ts.SymbolFlags.Optional),
          });
      }
    }
    const rank = (p: Prop) => (p.required ? 0 : p.initial ? 1 : htmlProps.has(p.name) ? 3 : 2);
    parts.push({ name: symbol.name, props: [...props.values()].sort((a, b) => rank(a) - rank(b)) });
  }
  return parts;
}

export function readExamples(): Examples {
  const file = (name: string) => resolve(ui, "components", name + ".tsx");
  const families = readdirSync(resolve(ui, "components")).filter((f) => f.endsWith(".tsx"));
  const program = ts.createProgram([resolve(ui, "index.ts")], {
    module: ts.ModuleKind.NodeNext,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    target: ts.ScriptTarget.ES2022,
  });
  const checker = program.getTypeChecker();
  const result: Examples = {};
  for (const { slug, title } of components) {
    const code = publicSource(resolve(exampleDir, slug + ".tsx"));
    const imports = ts
      .createSourceFile(slug + ".tsx", code, ts.ScriptTarget.Latest, true)
      .statements.filter(ts.isImportDeclaration)
      .map((node) => node.getText())
      .join("\n");
    const family = slug === "toast" ? "sonner" : slug;
    const source = program.getSourceFile(file(family));
    if (!source && !["date-picker", "data-table", "typography"].includes(slug))
      throw Error("Missing UI module: " + slug);
    const parts = source ? getParts(checker, source) : [];
    const main = slug === "resizable" ? "ResizablePanelGroup" : title.replaceAll(" ", "");
    parts.sort((a, b) => Number(b.name === main) - Number(a.name === main));
    if (source && !parts.length) throw Error("Missing component API: " + slug);
    result[slug] = {
      code, imports, parts,
      demos: demos[slug]?.map(demo => ({
        ...demo, code: publicSource(resolve(exampleDir, slug, demo.id + ".tsx")),
      })),
    };
  }
  for (const name of families) {
    const slug = name === "sonner.tsx" ? "toast" : name.slice(0, -4);
    if (!result[slug]) throw Error("Missing example: " + slug);
  }
  return result;
}
