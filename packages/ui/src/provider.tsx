"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { defaultMesh, meshImage, normalizeMesh, resolveTheme, themes, type MeshSettings, type Density, type ResolvedTheme, type Theme, type ThemeName, type ThemeSelection } from "@ebobo/tokens";
import { PortalContainer } from "./portal-container.js";
import { TooltipProvider } from "./components/tooltip.js";
import { IconThemeProvider, type IconSettings } from "./icon-provider.js";

const mediaQuery = "(prefers-color-scheme: dark)";
const ThemeContext = createContext<ResolvedTheme>("light");

function subscribeToColorScheme(listener: () => void) {
  const media = window.matchMedia(mediaQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getSystemTheme(): ResolvedTheme {
  return window.matchMedia(mediaQuery).matches ? "dark" : "light";
}

export function useResolvedTheme(theme: ThemeSelection | Theme): ResolvedTheme {
  const system = useSyncExternalStore(subscribeToColorScheme, getSystemTheme, () => "light" as const);
  const { mode } = resolveTheme(theme);
  return mode === "system" ? system : mode;
}

export function useEboboTheme(): ResolvedTheme {
  return useContext(ThemeContext);
}

function luminance(rgb: number[]) {
  const [red, green, blue] = rgb.map((value) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return red * 0.2126 + green * 0.7152 + blue * 0.0722;
}

function accentInk(hex: string) {
  const rgb = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255);
  const darkText = luminance(rgb) > 0.179;
  // Limit the gradient stop and the hover tint that move toward the text colour.
  let amount = 14;
  while (amount > 0) {
    const stop = rgb.map((v) => v + ((darkText ? 0 : 1) - v) * amount / 100);
    if ((luminance(stop) > 0.179) === darkText) break;
    amount--;
  }
  return {
    foreground: darkText ? "#000000" : "#ffffff",
    highlight: darkText ? "14%" : amount + "%",
    shade: darkText ? amount + "%" : "14%",
    lighten: darkText ? 10 : Math.min(amount, 10),
    darken: darkText ? Math.min(amount, 10) : 10,
  };
}

export type EboboProviderProps = IconSettings & {
  children: ReactNode;
  /** Apply the theme to a local wrapper and its portals without changing the document. */
  scoped?: boolean;
  /** Named palette with its own mode. Legacy light, dark and system values are supported. */
  theme?: ThemeSelection | Theme;
  density?: Density;
  /** A six-digit sRGB HEX override. Null restores the current theme's accent. */
  accent?: string | null;
  /** Use a tonal gradient on primary buttons unless overridden by Button.gradient. */
  buttonGradient?: boolean;
  /** Optional spot and background overrides for the vanilla mesh. */
  mesh?: MeshSettings;
  /** Overrides the system font stack for the current document. */
  fontFamily?: string;
  /** Base radius as a CSS length. Defaults to 16px. */
  radius?: string;
};

function themeProperties(name: ThemeName, resolved: ResolvedTheme, accent?: string | null, buttonGradient?: boolean, settings?: MeshSettings) {
  const palette = themes[name];
  const custom = accent && /^#[0-9a-f]{6}$/i.test(accent) ? accent : null;
  const accentColor = custom ?? palette[resolved];
  const mesh = !custom && "mesh" in palette ? palette : null;
  const motion = mesh && settings ? normalizeMesh(settings) : undefined;
  const intensity = motion?.intensity ?? defaultMesh.intensity;
  const ink = mesh?.ink[resolved] ?? `color-mix(in srgb, ${accentColor} 55%, ${resolved === "dark" ? "#fff" : "#000"})`;
  const button = accentInk(accentColor);
  const foreground = mesh?.foreground ?? button.foreground;
  // At pure white or black the fill cannot move further. Give the edge a soft highlight.
  const lighten = mesh?.hoverOverlay ?? (`0 0 0 100vmax rgb(255 255 255 / ${button.lighten}%)` +
    (accentColor === "#ffffff" ? ", 0 0 8px rgb(255 255 255 / 24%)" : ""));
  const darken = `0 0 0 100vmax rgb(0 0 0 / ${button.darken}%)` +
    (accentColor === "#000000" ? ", 0 2px 6px rgb(0 0 0 / 16%)" : "");
  const shade = motion?.hover === "shade" || motion?.hover === "darken";
  return {
    "--primary": accentColor,
    "--primary-foreground": foreground,
    "--ebobo-button-lighten": lighten,
    "--ebobo-button-darken": darken,
    "--ebobo-button-highlight": button.highlight,
    "--ebobo-switch-shadow": name === "vanilla-pizda" ? "0 0 #0000" : "initial",
    "--ebobo-switch-ring": name === "vanilla-pizda" ? "0px" : "initial",
    "--ebobo-switch-thumb": name === "vanilla-pizda" ? "#ffffff" : "initial",
    "--ebobo-switch-thumb-shadow": name === "vanilla-pizda" ? "0 1px 2px rgb(0 0 0 / 12%)" : "initial",
    // Only create the moving layer for a mesh fill. The tint remains the reduced-motion fallback.
    "--ebobo-mesh-flow": mesh && motion?.hover === "flow" && intensity > 0 ? '""' : "none",
    "--ebobo-mesh-speed": String(motion?.speed ?? defaultMesh.speed),
    "--ebobo-mesh-intensity": String(intensity / 100),
    "--ebobo-button-flow": buttonGradient === false ? "none" : "var(--ebobo-mesh-flow)",
    "--ebobo-button-overlay": shade ? darken : lighten,
    "--ebobo-button-shade": button.shade,
    "--ebobo-primary-image": mesh && settings ? meshImage(settings) : mesh?.mesh,
    "--ebobo-primary-ink": mesh?.ink[resolved],
    "--ebobo-button-fill": (buttonGradient ?? !!mesh) ? "var(--ebobo-primary-image, var(--ebobo-button-gradient))" : "none",
    "--chart-1": mesh?.ink[resolved] ?? accentColor,
    "--ring": accentColor,
    "--accent-link": ink,
    "--sidebar-primary": accentColor,
    "--sidebar-primary-foreground": foreground,
    "--sidebar-ring": accentColor,
  };
}

export function EboboProvider(props: EboboProviderProps) {
  return props.scoped ? <ScopedProvider {...props} /> : <DocumentProvider {...props} />;
}

function ScopedProvider({
  children, theme, density, accent, buttonGradient, mesh, fontFamily, radius, iconPack, iconStroke,
}: EboboProviderProps) {
  const parent = useEboboTheme();
  const resolved = useResolvedTheme(theme ?? parent);
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const { name } = resolveTheme(theme);
  const colors = themeProperties(name, resolved, accent, buttonGradient, mesh);
  const style = {
    ...(theme && {
      ...colors,
      // Reset inherited mesh layers when previewing a solid theme inside vanilla.
      "--ebobo-primary-image": colors["--ebobo-primary-image"] ?? "initial",
      "--ebobo-primary-ink": colors["--ebobo-primary-ink"] ?? "var(--primary)",
      colorScheme: resolved,
      backgroundColor: "var(--background)",
      color: "var(--foreground)",
    }),
    "--ebobo-font-family": fontFamily,
    "--ebobo-icon-stroke": iconStroke,
    "--radius": radius,
  } as CSSProperties;
  return (
    <div ref={setContainer} data-ebobo-scope="" data-ebobo-theme={theme && resolved}
      data-ebobo-palette={theme && name} data-ebobo-density={density} style={style}>
      <ThemeContext.Provider value={resolved}>
        <PortalContainer.Provider value={container ?? undefined}>
          <IconThemeProvider iconPack={iconPack} iconStroke={iconStroke}>
            <TooltipProvider>{children}</TooltipProvider>
          </IconThemeProvider>
        </PortalContainer.Provider>
      </ThemeContext.Provider>
    </div>
  );
}

function DocumentProvider({
  children, theme = "monochrome", density = "comfortable", accent, buttonGradient, mesh, fontFamily, radius, iconPack, iconStroke,
}: EboboProviderProps) {
  const { name, mode } = resolveTheme(theme);
  const resolved = useResolvedTheme(mode);

  useEffect(() => {
    const root = document.documentElement;
    const wasDark = root.classList.contains("dark");
    const previousTheme = root.getAttribute("data-ebobo-theme");
    const previousPalette = root.getAttribute("data-ebobo-palette");
    const previousDensity = root.getAttribute("data-ebobo-density");
    const properties = {
      "--ebobo-font-family": fontFamily,
      "--ebobo-icon-stroke": iconStroke?.toString(),
      "--radius": radius,
      ...themeProperties(name, resolved, accent, buttonGradient, mesh),
      "color-scheme": resolved,
    };
    const previous = Object.entries(properties).map(([name, value]) => {
      const current = [name, root.style.getPropertyValue(name), root.style.getPropertyPriority(name)] as const;
      if (value !== undefined) root.style.setProperty(name, value);
      return current;
    });

    root.classList.toggle("dark", resolved === "dark");
    root.setAttribute("data-ebobo-palette", name);
    root.setAttribute("data-ebobo-theme", resolved);
    root.setAttribute("data-ebobo-density", density);
    return () => {
      root.classList.toggle("dark", wasDark);
      for (const [name, old] of [["data-ebobo-theme", previousTheme], ["data-ebobo-palette", previousPalette], ["data-ebobo-density", previousDensity]] as const) {
        if (old === null) root.removeAttribute(name);
        else root.setAttribute(name, old);
      }
      for (const [name, value, priority] of previous) {
        if (value) root.style.setProperty(name, value, priority);
        else root.style.removeProperty(name);
      }
    };
  }, [name, resolved, density, accent, buttonGradient, mesh, fontFamily, radius, iconStroke]);

  return (
    <ThemeContext.Provider value={resolved}>
      <IconThemeProvider project iconPack={iconPack} iconStroke={iconStroke}>
        <TooltipProvider>{children}</TooltipProvider>
      </IconThemeProvider>
    </ThemeContext.Provider>
  );
}
