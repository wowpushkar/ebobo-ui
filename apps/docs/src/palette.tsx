import { Fragment, useState } from "react";
import { Badge } from "@ebobo/ui";
import { Check } from "@ebobo/ui/icons";
import { palette, type PaletteColor, type PaletteShade } from "@ebobo/tokens";
import { href } from "./links";
import { useCopy } from "./ui";

const colors = Object.keys(palette) as PaletteColor[];
const steps = Object.keys(palette.gray).map(Number) as PaletteShade[];
const formats = ["CSS", "HEX", "TS"] as const;
type Format = (typeof formats)[number];

function swatch(color: PaletteColor, shade: PaletteShade) {
  return {
    CSS: `var(--ebobo-${color}-${shade})`,
    HEX: palette[color][shade],
    TS: `palette.${color}[${shade}]`,
  };
}

export function Palette() {
  const { copy, copied, error } = useCopy();
  const [format, setFormat] = useState<Format>("CSS");
  const [active, setActive] = useState(swatch("blue", 500));
  return (
    <div className="token-palette">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Формат копирования" className="inline-flex rounded-lg bg-muted p-0.5">
          {formats.map(item => (
            <button type="button" key={item} aria-pressed={format === item} onClick={() => setFormat(item)}
              className="h-7 rounded-md px-3 text-xs font-medium text-muted-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-xs">
              {item}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="size-4 rounded-full border border-black/10" style={{ backgroundColor: active.HEX }} />
          <code>{active[format]}</code>
          {format !== "HEX" && <code className="text-muted-foreground">{active.HEX}</code>}
        </div>
      </div>
      <div className="swatch-grid">
        <span className="swatch-spacer" />
        {steps.map(step => <span className="swatch-step" key={step}>{step}</span>)}
        {colors.map(color => (
          <Fragment key={color}>
            <span className="swatch-name"><Badge color={color}>{color}</Badge></span>
            {steps.map(step => {
              const sample = swatch(color, step);
              const value = sample[format];
              return (
                <button key={step} type="button" className="swatch"
                  aria-label={`Скопировать ${color} ${step} · ${value}`}
                  title={`${color} ${step} · ${sample.HEX}`}
                  style={{ backgroundColor: sample.CSS }}
                  onFocus={() => setActive(sample)} onPointerEnter={() => setActive(sample)}
                  onClick={() => { setActive(sample); copy(value); }}>
                  {copied === value && (
                    <span className="grid size-5 place-items-center rounded-full bg-background text-foreground shadow-sm">
                      <Check size={13} aria-hidden />
                    </span>
                  )}
                </button>
              );
            })}
          </Fragment>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm">
        <a className="underline underline-offset-4" href={href("/docs/components/badge") + "#colors"}>Цвета в Badge</a>
        <span role="status" className="text-muted-foreground">
          {error ? "Не удалось скопировать" : copied ? "Скопировано" : null}
        </span>
      </div>
    </div>
  );
}
