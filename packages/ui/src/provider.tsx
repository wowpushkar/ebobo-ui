"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import type { Density, ResolvedTheme, Theme } from "@ebobo/tokens";
import { TooltipProvider } from "./components/tooltip.js";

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

export function useResolvedTheme(theme: Theme): ResolvedTheme {
  const system = useSyncExternalStore(subscribeToColorScheme, getSystemTheme, () => "light" as const);
  return theme === "system" ? system : theme;
}

export function useEboboTheme(): ResolvedTheme {
  return useContext(ThemeContext);
}

function contrastForeground(hex: string) {
  const [red, green, blue] = [1, 3, 5].map((position) => {
    const value = Number.parseInt(hex.slice(position, position + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const luminance = red * 0.2126 + green * 0.7152 + blue * 0.0722;
  return luminance > 0.179 ? "#000000" : "#ffffff";
}

export type EboboProviderProps = {
  children: ReactNode;
  theme?: Theme;
  density?: Density;
  /** A six-digit sRGB HEX color. Null restores the Neutral palette. */
  accent?: string | null;
  /** Overrides the system font stack for the current document. */
  fontFamily?: string;
  /** Base radius as a CSS length, such as 0.75rem. */
  radius?: string;
};

export function EboboProvider({ children, theme = "system", density = "comfortable", accent, fontFamily, radius }: EboboProviderProps) {
  const resolved = useResolvedTheme(theme);

  useEffect(() => {
    const root = document.documentElement;
    const wasDark = root.classList.contains("dark");
    const previousTheme = root.getAttribute("data-ebobo-theme");
    const previousDensity = root.getAttribute("data-ebobo-density");
    const accentColor = accent && /^#[0-9a-f]{6}$/i.test(accent) ? accent : undefined;
    const ink = accentColor ? `color-mix(in srgb, ${accentColor} 55%, ${resolved === "dark" ? "#fff" : "#000"})` : undefined;
    const foreground = accentColor ? contrastForeground(accentColor) : undefined;
    const properties = {
      "--ebobo-font-family": fontFamily,
      "--radius": radius,
      "--primary": accentColor,
      "--primary-foreground": foreground,
      "--chart-1": accentColor,
      "--ring": ink,
      "--accent-link": ink,
      "--sidebar-primary": accentColor,
      "--sidebar-primary-foreground": foreground,
      "--sidebar-ring": ink,
      "color-scheme": resolved,
    };
    const previous = Object.entries(properties).map(([name, value]) => {
      const current = [name, root.style.getPropertyValue(name), root.style.getPropertyPriority(name)] as const;
      if (value !== undefined) root.style.setProperty(name, value);
      return current;
    });

    root.classList.toggle("dark", resolved === "dark");
    root.setAttribute("data-ebobo-theme", resolved);
    root.setAttribute("data-ebobo-density", density);
    return () => {
      root.classList.toggle("dark", wasDark);
      for (const [name, old] of [["data-ebobo-theme", previousTheme], ["data-ebobo-density", previousDensity]] as const) {
        if (old === null) root.removeAttribute(name);
        else root.setAttribute(name, old);
      }
      for (const [name, value, priority] of previous) {
        if (value) root.style.setProperty(name, value, priority);
        else root.style.removeProperty(name);
      }
    };
  }, [resolved, density, accent, fontFamily, radius]);

  return (
    <ThemeContext.Provider value={resolved}>
      <TooltipProvider>{children}</TooltipProvider>
    </ThemeContext.Provider>
  );
}
