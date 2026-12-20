import { defaultMesh, meshSpots, normalizeMesh, type MeshSettings } from "@ebobo/tokens"

export type Settings = {
  pin: number
  anchor: string
  fixed: Record<number, string>
  scheme: keyof typeof schemes
  spread: number
  light: number
  saturation: number
  autoBase: boolean
}

export const initial: Settings = {
  pin: 0, anchor: defaultMesh.sky.color, fixed: {}, scheme: "pair",
  spread: 60, light: 84, saturation: 55, autoBase: true,
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))
const radians = Math.PI / 180

// Convert sRGB to Oklab and rotate the hue in its polar representation.
export function linearRGB(hex: string) {
  return [1, 3, 5].map(i => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
}

export function toLch(hex: string): [number, number, number] {
  const [r, g, b] = linearRGB(hex)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const v = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const C = Math.hypot(a, v)
  return [L, C, C < 0.0001 ? 0 : (Math.atan2(v, a) / radians + 360) % 360]
}

export function fromLch(L: number, C: number, hue: number) {
  const convert = (chroma: number) => {
    const a = chroma * Math.cos(hue * radians)
    const b = chroma * Math.sin(hue * radians)
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
    return [4.0767416621*l - 3.3077115913*m + 0.2309699292*s,
      -1.2684380046*l + 2.6097574011*m - 0.3413193965*s,
      -0.0041960863*l - 0.7034186147*m + 1.707614701*s]
  }
  // Reduce chroma only as far as necessary to stay in the display gamut.
  let lo = 0, hi = C
  for (let i = 0; i < 13; i++) {
    const c = i === 0 ? hi : (lo + hi) / 2
    if (convert(c).every(x => x >= -1e-7 && x <= 1.0000001)) {
      lo = c
      if (i === 0) break
    } else hi = c
  }
  return '#' + convert(lo).map(v => {
    const channel = v <= 0.0031308 ? 12.92*v : 1.055*v**(1/2.4) - 0.055
    return Math.round(255*clamp(channel,0,1)).toString(16).padStart(2,'0')
  }).join('')
}

export const schemes = {
  pair: ['Парная', (d: number) => [0, d, 180+d, 180]],
  nearby: ['Соседние', (d: number) => [0, d, -d, d/2]],
  split: ['Контраст', (d: number) => [0, d/3, 180+d/2, 180-d/2]],
  mono: ['Один тон', () => [0,0,0,0]],
} as const

export function palette(settings: Settings) {
  const {pin, anchor, fixed, scheme, spread, light, saturation} = settings
  const [L,C,H] = toLch(anchor)
  const offsets = schemes[scheme][1](spread)
  const depth = scheme === 'mono' ? 1.8 : 1
  const amount = (0.055 + Math.min(C, 0.18)) * saturation / 55
  const target = 0.8*light/100 + 0.2*L
  return Array.from({length:4}, (_,i) => {
    if (i === pin) return anchor
    if (fixed[i]) return fixed[i]
    const slot = i ^ pin
    const l = clamp(target + [0,-0.092,0.07,-0.01][slot] * depth, 0.16, 0.976)
    const c = C < 0.0001 ? 0 : amount * [1,1.1,0.72,0.96][slot]
    return fromLch(l,c,H+offsets[slot])
  })
}

export function background(colors: string[]) {
  const tint = (color: string) => {
    const [l,c,h] = toLch(color)
    return fromLch(0.68*l+0.32,c*0.62,h)
  }
  return {start:tint(colors[0]),pink:tint(colors[1]),end:tint(colors[3])}
}

export function darkStop(hex: string) {
  const [r,g,b] = linearRGB(hex)
  return 0.2126*r + 0.7152*g + 0.0722*b < 0.175
}

// Keep existing geometry, hover behaviour and any manually positioned background stops.
export function paint(source: MeshSettings | undefined, settings: Settings): MeshSettings | undefined {
  const colors = palette(settings)
  const next = { ...source }
  meshSpots.forEach((key, i) => { next[key] = { ...next[key], color: colors[i] } })
  if (settings.autoBase) next.base = { ...next.base, ...background(colors) }
  return normalizeMesh(next)
}

// Generate a harmony, not four unrelated RGB samples. Keep black text readable
// across the generated stops, except where the designer explicitly locked a color.
export function randomize(current: Settings, random = Math.random): Settings {
  const integer = (low: number, high: number) => low + Math.floor(random() * (high - low + 1))
  const options = Object.keys(schemes) as Settings["scheme"][]
  const scheme = options[integer(0, options.length - 1)]
  const anchor = current.fixed[current.pin] ??
    fromLch(integer(73, 91) / 100, integer(8, 19) / 100, toLch(current.anchor)[2] + integer(50, 310))
  const next = {
    ...current, anchor, scheme,
    spread: integer(32, 104),
    light: integer(scheme === "mono" ? 81 : 74, 91),
    saturation: integer(37, 83),
  }
  while (next.light < 97 && palette(next).some((color, i) => !next.fixed[i] && darkStop(color))) next.light++
  return next
}
