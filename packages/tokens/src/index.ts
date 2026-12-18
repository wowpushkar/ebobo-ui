export const styleName = "Ebenya";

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
    "ring": "oklch(0.708 0 0)",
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
    "sidebar-ring": "oklch(0.708 0 0)"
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
    "ring": "oklch(0.556 0 0)",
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
    "sidebar-ring": "oklch(0.556 0 0)"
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
  base: "0.625rem",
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
  primary: shadow("var(--primary)", 26, 34),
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
  style: styleName, colors, spacing, font, radii, controlHeights, controlShadows, buttonGradient, icons,
} as const;

export type Theme = keyof typeof colors | "system";
export type ResolvedTheme = keyof typeof colors;
export type Density = "comfortable" | "compact";
export type ColorToken = keyof typeof colors.light;
