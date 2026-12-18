"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import type { Density, ResolvedTheme, Theme } from "@ebobo/tokens";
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

export function useResolvedTheme(theme: Theme): ResolvedTheme {
  const system = useSyncExternalStore(subscribeToColorScheme, getSystemTheme, () => "light" as const);
  return theme === "system" ? system : theme;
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
  // Limit only the gradient stop that moves toward the text colour.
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
    hover: darkText ? "white" : "black",
  };
}

export type EboboProviderProps = IconSettings & {
  children: ReactNode;
  theme?: Theme;
  density?: Density;
  /** A six-digit sRGB HEX color. Null restores the Neutral palette. */
  accent?: string | null;
  /** Use a tonal gradient on primary buttons unless overridden by Button.gradient. */
  buttonGradient?: boolean;
  /** Overrides the system font stack for the current document. */
  fontFamily?: string;
  /** Base radius as a CSS length, such as 0.75rem. */
  radius?: string;
};

export function EboboProvider({
  children, theme = "system", density = "comfortable", accent, buttonGradient, fontFamily, radius, iconPack, iconStroke,
}: EboboProviderProps) {
  const resolved = useResolvedTheme(theme);

  useEffect(() => {
    const root = document.documentElement;
    const wasDark = root.classList.contains("dark");
    const previousTheme = root.getAttribute("data-ebobo-theme");
    const previousDensity = root.getAttribute("data-ebobo-density");
    const accentColor = accent && /^#[0-9a-f]{6}$/i.test(accent) ? accent : undefined;
    const ink = accentColor ? `color-mix(in srgb, ${accentColor} 55%, ${resolved === "dark" ? "#fff" : "#000"})` : undefined;
    const button = accentColor ? accentInk(accentColor) : undefined;
    const properties = {
      "--ebobo-font-family": fontFamily,
      "--ebobo-icon-stroke": iconStroke?.toString(),
      "--radius": radius,
      "--primary": accentColor,
      "--primary-foreground": button?.foreground,
      "--ebobo-button-hover-ink": button?.hover,
      "--ebobo-button-highlight": button?.highlight,
      "--ebobo-button-shade": button?.shade,
      "--ebobo-button-fill": buttonGradient == null ? undefined : buttonGradient ? "var(--ebobo-button-gradient)" : "none",
      "--chart-1": accentColor,
      "--ring": ink,
      "--accent-link": ink,
      "--sidebar-primary": accentColor,
      "--sidebar-primary-foreground": button?.foreground,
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
  }, [resolved, density, accent, buttonGradient, fontFamily, radius, iconStroke]);

  return (
    <ThemeContext.Provider value={resolved}>
      <IconThemeProvider project iconPack={iconPack} iconStroke={iconStroke}>
        <TooltipProvider>{children}</TooltipProvider>
      </IconThemeProvider>
    </ThemeContext.Provider>
  );
}
