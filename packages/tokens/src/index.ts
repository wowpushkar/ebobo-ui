export const styleName = "Ebenya";

export const meshSpots = ["sky", "lavender", "vanilla", "peach"] as const;
export type MeshSpot = (typeof meshSpots)[number];
type Spot = { color: string; x: number; y: number; size: number };
type MeshBase = { start: string; pink: string; end: string; angle: number; stop: number };
export type MeshSettings = Partial<Record<MeshSpot, Partial<Spot>>> & {
  base?: Partial<MeshBase>;
  hover?: "lighten" | "darken" | "flow" | "shade";
  /** Playback multiplier for the 4.8 second flow cycle. */
  speed?: number;
  /** Travel of the moving layers, as a percentage of the original motion. */
  intensity?: number;
};

export const defaultMesh = {
  hover: "lighten", speed: 1, intensity: 100,
  sky: { color: "#c8ecff", x: 2, y: 0, size: 100 },
  lavender: { color: "#b5a4fc", x: 97, y: 0, size: 100 },
  vanilla: { color: "#fff8c7", x: 26, y: 110, size: 100 },
  peach: { color: "#ffb59d", x: 100, y: 100, size: 100 },
  base: { start: "#ffeac1", pink: "#ffbadb", end: "#ffc1af", angle: 125, stop: 48 },
} as const;

export const meshBounds = {
  x: [0, 100], y: [0, 110], size: [10, 200], angle: [0, 360], stop: [0, 100],
  speed: [0.25, 3], intensity: [0, 200],
} as const;

function meshNumber(key: keyof typeof meshBounds, value: number) {
  const [min, max] = meshBounds[key];
  const scale = key === "speed" ? 20 : 1;
  return Math.min(max, Math.max(min, Math.round(value * scale) / scale));
}

// Only persist differences, and never interpolate unchecked CSS from browser storage.
export function normalizeMesh(input?: MeshSettings): MeshSettings | undefined {
  if (!input) return;
  const result: MeshSettings = {};
  if (input.hover === "flow" || input.hover === "darken" || input.hover === "shade") result.hover = input.hover;
  for (const key of ["speed", "intensity"] as const) {
    const value = input[key];
    if (typeof value !== "number" || !Number.isFinite(value)) continue;
    const safe = meshNumber(key, value);
    if (safe !== defaultMesh[key]) result[key] = safe;
  }
  for (const id of [...meshSpots, "base"] as const) {
    const source = input[id];
    if (!source || typeof source !== "object") continue;
    const changes: Record<string, string | number> = {};
    for (const [key, original] of Object.entries(defaultMesh[id])) {
      const value = (source as Record<string, unknown>)[key];
      if (typeof original === "string" && typeof value === "string" && /^#[\da-f]{6}$/i.test(value)) {
        if (value.toLowerCase() !== original) changes[key] = value.toLowerCase();
      } else if (typeof original === "number" && typeof value === "number" && Number.isFinite(value)) {
        const safe = meshNumber(key as keyof typeof meshBounds, value);
        if (safe !== original) changes[key] = safe;
      }
    }
    if (Object.keys(changes).length) result[id] = changes;
  }
  return Object.keys(result).length ? result : undefined;
}

// Original ellipse radii, core stop and feathering for the four overlapping layers.
const ellipses = {
  sky: [66, 112, 0, "#d7edff99", 46, 82],
  lavender: [62, 115, 0, "#d1aff9b8", 50, 85],
  vanilla: [74, 112, 14, "#ffe6c3c4", 55, 90],
  peach: [67, 103, 2, "", 0, 86],
} as const;

export function meshImage(settings?: MeshSettings) {
  const mesh = normalizeMesh(settings);
  const layers = meshSpots.map((id) => {
    const { x, y, size } = { ...defaultMesh[id], ...mesh?.[id] };
    const [rx, ry, core, edge, middle, fade] = ellipses[id];
    const custom = mesh?.[id]?.color;
    const color = custom ?? `var(--ebobo-mesh-${id}, ${defaultMesh[id].color})`;
    const feather = custom ? custom + edge.slice(-2) : edge;
    const mid = edge ? `, ${feather} ${middle}%` : "";
    return `radial-gradient(ellipse ${rx * size / 100}% ${ry * size / 100}% at ${x}% ${y}%, ${color} ${core}%${mid}, transparent ${fade}%)`;
  });
  const { angle, start, stop, end } = { ...defaultMesh.base, ...mesh?.base };
  const pink = mesh?.base?.pink ?? `var(--ebobo-mesh-pink, ${defaultMesh.base.pink})`;
  layers.push(`linear-gradient(${angle}deg, ${start}, ${pink} ${stop}%, ${end})`);
  return layers.join(", ");
}

export const themes = {
  monochrome: { mode: "system", light: "#000000", dark: "#ffffff" },
  "blue-pidorok": { mode: "dark", light: "#2563eb", dark: "#2563eb" },
  "vanilla-pizda": {
    mode: "light", light: "#ffc9da", dark: "#ffc9da", mesh: meshImage(),
    foreground: "#000000", ink: { light: "#794066", dark: "#ffc9da" },
    hoverOverlay: "0 0 0 100vmax rgb(255 255 255 / 20%)",
  },
} as const;
export type ThemeName = keyof typeof themes;
export type ThemeSelection = ThemeName | { name: ThemeName; mode?: Theme };

export function resolveTheme(selection: ThemeSelection | Theme = "monochrome") {
  if (typeof selection === "object") {
    return { name: selection.name, mode: selection.mode ?? themes[selection.name].mode };
  }
  if (selection === "system" || selection === "light" || selection === "dark") {
    return { name: "monochrome" as const, mode: selection };
  }
  return { name: selection, mode: themes[selection].mode };
}

// Raw swatches stay fixed across themes. Components choose shades for their surface.
export const palette = {
  gray: {
    50: "#F7F8F9", 100: "#EFF1F4", 200: "#DDE1E6", 300: "#C2C8D1", 400: "#959DAA", 500: "#6B7382",
    600: "#505968", 700: "#3D4655", 800: "#29313E", 900: "#1B2230", 950: "#10151E",
  },
  red: {
    50: "#FFF2F1", 100: "#FFE2DF", 200: "#FFBFBA", 300: "#FF9891", 400: "#FA665F", 500: "#E94342",
    600: "#C72B30", 700: "#A51F29", 800: "#871D25", 900: "#701D25", 950: "#410C13",
  },
  orange: {
    50: "#FFF5ED", 100: "#FFE8D3", 200: "#FFCCA6", 300: "#FFA46A", 400: "#FA7E36", 500: "#EB5C19",
    600: "#CE410D", 700: "#A7320E", 800: "#872B12", 900: "#6D2612", 950: "#3C1106",
  },
  yellow: {
    50: "#FFFAE5", 100: "#FEF2BF", 200: "#FBE38A", 300: "#F8CC45", 400: "#F5B814", 500: "#DE9805",
    600: "#B56E02", 700: "#8B4E06", 800: "#713C0D", 900: "#5F3210", 950: "#361A05",
  },
  green: {
    50: "#ECFBF1", 100: "#D4F6DF", 200: "#A6E8BF", 300: "#71D89D", 400: "#3AC17B", 500: "#19A865",
    600: "#09874D", 700: "#086B40", 800: "#095535", 900: "#0A462D", 950: "#052A1C",
  },
  teal: {
    50: "#EAFBF8", 100: "#CCF5EE", 200: "#96E8DC", 300: "#5BD6C7", 400: "#27BBAF", 500: "#0DA196",
    600: "#067E78", 700: "#08655F", 800: "#0B514F", 900: "#0B4442", 950: "#052827",
  },
  cyan: {
    50: "#ECFAFF", 100: "#CDF3FE", 200: "#9DE6FB", 300: "#5FD3F6", 400: "#22BCE7", 500: "#089BCB",
    600: "#057CA9", 700: "#065F85", 800: "#0C4F6E", 900: "#0C425C", 950: "#05293C",
  },
  blue: {
    50: "#EFF6FF", 100: "#DBEBFF", 200: "#B6D6FF", 300: "#87BBFF", 400: "#539BFF", 500: "#287BFA",
    600: "#1461DF", 700: "#114CC2", 800: "#153F98", 900: "#193776", 950: "#0E2048",
  },
  purple: {
    50: "#F6F2FF", 100: "#EEE5FF", 200: "#DBC9FF", 300: "#C2A4FF", 400: "#A57BFC", 500: "#8B54F6",
    600: "#7435E3", 700: "#6026C1", 800: "#50239A", 900: "#431F7F", 950: "#28124F",
  },
  pink: {
    50: "#FFF1F7", 100: "#FFDFEE", 200: "#FFBEDC", 300: "#FA92C5", 400: "#F260A8", 500: "#DE398C",
    600: "#C42073", 700: "#9F145B", 800: "#83164C", 900: "#6B173F", 950: "#400823",
  },
} as const;
export type PaletteColor = keyof typeof palette;
export type PaletteShade = keyof (typeof palette)[PaletteColor];

export const colors = {
  "light": {
    "background": "oklch(1 0 0)",
    "foreground": "oklch(0.145 0 0)",
    "card": "oklch(1 0 0)",
    "card-foreground": "oklch(0.145 0 0)",
    "popover": "oklch(1 0 0)",
    "popover-foreground": "oklch(0.145 0 0)",
    "primary": "oklch(0.205 0 0)",
    "primary-foreground": "oklch(0.985 0 0)",
    "secondary": "oklch(0.97 0 0)",
    "secondary-foreground": "oklch(0.205 0 0)",
    "muted": "oklch(0.97 0 0)",
    "muted-foreground": "oklch(0.556 0 0)",
    "accent": "oklch(0.97 0 0)",
    "accent-foreground": "oklch(0.205 0 0)",
    "destructive": "oklch(0.577 0.245 27.325)",
    "border": "oklch(0.922 0 0)",
    "input": "oklch(0.922 0 0)",
    "ring": "var(--primary)",
    "chart-1": "oklch(0.87 0 0)",
    "chart-2": "oklch(0.556 0 0)",
    "chart-3": "oklch(0.439 0 0)",
    "chart-4": "oklch(0.371 0 0)",
    "chart-5": "oklch(0.269 0 0)",
    "sidebar": "oklch(0.985 0 0)",
    "sidebar-foreground": "oklch(0.145 0 0)",
    "sidebar-primary": "oklch(0.205 0 0)",
    "sidebar-primary-foreground": "oklch(0.985 0 0)",
    "sidebar-accent": "oklch(0.97 0 0)",
    "sidebar-accent-foreground": "oklch(0.205 0 0)",
    "sidebar-border": "oklch(0.922 0 0)",
    "sidebar-ring": "var(--primary)"
  },
  "dark": {
    "background": "oklch(0.145 0 0)",
    "foreground": "oklch(0.985 0 0)",
    "card": "oklch(0.205 0 0)",
    "card-foreground": "oklch(0.985 0 0)",
    "popover": "oklch(0.205 0 0)",
    "popover-foreground": "oklch(0.985 0 0)",
    "primary": "oklch(0.922 0 0)",
    "primary-foreground": "oklch(0.205 0 0)",
    "secondary": "oklch(0.269 0 0)",
    "secondary-foreground": "oklch(0.985 0 0)",
    "muted": "oklch(0.269 0 0)",
    "muted-foreground": "oklch(0.708 0 0)",
    "accent": "oklch(0.269 0 0)",
    "accent-foreground": "oklch(0.985 0 0)",
    "destructive": "oklch(0.704 0.191 22.216)",
    "border": "oklch(1 0 0 / 10%)",
    "input": "oklch(1 0 0 / 15%)",
    "ring": "var(--primary)",
    "chart-1": "oklch(0.87 0 0)",
    "chart-2": "oklch(0.556 0 0)",
    "chart-3": "oklch(0.439 0 0)",
    "chart-4": "oklch(0.371 0 0)",
    "chart-5": "oklch(0.269 0 0)",
    "sidebar": "oklch(0.205 0 0)",
    "sidebar-foreground": "oklch(0.985 0 0)",
    "sidebar-primary": "oklch(0.488 0.243 264.376)",
    "sidebar-primary-foreground": "oklch(0.985 0 0)",
    "sidebar-accent": "oklch(0.269 0 0)",
    "sidebar-accent-foreground": "oklch(0.985 0 0)",
    "sidebar-border": "oklch(1 0 0 / 10%)",
    "sidebar-ring": "var(--primary)"
  }
} as const;

export const spacing = "0.25rem";
export const font = {
  family: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  size: { xs: "0.75rem", sm: "0.875rem", base: "1rem", lg: "1.125rem", xl: "1.25rem" },
} as const;

export const radii = {
  sm: "calc(var(--radius) - 4px)",
  md: "calc(var(--radius) - 2px)",
  base: "16px",
  lg: "var(--radius)",
  xl: "calc(var(--radius) + 4px)",
  "2xl": "calc(var(--radius) + 8px)",
} as const;

export const controlHeights = {
  xs: "1.5rem",
  sm: "2rem",
  md: "2.25rem",
  lg: "2.5rem",
  compact: "2rem",
} as const;

// Two layers: a short contact shadow and a softer falloff in the same hue.
function shadow(color: string, contact: number, ambient: number, spread = "0 3px 6px -2px") {
  const tint = (amount: number) => `color-mix(in oklab, ${color} ${amount}%, transparent)`;
  return `0 1px 2px ${tint(contact)}, ${spread} ${tint(ambient)}`;
}

export const controlShadows = {
  // Match Outline's shadow-xs and retain a fallback for standalone token consumers.
  primary: "var(--shadow-xs, 0 1px 2px 0 rgb(0 0 0 / 5%))",
  destructive: shadow("var(--destructive)", 13, 18),
  secondary: shadow("color-mix(in oklab, var(--secondary) 30%, var(--muted-foreground))", 24, 21),
  control: shadow("color-mix(in oklab, var(--background) 20%, var(--muted-foreground))", 21, 18, "0 2px 4px -2px"),
  checked: shadow("var(--primary)", 19, 21, "0 2px 4px -1px"),
} as const;

// A translucent overlay keeps the underlying primary fill and its hover state.
export const buttonGradient =
  "linear-gradient(180deg, rgb(255 255 255 / var(--ebobo-button-highlight, 14%)), rgb(0 0 0 / var(--ebobo-button-shade, 14%)))";

export const iconPacks = { lucide: "Lucide", tabler: "Tabler", hugeicons: "Hugeicons" } as const;
export type IconPack = keyof typeof iconPacks;
export const icons = {
  pack: "lucide",
  stroke: 2,
  minStroke: 1,
  maxStroke: 3,
  step: 0.25,
} as const;

/** Older saved themes may have neither icon setting. */
export function resolveIconSettings(value: { iconPack?: unknown; iconStroke?: unknown }) {
  const { iconPack, iconStroke } = value;
  return {
    iconPack: typeof iconPack === "string" && Object.hasOwn(iconPacks, iconPack)
      ? iconPack as IconPack : icons.pack,
    iconStroke: typeof iconStroke === "number" && Number.isFinite(iconStroke)
      ? Math.min(icons.maxStroke, Math.max(icons.minStroke, iconStroke)) : icons.stroke,
  };
}

export const tokens = {
  style: styleName, themes, defaultMesh, colors, palette, spacing, font, radii, controlHeights, controlShadows, buttonGradient, icons,
} as const;

export type Theme = keyof typeof colors | "system";
export type ResolvedTheme = keyof typeof colors;
export type Density = "comfortable" | "compact";
export type ColorToken = keyof typeof colors.light;
