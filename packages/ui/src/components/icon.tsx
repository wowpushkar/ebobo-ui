"use client";

import { icons, iconPacks, type IconPack } from "@ebobo/tokens";
import type { IconProps } from "../create-icon.js";
import * as glyphs from "../icons.js";
import { Slider } from "./slider.js";
import { cn } from "../lib/utils.js";

export type IconName = keyof typeof glyphs;

/** Use named exports from @ebobo/ui/icons when the role is known at build time. */
export function Icon({ name, ...props }: IconProps & { name: IconName }) {
  const Glyph = glyphs[name];
  return <Glyph {...props} />;
}

type Settings = { iconPack: IconPack; iconStroke: number };

export function IconPicker({ iconPack, iconStroke, onChange }: Settings & {
  onChange: (settings: Settings) => void;
}) {
  return (
    <div className="grid min-w-0 gap-3" data-slot="icon-picker">
      <div className="grid gap-2">
        <span className="text-sm font-medium">Иконки</span>
        <div role="group" aria-label="Набор иконок" className="grid grid-cols-3 gap-1">
          {(Object.keys(iconPacks) as IconPack[]).map((pack) => (
            <button
              key={pack}
              type="button"
              aria-pressed={iconPack === pack}
              onClick={() => onChange({ iconPack: pack, iconStroke })}
              className={cn(
                "grid min-w-0 justify-items-center gap-1.5 rounded-lg border py-2 text-xs font-medium hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                iconPack === pack && "border-foreground bg-muted",
              )}
            >
              <glyphs.CalendarDays iconPack={pack} iconStroke={iconStroke} size={22} />
              {iconPacks[pack]}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-1.5">
        <div className="flex items-center justify-between gap-2 text-sm font-medium">
          Толщина линий
          <output className="tabular-nums">{String(iconStroke).replace(".", ",")}</output>
        </div>
        <Slider
          className="h-5 [&_[data-slot=slider-track]]:bg-foreground/10"
          aria-label="Толщина линий иконок"
          min={icons.minStroke}
          max={icons.maxStroke}
          step={icons.step}
          value={[iconStroke]}
          onValueChange={([next]) => onChange({ iconPack, iconStroke: next })}
        />
        <div className="flex items-center justify-between">
          {[1, 1.5, 2, 2.5, 3].map((weight) => (
            <button
              type="button"
              key={weight}
              aria-pressed={iconStroke === weight}
              className="h-6 min-w-8 rounded-md text-xs text-muted-foreground tabular-nums hover:bg-muted aria-pressed:bg-secondary aria-pressed:font-medium aria-pressed:text-foreground"
              onClick={() => onChange({ iconPack, iconStroke: weight })}
            >
              {String(weight).replace(".", ",")}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
