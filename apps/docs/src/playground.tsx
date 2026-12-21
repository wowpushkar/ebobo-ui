import { lazy, Suspense, useState, useEffect, type ComponentType } from "react";
import {
  Button, CodeBlock, CodeBlockContent, EboboProvider, Input, Label, NativeSelect,
  NativeSelectOption, Switch, useIconSettings, type IconPack, type MeshSettings, type ThemeSettings, type ThemeName, cn,
} from "@ebobo/ui";
import { ChevronUp, CodeXml, RotateCcw } from "@ebobo/ui/icons";
import { iconPacks, themes } from "@ebobo/tokens";
import playgrounds from "virtual:playgrounds";
import { type Example } from "./catalog";
import { choices, exampleCode, initialValues, inputTypeOnly, sampleValues, usesPalette, type Value, type Values, type Fields } from "./controls";
import { CopyCode } from "./ui";

type Configured = ComponentType<{ args: Values; prefix: string }>;
const demos = import.meta.glob<{ default: ComponentType }>("./examples/*.tsx");
const configured = import.meta.glob<{ default: Configured }>("./examples/*.tsx", { query: "?play" });
const examples = Object.fromEntries(Object.keys(playgrounds).map((slug) => {
  const path = "./examples/" + slug + ".tsx";
  return [slug, { Demo: lazy(demos[path]), Sample: lazy(configured[path]) }];
}));

const modes = { example: "Пример", playground: "Конструктор", variants: "Все варианты" };
type Mode = keyof typeof modes;
const title: Record<string, string> = {
  text: "Текст", title: "Заголовок", fill: "Заливка", invalid: "aria-invalid", phoneMask: "Маска +7",
  passwordToggle: "Кнопка показа пароля",
};
const fills: Record<string, string> = { project: "Из темы", solid: "Сплошная", gradient: "Градиент" };
function display(name: string, value: Value) {
  if (name === "step" && value === null) return "null · по рискам";
  return name === "fill" ? fills[String(value)] : String(value);
}

function Options({ label, options, value, onChange }: {
  label: string; options: readonly Value[]; value: Value; onChange: (value: Value) => void;
}) {
  return (
    <NativeSelect className="w-full" size="sm" aria-label={title[label] ?? label} value={String(value)}
      onChange={(e) => onChange(options[e.target.selectedIndex])}>
      {options.map((option) => (
        <NativeSelectOption value={String(option)} key={String(option)}>
          {display(label, option)}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}

function Controls({ fields, values, update, compare }: {
  fields: Fields; values: Values; update: (name: string, value: Value) => void; compare?: string;
}) {
  const visible = Object.entries(fields).filter(([key]) => key !== compare);
  if (!visible.length) return null;
  return (
    <div role="group" aria-label="Свойства примера" className="flex flex-wrap items-end gap-x-4 gap-y-3 border-t p-4">
      {visible.map(([key, field]) => {
        const label = title[key] ?? key;
        const value = values[key];
        if (key === "color") {
          return (
            <div key={key} className="grid flex-[2_1_16rem] gap-1.5" role="group" aria-label="Цвет метки">
              <span className="text-xs">color · {value}</span>
              <div className="flex flex-wrap gap-1">
                {choices(field).map(option => (
                  <button type="button" key={String(option)} title={String(option)} aria-label={String(option)}
                    aria-pressed={option === value} onClick={() => update(key, option)}
                    className="grid h-8 min-w-6 flex-1 place-content-center rounded-md aria-pressed:ring-1 aria-pressed:ring-foreground">
                    <span className="size-5 rounded-full" style={{ backgroundColor: `var(--ebobo-${option}-500)` }} />
                  </button>
                ))}
              </div>
            </div>
          );
        }
        if (typeof field === "boolean") {
          return (
            <Label key={key} className="h-8 text-xs">
              <Switch size="sm" checked={Boolean(value)} onCheckedChange={(checked) => update(key, checked)} />
              {label}
            </Label>
          );
        }
        return (
          <Label key={key} className="grid min-w-0 flex-[1_1_7rem] gap-1.5 text-xs">
            {label}
            {typeof field === "string" ? (
              <Input className="h-8" value={String(value)} onChange={(e) => update(key, e.target.value)} />
            ) : (
              <Options label={key} options={choices(field)} value={value} onChange={(v) => update(key, v)} />
            )}
          </Label>
        );
      })}
    </div>
  );
}

function withSettings(code: string, pack?: IconPack, theme?: ThemeName, mode?: string, mesh?: MeshSettings) {
  if (!pack && !theme) return code;
  const provider = theme ? "EboboProvider" : "IconProvider";
  const props = [
    theme && "scoped",
    theme && (mode === themes[theme].mode
      ? 'theme="' + theme + '"'
      : 'theme={{ name: "' + theme + '", mode: "' + mode + '" }}'),
    mesh && "mesh={" + JSON.stringify(mesh) + "}",
    pack && 'iconPack="' + pack + '"',
  ].filter(Boolean).join(" ");
  return 'import { ' + provider + ' } from "ebobo-ui";\n' +
    code.replace("export default function Example()", "function Example()") +
    '\n\nexport default function Preview() {\n  return (\n    <' + provider + ' ' + props +
    '>\n      <Example />\n    </' + provider + '>\n  );\n}';
}

function currentMode(): Mode {
  if (location.hash === "#playground") return "playground";
  if (location.hash === "#variants") return "variants";
  return "example";
}

export function Preview({ slug, example, project }: { slug: string; example: Example; project: ThemeSettings }) {
  const { Demo, Sample } = examples[slug];
  const { fields, template } = playgrounds[slug];
  const [values, setValues] = useState(() => sampleValues(slug, initialValues(fields)));
  const [mode, setMode] = useState(currentMode);
  const [expanded, setExpanded] = useState(false);
  const [key, setKey] = useState(0);
  const [pack, setPack] = useState<IconPack>();
  const [theme, setTheme] = useState<ThemeName>();
  const localTheme = theme && { name: theme, mode: project.modes[theme] };
  const localMesh = theme && "mesh" in themes[theme] ? project.mesh : undefined;
  const { iconPack } = useIconSettings();
  const hasIcons = example.imports.includes("ebobo-ui/icons") ||
    example.parts.some((part) => part.props.some((p) => p.name === "iconPack"));
  const comparing = mode === "variants";
  const axes = Object.keys(fields).filter((name) => choices(fields[name]).length > 1 &&
    (!inputTypeOnly[name] || values.type === inputTypeOnly[name]) && (name !== "readOnly" || values.type !== "file"));
  const first = ["color", "variant", "size", "type", "orientation"].find((name) => axes.includes(name)) ?? axes[0];
  const [axis, setAxis] = useState(first);
  const primary = values.variant === "primary" || (comparing && axis === "variant");
  const visible = { ...fields };
  if (slug === "badge" && !usesPalette(values.variant) && !(comparing && axis === "variant")) delete visible.color;
  if (slug === "input" && (values.placeholder === null || (comparing && axis === "type"))) delete visible.placeholder;
  if (slug === "input" && !(comparing && axis === "type")) {
    for (const [name, type] of Object.entries(inputTypeOnly)) {
      if (values.type !== type) delete visible[name];
    }
    if (values.type === "file") delete visible.readOnly;
  }
  if (slug === "slider" && values.range && axis !== "value") delete visible.value;
  if (slug === "button" && !primary) {
    delete visible.fill;
  }
  useEffect(() => {
    const handleHash = () => {
      if (["#example", "#playground", "#variants"].includes(location.hash)) setMode(currentMode());
    };
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  function changeMode(next: Mode) {
    setMode(next);
    if (location.hash !== "#" + next) history.replaceState(null, "", "#" + next);
  }
  function update(name: string, value: Value) {
    setValues((old) => sampleValues(slug, old, name, value));
    if (slug === "badge" && name === "variant" && !usesPalette(value)) setAxis("variant");
    if (name === "variant" && value !== "primary" && axis === "fill") setAxis(first);
    if (name === "type" && inputTypeOnly[axis] && value !== inputTypeOnly[axis]) setAxis(first);
    if (name === "type" && value === "file" && axis === "readOnly") setAxis(first);
    // Reset uncontrolled Radix state without interrupting text input.
    if (typeof fields[name] !== "string") setKey((n) => n + 1);
  }
  function reset() {
    setKey((n) => n + 1);
    setValues(sampleValues(slug, initialValues(fields)));
    setAxis(first);
    setPack(undefined);
    setTheme(undefined);
  }
  function codeFor(args: Values) {
    return withSettings(exampleCode(template, args), pack, theme, localTheme?.mode, localMesh);
  }
  const code = mode === "example" ? withSettings(example.code, pack, theme, localTheme?.mode, localMesh) : codeFor(values);
  const resetLabel = mode === "example" ? "Перезапустить пример" : "Сбросить настройки примера";
  return (
    <section id="example" className="mt-7 min-w-0 rounded-2xl border">
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5">
        <div role="group" aria-label="Просмотр компонента" className="flex max-w-full rounded-lg bg-muted p-0.5">
          {Object.entries(modes).map(([id, label]) => (
            <button type="button" key={id} id={id === "example" ? undefined : id}
              aria-pressed={id === mode} onClick={() => changeMode(id as Mode)}
              className="h-7 rounded-md px-2 text-xs font-medium text-muted-foreground hover:text-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-xs">
              {label}
            </button>
          ))}
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-1 text-muted-foreground">
          <Button size="icon-sm" variant="ghost" title={resetLabel} aria-label={resetLabel} onClick={reset}>
            <RotateCcw />
          </Button>
          {!comparing && <CopyCode value={code} />}
        </div>
      </div>
      <div className="preview-settings">
        <Label className="grid min-w-0 gap-1.5 text-xs text-muted-foreground">
          Тема
          <NativeSelect className="w-full text-foreground" size="sm" aria-label="Тема" value={theme ?? ""}
            onChange={(e) => setTheme((e.target.value || undefined) as ThemeName | undefined)}>
            <NativeSelectOption value="">{project.palette} (из проекта)</NativeSelectOption>
            {Object.keys(themes).map((name) =>
              <NativeSelectOption key={name} value={name}>{name}</NativeSelectOption>)}
          </NativeSelect>
        </Label>
        {hasIcons && (
          <Label className="grid min-w-0 gap-1.5 text-xs text-muted-foreground">
            Набор иконок
            <NativeSelect className="w-full text-foreground" size="sm" aria-label="Набор иконок" value={pack ?? ""}
              onChange={(e) => setPack((e.target.value || undefined) as IconPack | undefined)}>
              <NativeSelectOption value="">{iconPacks[iconPack]} (из проекта)</NativeSelectOption>
              {Object.entries(iconPacks).map(([id, name]) =>
                <NativeSelectOption key={id} value={id}>{name}</NativeSelectOption>)}
            </NativeSelect>
          </Label>
        )}
        {comparing && (
          <Label className="grid min-w-0 gap-1.5 text-xs text-muted-foreground">
            Сравнить по
            <Options label="Сравнить по" options={axes.filter((id) => id in visible)} value={axis}
              onChange={(v) => {
                if (slug === "badge" && v === "color" && !usesPalette(values.variant)) update("variant", "soft");
                setAxis(String(v));
              }} />
          </Label>
        )}
      </div>
      <Suspense fallback={<div className="stage text-sm text-muted-foreground">Загрузка…</div>}>
        <EboboProvider scoped theme={localTheme} mesh={localMesh} iconPack={pack} key={key}>
          {comparing ? (
            <div className={cn("grid gap-2 p-3", compact.has(slug) && "grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))]")}>
              {choices(fields[axis]).map((value, i) => {
                const args = sampleValues(slug, values, axis, value);
                return (
                  <div key={axis + i} className="min-w-0 rounded-xl border">
                    <div className="flex items-center justify-between gap-1 pl-3 pr-1 pt-1 text-xs text-muted-foreground">
                      <button type="button" title="Открыть в конструкторе" className="font-mono hover:underline"
                        onClick={() => { update(axis, value); changeMode("playground"); }}>
                        {axis} = {display(axis, value)}
                      </button>
                      <CopyCode value={codeFor(args)} />
                    </div>
                    <div className="stage sample" data-example={slug}>
                      <Sample args={args} prefix={"sample-" + i + "-"} />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="stage" data-example={slug} key={mode}>
              {mode === "example" ? <Demo /> : <Sample args={values} prefix="preview-" />}
            </div>
          )}
        </EboboProvider>
      </Suspense>
      {mode !== "example" && <Controls fields={visible} values={values} update={update} compare={comparing ? axis : undefined} />}
      {!comparing && (
        <div className="relative overflow-hidden rounded-b-2xl border-t bg-muted/60">
          <div id="example-code" className={expanded ? "max-h-[36rem] overflow-auto" : "h-28 overflow-hidden"} inert={!expanded}>
            <CodeBlock className="rounded-none border-0 !bg-transparent">
              <CodeBlockContent language="tsx" className="text-[13px] leading-6" lineNumbers>{code}</CodeBlockContent>
            </CodeBlock>
          </div>
          <div className={cn("flex items-center justify-center p-3", !expanded && "absolute inset-0 bg-linear-to-b from-transparent via-background/65 to-background/95")}>
            <Button size="sm" variant="outline" aria-expanded={expanded} aria-controls="example-code" onClick={() => setExpanded(!expanded)}>
              {expanded ? <><ChevronUp />Свернуть код</> : <><CodeXml />Показать код</>}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}

const compact = new Set([
  "avatar", "badge", "button", "checkbox", "icon", "kbd", "native-select", "select",
  "separator", "spinner", "switch", "toggle", "tooltip", "popover", "sheet", "dialog",
  "alert-dialog", "drawer", "hover-card", "dropdown-menu", "date-picker",
]);
