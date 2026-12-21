"use client";

import { meshImage, normalizeMesh, themes, type MeshSettings, type Theme, type ThemeName } from "@ebobo/tokens";
import { Monitor, Moon, Sun } from "./icons.js";
import { cn } from "./lib/utils.js";

export type ThemeSettings = {
  palette: ThemeName;
  modes: Record<ThemeName, Theme>;
  accent: string | null;
  buttonGradient?: boolean;
  mesh?: MeshSettings;
};

const names = Object.keys(themes) as ThemeName[];
const modes = [
  ["system", "Как в ОС", Monitor],
  ["light", "Светлый", Sun],
  ["dark", "Тёмный", Moon],
] as const;

export function resolveThemeSettings(saved: Partial<ThemeSettings> & { theme?: unknown } = {}): ThemeSettings {
  const accent = typeof saved.accent === "string" && /^#[\da-f]{6}$/i.test(saved.accent)
    ? saved.accent.toLowerCase() : null;
  const preset = saved.palette ? undefined : names.find((name) => !("mesh" in themes[name]) && themes[name].light === accent);
  const palette = saved.palette && names.includes(saved.palette) ? saved.palette : preset ?? "monochrome";
  const preferences = Object.fromEntries(names.map((name) => {
    const mode = saved.modes?.[name] ?? (name === palette ? saved.theme : undefined);
    return [name, modes.some(([id]) => id === mode) ? mode : themes[name].mode];
  })) as ThemeSettings["modes"];
  return {
    palette, modes: preferences, accent: preset === palette ? null : accent,
    mesh: normalizeMesh(saved.mesh),
    buttonGradient: typeof saved.buttonGradient === "boolean" ? saved.buttonGradient : undefined,
  };
}

export function ThemePicker({ value, onChange }: {
  value: ThemeSettings;
  onChange: (value: ThemeSettings) => void;
}) {
  return (
    <div role="group" aria-label="Тема" className="grid gap-1.5">
      {names.map((name) => {
        const selected = name === value.palette;
        const theme = themes[name];
        const choose = (mode?: Theme) => {
          const keepOverrides = selected && mode !== undefined;
          onChange({
            palette: name, mesh: value.mesh,
            modes: { ...value.modes, [name]: mode ?? value.modes[name] },
            accent: keepOverrides ? value.accent : null,
            buttonGradient: keepOverrides ? value.buttonGradient : undefined,
          });
        };
        return (
          <div key={name} className={cn("flex min-w-0 items-center gap-1 rounded-lg border p-1", selected && "border-foreground")}>
            <button type="button" className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-md px-1.5 text-xs font-medium hover:bg-muted"
              aria-pressed={selected} onClick={() => choose()}>
              <span className="h-5 w-7 shrink-0 rounded ring-1 ring-foreground/10" style={{ background: "mesh" in theme ? meshImage(value.mesh) : theme.light }} />
              {name}
            </button>
            <div className="flex gap-0.5 rounded-md bg-muted p-0.5" role="group" aria-label={"Режим " + name}>
              {modes.map(([mode, label, Glyph]) => (
                <button key={mode} type="button" title={label} aria-label={name + " · " + label}
                  aria-pressed={value.modes[name] === mode} onClick={() => choose(mode)}
                  className="grid size-7 place-items-center rounded-sm text-muted-foreground hover:text-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-sm">
                  <Glyph size={15} />
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
