import { useState } from "react";
import { href } from "./links";
import { Bell, CalendarDays, Check, Download, RotateCcw, Search } from "@ebobo/ui/icons";
import { Button, IconPicker, Input, Label, MeshEditor, NativeSelect, NativeSelectOption, Switch, ThemePicker, resolveThemeSettings, useEboboTheme, cn } from "@ebobo/ui";
import { meshImage, radii, resolveIconSettings, themes, type Density } from "@ebobo/tokens";

export const defaults = {
  ...resolveThemeSettings(),
  density: "comfortable" as Density,
  radius: String(radii.base),
  font: "system",
  ...resolveIconSettings({}),
};
const storageKey = "ebobo-docs-appearance";
export function useAppearance() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
      if (saved.radius === "1rem") saved.radius = "16px";
      return { ...defaults, ...saved, ...resolveThemeSettings(saved), ...resolveIconSettings(saved) } as typeof defaults;
    } catch {
      return defaults;
    }
  });
  const update = (patch: Partial<typeof defaults>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      return true;
    } catch {
      return false;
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
    s.modes[s.palette] === themes[s.palette].mode
      ? '  theme="' + s.palette + '"'
      : '  theme={{ name: "' + s.palette + '", mode: "' + s.modes[s.palette] + '" }}',
    s.accent && '  accent="' + s.accent + '"',
    "mesh" in themes[s.palette] && !s.accent && s.mesh && "  mesh={" + JSON.stringify(s.mesh, null, 2).replaceAll("\n", "\n  ") + "}",
    s.buttonGradient === undefined ? null : s.buttonGradient ? "  buttonGradient" : "  buttonGradient={false}",
    '  density="' + s.density + '"',
    '  radius="' + s.radius + '"',
    '  iconPack="' + s.iconPack + '"',
    '  iconStroke={' + s.iconStroke + '}',
    s.font !== "system" && '  fontFamily="' + fontFamily(s.font) + '"',
    ">",
    "  <App />",
    "</EboboProvider>",
  ]
    .filter(Boolean)
    .join("\n");
}

const swatches = [
  ["Из темы", null],
  ["Синий", "#2563eb"],
  ["Фиолетовый", "#7c3aed"],
  ["Розовый", "#db2777"],
  ["Красный", "#dc2626"],
  ["Оранжевый", "#ea580c"],
  ["Зелёный", "#059669"],
] as const;

export function Settings({ appearance }: { appearance: Appearance }) {
  const { settings: s, update } = appearance;
  const theme = themes[s.palette];
  const base = theme[useEboboTheme()];
  const meshActive = "mesh" in theme && !s.accent;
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
      <ThemePicker value={s} onChange={update} />
      {meshActive && <MeshEditor paletteHref={href("/gradient/")} value={s.mesh} onChange={(mesh) => update({ mesh })} />}
      {"mesh" in theme && s.accent && (
        <Button size="sm" variant="outline" onClick={() => update({ accent: null })}>Вернуть mesh-градиент</Button>
      )}
      <div className="grid gap-3">
        <div className="flex items-center justify-between text-sm font-medium">
          Акцент
          <span className="text-xs font-normal text-muted-foreground">{meshActive ? "Mesh" : (s.accent ?? base).toUpperCase()}</span>
        </div>
        <div className="flex flex-wrap justify-between gap-1.5">
          {swatches.map(([name, accent]) => (
            <button
              aria-pressed={s.accent === accent}
              aria-label={name}
              title={name}
              key={name}
              className="grid size-6 place-items-center rounded-full bg-foreground text-background ring-offset-background aria-pressed:ring-1 aria-pressed:ring-foreground aria-pressed:ring-offset-2"
              style={{ background: accent ?? ("mesh" in theme ? meshImage(s.mesh) : base) }}
              onClick={() => update({ accent })}
            >
              {s.accent === accent && <Check size={14} className={cn(accent ? "text-white" : "text-primary-foreground")} />}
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
              value={s.accent ?? base}
              onChange={(e) => update({ accent: e.target.value })}
            />
          </label>
        </div>
      </div>
      <div className="grid gap-2.5">
        <Label className="min-h-8 justify-between">
          Градиент основных кнопок
          <Switch checked={s.buttonGradient ?? meshActive} onCheckedChange={(buttonGradient) => update({ buttonGradient })} />
        </Label>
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
                ["16px", "16 px"],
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
        <IconPicker iconPack={s.iconPack} iconStroke={s.iconStroke} onChange={update} />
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
        <div className="mb-3 grid gap-3" aria-label="Примеры размеров иконок">
          {[12, 16, 24, 32].map((size) => (
            <div key={size} className="flex items-center justify-between gap-1">
              <span className="w-9 text-xs text-muted-foreground tabular-nums">{size} px</span>
              <Search size={size} />
              <CalendarDays size={size} />
              <Bell size={size} />
              <Download size={size} />
            </div>
          ))}
        </div>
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
