import { useEffect, useState } from "react";
import {
  Button, IconPicker, Input, Label, MeshEditor, Separator, Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader,
  SheetTitle, Slider, Switch, ToggleGroup, ToggleGroupItem, useResolvedTheme, useEboboTheme,
  resolveThemeSettings, ThemePicker, type ThemeSettings,
} from "@ebobo/ui";
import { meshImage, resolveIconSettings, themes, type IconPack } from "@ebobo/tokens";
import { SelectField } from "./fields";
import { readStore, writeStore } from "./data";

type Typeface = "system" | "rounded" | "serif";

type Appearance = ThemeSettings & {
  density: "comfortable" | "compact";
  typeface: Typeface;
  radius: number;
  compare: boolean;
  iconPack: IconPack;
  iconStroke: number;
};

const initialAppearance: Appearance = {
  ...resolveThemeSettings(), density: "comfortable", typeface: "system", radius: 16, compare: true,
  ...resolveIconSettings({}),
};
export const fonts: Record<Typeface, string> = {
  system: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  rounded: '"Avenir Next", "Segoe UI", system-ui, sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
};
const appearancesKey = "meridian-ebobo-appearance-v1";
export function useAppearance() {
  const [appearance, setAppearance] = useState(() => {
    const saved = readStore(appearancesKey, initialAppearance) ?? initialAppearance;
    return { ...initialAppearance, ...saved, ...resolveThemeSettings(saved), ...resolveIconSettings(saved) };
  });
  const dark = useResolvedTheme(appearance.modes[appearance.palette]) === "dark";

  useEffect(() => {
    document.documentElement.style.setProperty("--card-radius", appearance.radius + "px");
    writeStore(appearancesKey, appearance);
  }, [appearance]);

  return { appearance, setAppearance, dark };
}

const accents = [
  { title: "Из темы", value: null },
  { title: "Лайм", value: "#b9ed65" },
  { title: "Мята", value: "#61d9af" },
  { title: "Голубой", value: "#8bbdff" },
  { title: "Лиловый", value: "#bdabf9" },
  { title: "Персик", value: "#ffc18f" },
];

export function AppearanceSheet({ open, onOpen, value, onChange }: {
  open: boolean;
  onOpen: (open: boolean) => void;
  value: Appearance;
  onChange: (value: Appearance) => void;
}) {
  const [hex, setHex] = useState<string>();
  const [invalid, setInvalid] = useState(false);
  const update = (patch: Partial<Appearance>) => onChange({ ...value, ...patch });

  const theme = themes[value.palette];
  const base = theme[useEboboTheme()];
  const active = value.accent ?? base;

  function chooseAccent(accent: string | null) {
    setHex(undefined);
    setInvalid(false);
    update({ accent });
  }

  return (
    <Sheet open={open} onOpenChange={onOpen}>
      <SheetContent className="appearance-sheet overflow-hidden">
        <SheetHeader>
          <SheetTitle>Внешний вид</SheetTitle>
          <SheetDescription className="sr-only">Настройки оформления дашборда</SheetDescription>
        </SheetHeader>
        <div className="settings-scroll grid flex-1 content-start gap-5 overflow-y-auto px-4 pb-4">
          <section className="grid gap-2">
            <h3 className="text-sm font-medium">Тема</h3>
            <ThemePicker value={value} onChange={(choice) => {
              setHex(undefined);
              setInvalid(false);
              update(choice);
            }} />
            {"mesh" in theme && !value.accent && (
              <MeshEditor value={value.mesh} onChange={(mesh) => update({ mesh })} />
            )}
            {"mesh" in theme && value.accent && (
              <Button size="sm" variant="outline" onClick={() => chooseAccent(null)}>Вернуть mesh-градиент</Button>
            )}
          </section>
          <section className="grid gap-2">
            <h3 className="text-sm font-medium">Акцентный цвет</h3>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Готовые акцентные цвета">
              {accents.map((accent) => (
                <Button key={accent.title} size="icon-sm" variant="outline" aria-label={accent.title} title={accent.title} aria-pressed={value.accent === accent.value}
                  className="accent-swatch rounded-full" style={{ background: accent.value ?? ("mesh" in theme ? meshImage(value.mesh) : base) }} onClick={() => chooseAccent(accent.value)} />
              ))}
              <Input type="color" className="h-8 w-10 p-1" title="Свой цвет" aria-label="Свой цвет" value={active}
                onChange={(event) => chooseAccent(event.target.value)} />
            </div>
            <form className="grid grid-cols-[1fr_auto] items-end gap-2" onSubmit={(event) => {
              event.preventDefault();
              const candidate = (hex ?? active).trim().toLowerCase();
              if (/^#[0-9a-f]{6}$/.test(candidate)) chooseAccent(candidate);
              else setInvalid(true);
            }}>
              <div className="grid gap-1.5">
                <Label htmlFor="accent-hex">HEX-код</Label>
                <Input id="accent-hex" maxLength={7} placeholder="#4263EB" spellCheck={false} aria-invalid={invalid}
                  value={hex ?? active.toUpperCase()} onChange={(event) => { setHex(event.target.value); setInvalid(false); }} />
              </div>
              <Button variant="outline" type="submit">Применить</Button>
              {invalid && <span className="col-span-2 text-sm text-destructive" role="alert">Введи цвет в HEX, например #4263EB</span>}
            </form>
          </section>
          <Label className="min-h-8 justify-between">
            Градиент основных кнопок
            <Switch checked={value.buttonGradient ?? ("mesh" in theme && !value.accent)} onCheckedChange={(buttonGradient) => update({ buttonGradient })} />
          </Label>
          <section className="grid gap-2">
            <h3 className="text-sm font-medium">Плотность</h3>
            <ToggleGroup type="single" variant="outline" aria-label="Плотность" value={value.density} onValueChange={(density) => {
              if (density) update({ density: density as Appearance["density"] });
            }}>
              <ToggleGroupItem value="comfortable">Обычная</ToggleGroupItem>
              <ToggleGroupItem value="compact">Компактная</ToggleGroupItem>
            </ToggleGroup>
          </section>
          <SelectField label="Шрифт интерфейса" value={value.typeface}
            options={[{ value: "system", label: "Системный" }, { value: "rounded", label: "Гуманистический" }, { value: "serif", label: "С засечками" }]}
            onChange={(typeface) => update({ typeface })} />
          <Separator />
          <IconPicker iconPack={value.iconPack} iconStroke={value.iconStroke} onChange={update} />
          <Separator />
          <section className="grid gap-3">
            <div className="flex justify-between gap-2 text-sm"><span>Радиус карточек</span><strong>{value.radius} px</strong></div>
            <Slider min={0} max={24} step={2} value={[value.radius]} aria-label="Радиус карточек"
              onValueChange={([radius]) => update({ radius })} />
          </section>
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="compare-period">Рядом с прошлым периодом</Label>
            <Switch id="compare-period" checked={value.compare} onCheckedChange={(compare) => update({ compare })} />
          </div>
        </div>
        <SheetFooter className="flex-row justify-between">
          <Button variant="ghost" onClick={() => { setHex(undefined); setInvalid(false); onChange(initialAppearance); }}>Сбросить</Button>
          <Button onClick={() => onOpen(false)}>Готово</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
