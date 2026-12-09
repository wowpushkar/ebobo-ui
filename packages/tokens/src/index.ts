/** Semantic colors for the light and dark themes. */
export const colors = {
  light: {
    background: "#ffffff",
    foreground: "#0a0a0a",
    surface: "#ffffff",
    subtle: "#f5f5f5",
    subtleHover: "#ebebeb",
    mutedForeground: "#737373",
    border: "#e5e5e5",
    input: "#e5e5e5",
    primary: "#171717",
    primaryForeground: "#fafafa",
    primaryHover: "#303030",
    primaryActive: "#262626",
    ring: "#a1a1a1",
    danger: "#dc2626",
  },
  dark: {
    background: "#0a0a0a",
    foreground: "#fafafa",
    surface: "#171717",
    subtle: "#262626",
    subtleHover: "#333333",
    mutedForeground: "#a1a1a1",
    border: "#242424",
    input: "#303030",
    primary: "#e5e5e5",
    primaryForeground: "#171717",
    primaryHover: "#d4d4d4",
    primaryActive: "#c5c5c5",
    ring: "#737373",
    danger: "#f87171",
  },
} as const;

export const radius = { sm: 6, md: 8, lg: 10, xl: 14 } as const;
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const;
export const font = {
  family: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  size: 14,
  lineHeight: 1.5,
} as const;

export const controlHeight = {
  comfortable: { sm: 32, md: 36, lg: 40 },
  compact: { sm: 28, md: 32, lg: 36 },
} as const;

export type ColorScheme = keyof typeof colors;
export type Density = keyof typeof controlHeight;

const kebabCase = (key: string) => key.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase());

/** Returns the same prefixed custom properties exported in styles.css. */
export function cssVariables(scheme: ColorScheme, density: Density = "comfortable") {
  return Object.fromEntries([
    ...Object.entries(colors[scheme]).map(([key, value]) => ["--ebobo-" + kebabCase(key), value]),
    ...Object.entries(radius).map(([key, value]) => ["--ebobo-radius-" + key, value + "px"]),
    ...Object.entries(space).map(([key, value]) => ["--ebobo-space-" + key, value + "px"]),
    ...Object.entries(controlHeight[density]).map(([key, value]) => ["--ebobo-control-" + key, value + "px"]),
    ["--ebobo-font-family", font.family],
    ["--ebobo-font-size", font.size + "px"],
    ["--ebobo-line-height", String(font.lineHeight)],
  ]);
}
