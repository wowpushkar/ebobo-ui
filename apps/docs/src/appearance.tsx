import { useState } from "react";
import { Check, Monitor, Moon, RotateCcw, Sun } from "lucide-react";
import { Button, Input, Label, NativeSelect, NativeSelectOption, cn } from "@ebobo/ui";
import { radii, type Density, type Theme } from "@ebobo/tokens";

export const defaults = {
  theme: "system" as Theme,
  density: "comfortable" as Density,
  accent: null as string | null,
  radius: String(radii.base),
  font: "system",
};
const storageKey = "ebobo-docs-appearance";
export function useAppearance() {
  const [settings, setSettings] = useState(() => {
    try {
      return {
        ...defaults,
        ...JSON.parse(localStorage.getItem(storageKey) ?? "{}"),
      } as typeof defaults;
    } catch {
      return defaults;
    }
  });
  const update = (patch: Partial<typeof defaults>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* private browsing */
    }
  };
  return { settings, update };
}
export type Appearance = ReturnType<typeof useAppearance>;
export const fontFamily = (font: string) =>
  font === "serif" ? "Georgia, serif" : font === "mono" ? "ui-monospace, monospace" : undefined;

export function providerCode({ settings: s }: Appearance) {
  return [
    "<EboboProvider",
    '  theme="' + s.theme + '"',
    s.accent && '  accent="' + s.accent + '"',
    '  density="' + s.density + '"',
    '  radius="' + s.radius + '"',
    s.font !== "system" && '  fontFamily="' + fontFamily(s.font) + '"',
    ">",
    "  <App />",
    "</EboboProvider>",
  ]
    .filter(Boolean)
    .join("\n");
}

const swatches = [
  ["Neutral", null],
  ["Синий", "#2563eb"],
  ["Фиолетовый", "#7c3aed"],
  ["Розовый", "#db2777"],
  ["Красный", "#dc2626"],
  ["Оранжевый", "#ea580c"],
  ["Зелёный", "#059669"],
] as const;
const schemes = [
  ["light", "Светлая", Sun],
  ["dark", "Тёмная", Moon],
  ["system", "Как в ОС", Monitor],
] as const;

export function Settings({ appearance }: { appearance: Appearance }) {
  const { settings: s, update } = appearance;
  return (
    <div className="grid min-w-0 gap-4">
      <div className="flex items-center justify-between">
        <strong className="text-sm font-semibold">Внешний вид</strong>
        <Button
          variant="ghost"
          size="xs"
          className="text-muted-foreground"
          onClick={() => update(defaults)}
        >
          <RotateCcw />
          Сбросить
        </Button>
      </div>
      <div role="group" aria-label="Тема" className="flex gap-0.5 rounded-lg bg-muted p-1">
        {schemes.map(([value, name, Icon]) => (
          <button
            key={value}
            aria-pressed={s.theme === value}
            onClick={() => update({ theme: value })}
            className="flex h-8 flex-1 items-center justify-center gap-1 rounded-md text-xs font-medium whitespace-nowrap aria-pressed:bg-background aria-pressed:shadow-sm"
          >
            <Icon size={14} />
            {name}
          </button>
        ))}
      </div>
      <div className="grid gap-3">
        <div className="flex items-center justify-between text-sm font-medium">
          Акцент
          <span className="text-xs font-normal text-muted-foreground">{s.accent ?? "Neutral"}</span>
        </div>
        <div className="flex flex-wrap justify-between gap-1.5">
          {swatches.map(([name, accent]) => (
            <button
              aria-pressed={s.accent === accent}
              aria-label={name}
              title={name}
              key={name}
              className="grid size-6 place-items-center rounded-full bg-foreground text-background ring-offset-background aria-pressed:ring-1 aria-pressed:ring-foreground aria-pressed:ring-offset-2"
              style={{ backgroundColor: accent ?? undefined }}
              onClick={() => update({ accent })}
            >
              {s.accent === accent && <Check size={14} className={cn(accent && "text-white")} />}
            </button>
          ))}
          <label
            title="Свой цвет"
            className="relative size-6 cursor-pointer overflow-hidden rounded-full bg-[conic-gradient(#f43f5e,#eab308,#10b981,#0ea5e9,#8b5cf6,#f43f5e)] focus-within:ring-2"
          >
            <input
              type="color"
              aria-label="Свой цвет"
              className="absolute inset-0 size-full cursor-pointer opacity-0"
              value={s.accent ?? "#171717"}
              onChange={(e) => update({ accent: e.target.value })}
            />
          </label>
        </div>
      </div>
      <div className="grid gap-2.5">
        {(
          [
            [
              "density",
              "Плотность",
              [
                ["comfortable", "Обычная"],
                ["compact", "Компактная"],
              ],
            ],
            [
              "radius",
              "Скругление",
              [
                ["0px", "0 px"],
                ["0.25rem", "4 px"],
                ["0.5rem", "8 px"],
                ["0.625rem", "10 px"],
                ["1rem", "16 px"],
              ],
            ],
            [
              "font",
              "Шрифт",
              [
                ["system", "Системный"],
                ["serif", "С засечками"],
                ["mono", "Моноширинный"],
              ],
            ],
          ] as const
        ).map(([field, label, options]) => (
          <Label key={field} className="flex flex-wrap justify-between">
            {label}
            <NativeSelect
              aria-label={label}
              className="w-40"
              value={s[field]}
              onChange={(e) => update({ [field]: e.target.value })}
            >
              {options.map(([value, title]) => (
                <NativeSelectOption value={value} key={value}>
                  {title}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Label>
        ))}
      </div>
    </div>
  );
}

export function Sandbox({ appearance }: { appearance: Appearance }) {
  const [done, setDone] = useState(false);
  return (
    <div className="grid gap-6 rounded-2xl border p-4 xl:grid-cols-[minmax(260px,1fr)_1fr]">
      <Settings appearance={appearance} />
      <form
        className="flex min-h-44 min-w-0 flex-col justify-center gap-3 rounded-xl bg-muted/60 p-4"
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
      >
        <Label htmlFor="sandbox-name">Название отчёта</Label>
        <Input
          required
          id="sandbox-name"
          className="bg-background"
          defaultValue="Продажи за месяц"
          onChange={() => setDone(false)}
        />
        <Button type="submit">
          {done ? (
            <>
              <Check />
              Готово
            </>
          ) : (
            "Сохранить"
          )}
        </Button>
      </form>
    </div>
  );
}
