// Never enumerate all steps of a fine-grained scale just to snap a value.
const round = (n: number) => Number(n.toPrecision(14))

export function sliderScale(min: number, max: number, step: number | null, marks: number[], dots: boolean) {
  const keys = marks.filter(n => Number.isFinite(n) && n >= min && n <= max)
  const stops = [...new Set([min, ...keys, max])].sort((a, b) => a - b)
  const descending = [...stops].reverse()
  const interval = step === null && keys.length ? null : step && step > 0 ? step : 1
  const irregular = !interval || (keys.length > 0 && stops.some(n =>
    round(min + Math.round((n - min) / interval) * interval) !== n
  ))
  const ticks = new Set(keys)
  if (dots || !interval) {
    ticks.add(min)
    ticks.add(max)
    if (interval) {
      const count = round((max - min) / interval)
      // Limit decorative subdivisions only. Keep all explicit marks and selectable values.
      const stride = Math.max(1, Math.ceil(count / 200))
      for (let i = stride; i < count; i += stride) ticks.add(round(min + i * interval))
    }
  }

  function adjacent(n: number, direction: -1 | 1) {
    const mark = direction > 0
      ? stops.find(s => s > n) ?? max
      : descending.find(s => s < n) ?? min
    if (!interval) return mark
    const index = round((n - min) / interval)
    const next = direction > 0 ? Math.floor(index) + 1 : Math.ceil(index) - 1
    const regular = round(min + next * interval)
    return direction > 0 ? Math.min(mark, regular) : Math.max(mark, regular)
  }

  function snap(n: number) {
    if (n <= min) return min
    if (n >= max) return max
    if (stops.includes(n)) return n
    const lower = adjacent(n, -1), upper = adjacent(n, 1)
    if (interval && round(min + Math.round((n - min) / interval) * interval) === n) return n
    return n - lower < upper - n ? lower : upper
  }

  return {
    ticks: [...ticks].sort((a, b) => a - b),
    interval, irregular, adjacent, snap,
    // Radix measures the pointer on a linear scale. Keep that geometry for uneven stops.
    pointerStep: irregular ? 10 ** (Math.floor(Math.log10(max - min || 1)) - 6) : interval ?? 1,
    distance: (a: number, b: number) => interval
      ? round((b - a) / interval)
      : stops.indexOf(b) - stops.indexOf(a),
  }
}
