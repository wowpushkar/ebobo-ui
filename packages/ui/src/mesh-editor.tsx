"use client";

import { useId, useState, type PointerEvent } from "react";
import {
  defaultMesh, meshBounds, meshImage, meshSpots, normalizeMesh,
  type MeshSettings, type MeshSpot,
} from "@ebobo/tokens";
import { ArrowUpRight, ChevronDown, RotateCcw, Shuffle, Undo } from "./icons.js";
import { initial, paint, randomize } from "./lib/mesh-palette.js";
import { Button } from "./components/button.js";
import { Badge } from "./components/badge.js";
import { Slider } from "./components/slider.js";
import { Switch } from "./components/switch.js";
import { cn } from "./lib/utils.js";

type EditorProps = { value?: MeshSettings; onChange: (mesh?: MeshSettings) => void; paletteHref?: string };

function ColorField({ label, color, change, compact = false }: {
  compact?: boolean; label: string; color: string; change: (hex: string) => void;
}) {
  const [draft, setDraft] = useState<string>();
  const valid = draft === undefined || /^#?[a-f\d]{6}$/i.test(draft);
  const swatch = (
    <label className="relative flex cursor-pointer items-center gap-1 rounded text-xs text-muted-foreground focus-within:ring-2 focus-within:ring-ring/40">
      <span className="size-4 shrink-0 rounded ring-1 ring-foreground/10" style={{ backgroundColor: color }} />
      {compact && label}
      <input type="color" aria-label={label} value={color}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
        onChange={(e) => { setDraft(undefined); change(e.target.value); }} />
    </label>
  );
  return (
    <div className="grid min-w-0 gap-1">
      {compact ? swatch : <span className="text-xs text-muted-foreground">{label}</span>}
      <div className="flex h-8 min-w-0 items-center gap-1 rounded-md border px-1.5 focus-within:ring-2 focus-within:ring-ring/40">
        {!compact && swatch}
        <input aria-label={label + " HEX"} aria-invalid={!valid} maxLength={7} spellCheck={false}
          className="w-full min-w-0 bg-transparent font-mono text-[11px] uppercase outline-none aria-invalid:text-destructive"
          value={draft ?? color} onBlur={() => setDraft(undefined)}
          onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
          onChange={(e) => {
            const raw = e.target.value;
            setDraft(raw);
            if (/^#?[a-f\d]{6}$/i.test(raw)) change("#" + raw.replace("#", "").toLowerCase());
          }} />
      </div>
    </div>
  );
}

function Coordinate({ axis, value, change }: {
  axis: "x" | "y"; value: number; change: (value: number) => void;
}) {
  const [draft, setDraft] = useState<string>();
  const [min, max] = meshBounds[axis];
  return (
    <label className="grid min-w-0 gap-1 text-xs text-muted-foreground">
      {axis.toUpperCase()}
      <span className="flex h-8 items-center rounded-md border px-1.5 focus-within:ring-2 focus-within:ring-ring/40">
        <input type="number" aria-label={axis.toUpperCase()} min={min} max={max} value={draft ?? value}
          className="w-full min-w-0 bg-transparent text-foreground tabular-nums outline-none"
          onBlur={() => setDraft(undefined)}
          onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
          onChange={(e) => {
            setDraft(e.target.value);
            if (Number.isFinite(e.target.valueAsNumber)) change(e.target.valueAsNumber);
          }} />%
      </span>
    </label>
  );
}

function Range({ name, label, value, change }: {
  name: "size" | "angle" | "stop" | "speed" | "intensity"; label: string; value: number; change: (value: number) => void;
}) {
  const [min, max] = meshBounds[name];
  const motion = name === "speed" || name === "intensity";
  const formatted = name === "speed" ? value.toLocaleString("ru-RU") + "×" : value + (name === "angle" ? "°" : "%");
  return (
    <div className={cn("grid items-center text-xs", motion
      ? "grid-cols-[6.25rem_1fr_5ch] gap-2"
      : "grid-cols-[auto_1fr_4ch] gap-3")}>
      <span>{label}</span>
      <Slider className="h-6" aria-label={label} min={min} max={max} step={name === "speed" ? 0.05 : 1} value={[value]}
        onValueChange={([next]) => change(next)} />
      <output className="text-right text-muted-foreground tabular-nums">{formatted}</output>
    </div>
  );
}

const baseColors = { start: "Начало", pink: "Центр", end: "Конец" } as const;

export function MeshEditor({ value, onChange, paletteHref }: EditorProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [selected, select] = useState<MeshSpot | "base">("sky");
  const [history, setHistory] = useState<(MeshSettings | undefined)[]>([]);
  const image = meshImage(value);
  const base = { ...defaultMesh.base, ...value?.base };
  const spot = selected === "base" ? null : { ...defaultMesh[selected], ...value?.[selected] };

  function update<K extends MeshSpot | "base">(key: K, patch: MeshSettings[K]) {
    onChange(normalizeMesh({ ...value, [key]: { ...value?.[key], ...patch } }));
  }

  function move(e: PointerEvent<HTMLDivElement>, key: MeshSpot) {
    const rect = e.currentTarget.getBoundingClientRect();
    update(key, {
      x: (e.clientX - rect.left) / rect.width * 100,
      y: (e.clientY - rect.top) / rect.height * 100,
    });
  }

  return (
    <div data-slot="mesh-editor" className="grid min-w-0 rounded-xl border">
      <div className="flex items-center px-2">
        <button type="button" className="flex h-10 min-w-0 flex-1 items-center gap-2 text-xs font-medium"
          aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <span className="h-5 w-8 rounded ring-1 ring-foreground/10" style={{ backgroundImage: image }} />
          Редактор градиента
          <ChevronDown size={14} className={cn("text-muted-foreground", open && "rotate-180")} />
        </button>
        <Button type="button" variant="ghost" size="icon-xs" disabled={!value} title="Сбросить градиент"
          aria-label="Сбросить градиент" onClick={() => { onChange(undefined); select("sky"); setHistory([]); }}>
          <RotateCcw />
        </Button>
      </div>
      {open && (
        <div id={id} className="grid min-w-0 gap-3 px-2.5 pb-3">
          <div data-slot="mesh-canvas" role="group" aria-label="Положение пятен" aria-describedby={id + "-hint"}
            className={cn("relative h-32 touch-none rounded-lg ring-1 ring-foreground/10 select-none", spot && "cursor-crosshair")}
            style={{ backgroundImage: image }}
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0) return;
              const target = (e.target as HTMLElement).closest<HTMLElement>("[data-spot]");
              const key = target?.dataset.spot as MeshSpot | undefined;
              if (key) select(key);
              else if (selected !== "base") move(e, selected);
              else return;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (selected !== "base" && e.currentTarget.hasPointerCapture(e.pointerId)) move(e, selected);
            }}>
            {meshSpots.map((key, index) => {
              const point = { ...defaultMesh[key], ...value?.[key] };
              return (
                <button key={key} type="button" data-spot={key} aria-pressed={key === selected}
                  aria-label={"Пятно " + (index + 1)} title="Перетащи или используй стрелки"
                  className="absolute grid size-6 -translate-x-1/2 -translate-y-1/2 cursor-grab place-items-center rounded-full border-2 border-white bg-white text-xs font-semibold text-black shadow-sm ring-1 ring-black/15 focus-visible:z-20 focus-visible:outline-2 active:cursor-grabbing aria-pressed:z-10 aria-pressed:ring-2 aria-pressed:ring-black"
                  style={{
                    left: "clamp(16px, " + point.x + "%, 100% - 16px)",
                    top: "clamp(16px, " + point.y + "%, 100% - 16px)",
                  }}
                  onClick={() => select(key)}
                  onKeyDown={(e) => {
                    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
                    e.preventDefault();
                    select(key);
                    const step = e.shiftKey ? 10 : 1;
                    const dx = e.key === "ArrowRight" ? step : e.key === "ArrowLeft" ? -step : 0;
                    const dy = e.key === "ArrowDown" ? step : e.key === "ArrowUp" ? -step : 0;
                    update(key, { x: point.x + dx, y: point.y + dy });
                  }}>{index + 1}</button>
              );
            })}
          </div>
          <span className="sr-only" id={id + "-hint"}>Перетащи пятно или передвигай стрелками. Удерживай Shift для шага в 10%.</span>
          <div className="flex items-center gap-1.5">
            <Button type="button" className="flex-1 text-xs" variant="outline" size="sm"
              onClick={() => {
                setHistory(previous => [...previous.slice(-19), value]);
                onChange(paint(value, randomize({ ...initial, anchor: value?.sky?.color ?? initial.anchor })));
              }}>
              <Shuffle /> Случайный градиент
            </Button>
            <Button type="button" variant="outline" size="icon-sm" title="Отменить генерацию"
              aria-label="Отменить генерацию" disabled={!history.length} onClick={() => {
                onChange(history.at(-1));
                setHistory(history.slice(0, -1));
              }}><Undo /></Button>
          </div>
          <div role="group" aria-label="Слои градиента" className="flex items-center justify-between gap-1">
            {meshSpots.map((key, i) => (
              <button type="button" key={key} aria-label={"Выбрать пятно " + (i + 1)} aria-pressed={selected === key}
                onClick={() => select(key)}
                className="flex h-7 flex-1 items-center justify-center gap-1 rounded-md border border-transparent text-xs hover:bg-muted aria-pressed:border-foreground">
                <span className="size-3 rounded-full ring-1 ring-foreground/10" style={{ background: value?.[key]?.color ?? defaultMesh[key].color }} />
                {i + 1}
              </button>
            ))}
            <button type="button" aria-pressed={selected === "base"} onClick={() => select("base")}
              className="h-7 rounded-md border border-transparent px-2 text-xs hover:bg-muted aria-pressed:border-foreground">Фон</button>
          </div>
          {selected === "base" ? (
            <>
              <div className="grid grid-cols-3 gap-1.5">
                {(Object.keys(baseColors) as (keyof typeof baseColors)[]).map((key) => (
                  <ColorField compact key={key} label={baseColors[key]} color={base[key]} change={(color) => update("base", { [key]: color })} />
                ))}
              </div>
              <Range name="angle" label="Угол" value={base.angle} change={(angle) => update("base", { angle })} />
              <Range name="stop" label="Центр" value={base.stop} change={(stop) => update("base", { stop })} />
            </>
          ) : spot && (
            <>
              <div key={selected} className="grid grid-cols-[1.65fr_1fr_1fr] gap-1.5">
                <ColorField label="Цвет" color={spot.color} change={(color) => update(selected, { color })} />
                <Coordinate axis="x" value={spot.x} change={(x) => update(selected, { x })} />
                <Coordinate axis="y" value={spot.y} change={(y) => update(selected, { y })} />
              </div>
              <Range name="size" label="Размер" value={spot.size} change={(size) => update(selected, { size })} />
            </>
          )}
          {paletteHref && (
            <Button asChild size="sm" variant="secondary" className="text-xs">
              <a href={paletteHref}>Подбор палитры <ArrowUpRight /></a>
            </Button>
          )}
          <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
            Ховер
            <div role="group" aria-label="Ховер кнопки" className="flex w-full rounded-lg bg-muted p-0.5">
              {([["lighten", "Осветление"], ["darken", "Затемнение"], ["flow", "Перелив"]] as const).map(([hover, label]) => (
                <button type="button" key={hover} aria-pressed={(value?.hover === "shade" ? "darken" : value?.hover ?? defaultMesh.hover) === hover}
                  className="h-7 flex-1 rounded-md px-1 font-medium text-muted-foreground hover:text-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-xs"
                  onClick={() => onChange(normalizeMesh({ ...value, hover }))}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          {(value?.hover ?? defaultMesh.hover) === "flow" && (
            <div data-slot="mesh-motion" className="grid gap-1" role="group" aria-label="Параметры перелива">
              <Range name="speed" label="Скорость" value={value?.speed ?? defaultMesh.speed}
                change={(speed) => onChange(normalizeMesh({ ...value, speed }))} />
              <Range name="intensity" label="Интенсивность" value={value?.intensity ?? defaultMesh.intensity}
                change={(intensity) => onChange(normalizeMesh({ ...value, intensity }))} />
            </div>
          )}
          <div data-slot="mesh-samples" role="group" className="flex flex-wrap items-center justify-around gap-2 border-t pt-3" aria-label="Пример градиента">
            <Button type="button" size="sm" gradient>В корзину</Button>
            <Badge>Новинка</Badge>
            <Switch aria-label="Пример переключателя" defaultChecked />
          </div>
        </div>
      )}
    </div>
  );
}
