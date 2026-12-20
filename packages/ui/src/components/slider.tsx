"use client"

import * as React from "react"
import { Direction, Slider as SliderPrimitive } from "radix-ui"
import { sliderScale } from "../lib/slider-scale.js"
import { cn } from "../lib/utils.js"

type SliderMark = React.ReactNode | {
  label: React.ReactNode
  style?: React.CSSProperties
  className?: string
}
type SliderMarks = Record<number, SliderMark>
type SliderProps = Omit<React.ComponentProps<typeof SliderPrimitive.Root>, "step"> & {
  /** Numeric positions mapped to labels. Use null for an unlabelled tick. */
  marks?: SliderMarks
  /** Add small ticks at regular steps. */
  dots?: boolean
  /** Fill the selected interval and highlight its marks. */
  included?: boolean
  /** Hide the captions without changing the selectable values. */
  showLabels?: boolean
  /** With marks, null restricts selection to the marks and endpoints. */
  step?: number | null
}

function markDetails(mark: SliderMark) {
  return mark && typeof mark === "object" && "label" in mark ? mark : { label: mark }
}

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  step = 1,
  marks,
  dots = false,
  included = true,
  showLabels = true,
  onValueChange,
  onValueCommit,
  onKeyDown,
  ...props
}: SliderProps) {
  const scale = React.useMemo(
    () => sliderScale(min, max, step, Object.keys(marks ?? {}).map(Number), dots),
    [min, max, step, marks, dots]
  )
  const [local, setLocal] = React.useState(() => defaultValue ?? [min])
  const current = value ?? local
  const values = scale.irregular ? current.map(scale.snap) : current
  const thumbs = React.useRef<(HTMLSpanElement | null)[]>([])
  const vertical = props.orientation === "vertical"
  const rtl = Direction.useDirection(props.dir) === "rtl"
  const reversed = (vertical || rtl) !== !!props.inverted
  const hasLabels = showLabels && scale.ticks.some(n => markDetails(marks?.[n]).label != null)
  const gap = props.minStepsBetweenThumbs ?? 0

  function change(next: number[], commit = false) {
    if (scale.irregular) next = next.map(scale.snap)
    if (next.every((v, i) => v === values[i])) return
    if (gap && next.some((v, i) => i > 0 && scale.distance(next[i - 1], v) < gap)) return
    if (value === undefined) setLocal(next)
    onValueChange?.(next)
    if (commit) onValueCommit?.(next)
  }

  function select(index: number, position: number) {
    if (props.disabled || index < 0) return
    const next = [...values]
    next[index] = position
    if (!props.preserveThumbOrder) next.sort((a, b) => a - b)
    else if (position < next[index - 1] || position > next[index + 1]) return
    change(next, true)
    const target = next[index] === position ? index : next.indexOf(position)
    thumbs.current[target]?.focus({ preventScroll: true })
  }

  function keyDown(event: React.KeyboardEvent<HTMLSpanElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented || props.disabled || !scale.irregular) return
    const index = thumbs.current.indexOf(event.target as HTMLSpanElement)
    if (index < 0) return
    const { key } = event
    if (key === "Home" || key === "End") {
      event.preventDefault()
      select(index, key === "Home" ? min : max)
      return
    }
    const directions: Record<string, 1 | -1> = {
      ArrowLeft: !vertical && reversed ? 1 : -1,
      ArrowRight: !vertical && reversed ? -1 : 1,
      ArrowUp: vertical && !reversed ? -1 : 1,
      ArrowDown: vertical && !reversed ? 1 : -1,
      PageDown: -1, PageUp: 1,
    }
    if (!Object.hasOwn(directions, key)) return
    event.preventDefault()
    let position = values[index]
    const count = event.shiftKey || key.startsWith("Page") ? 10 : 1
    for (let i = 0; i < count; i++) position = scale.adjacent(position, directions[key])
    select(index, position)
  }

  return (
    <SliderPrimitive.Root
      {...props}
      data-slot="slider"
      value={values}
      min={min}
      max={max}
      step={scale.pointerStep}
      minStepsBetweenThumbs={scale.irregular ? 0 : gap}
      onValueChange={change}
      onValueCommit={onValueCommit}
      onKeyDown={keyDown}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col",
        hasLabels && (vertical ? "me-12" : "mb-7"),
        className
      )}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          "relative grow overflow-hidden rounded-full bg-muted data-horizontal:h-1.5 data-horizontal:w-full data-vertical:h-full data-vertical:w-1.5",
          scale.ticks.length > 0 && (vertical ? "my-2" : "mx-2")
        )}
      >
        {included && (
          <SliderPrimitive.Range
            data-slot="slider-range"
            className="absolute bg-primary bg-[image:var(--ebobo-primary-image)] select-none data-horizontal:h-full data-vertical:w-full"
          />
        )}
      </SliderPrimitive.Track>
      {scale.ticks.length > 0 && (
        <span
          data-slot="slider-marks"
          aria-hidden="true"
          className={cn("pointer-events-none absolute", vertical ? "inset-y-2 left-1/2" : "inset-x-2 top-1/2")}
        >
          {/* Radix insets the thumb centre by half its diameter at each end. */}
          {scale.ticks.map(n => {
            const ratio = max > min ? (n - min) / (max - min) : 0
            const position = (reversed ? 1 - ratio : ratio) * 100 + "%"
            const major = !!marks && Object.hasOwn(marks, n)
            const { label, style, className: labelClass } = markDetails(marks?.[n])
            const active = included
              ? n >= (values.length > 1 ? values[0] : min) && n <= values[values.length - 1]
              : values.includes(n)
            return (
              <span
                key={n}
                data-slot="slider-mark"
                data-value={n}
                data-active={active}
                style={vertical ? { top: position } : { left: position }}
                className="absolute flex items-center justify-center"
                onPointerDown={event => {
                  event.preventDefault()
                  if (event.button !== 0) return
                  const distances = values.map(v => Math.abs(v - n))
                  select(distances.indexOf(Math.min(...distances)), n)
                }}
              >
                <span
                  data-slot="slider-dot"
                  className={cn("absolute rounded-full",
                    major ? "size-2 border-2 bg-background" : "size-1",
                    !props.disabled && "pointer-events-auto cursor-pointer",
                    major ? (active ? "border-primary-ink" : "border-muted-foreground/50")
                      : (active ? "bg-primary-foreground/80" : "bg-muted-foreground/40")
                  )}
                />
                {showLabels && label != null && (
                  <span
                    data-slot="slider-label"
                    className={cn(
                      "absolute text-xs whitespace-nowrap tabular-nums",
                      vertical ? "start-3 py-1" : "top-2.5 px-1 py-0.5",
                      !props.disabled && "pointer-events-auto cursor-pointer hover:text-foreground",
                      active ? "font-medium text-foreground" : "text-muted-foreground",
                      labelClass
                    )}
                    style={style}
                  >
                    {label}
                  </span>
                )}
              </span>
            )
          })}
        </span>
      )}
      {values.map((n, index) => {
        const { label } = markDetails(marks?.[n])
        const name = props["aria-label"]
        return (
          <SliderPrimitive.Thumb
            key={index}
            ref={node => { thumbs.current[index] = node }}
            data-slot="slider-thumb"
            aria-label={values.length === 1 ? name : name ? name + " " + (index + 1) : undefined}
            aria-labelledby={values.length === 1 ? props["aria-labelledby"] : undefined}
            aria-valuetext={props["aria-valuetext"] ?? (typeof label === "string" ? label : undefined)}
            className="block size-4 shrink-0 rounded-full border border-primary-ink bg-white shadow-sm ring-ring/50 transition-[color,box-shadow] select-none hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
          />
        )
      })}
    </SliderPrimitive.Root>
  )
}

export { Slider, type SliderMark, type SliderMarks, type SliderProps }
