"use client";

import { App, ConfigProvider, type ConfigProviderProps } from "antd";
import ruRU from "antd/locale/ru_RU.js";
import "dayjs/locale/ru.js";
import { useMemo, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { cssVariables, font, type ColorScheme, type Density } from "@ebobo/tokens";
import { createUiTheme } from "./theme.js";

const darkMediaQuery = "(prefers-color-scheme: dark)";

type AntLocale = NonNullable<ConfigProviderProps["locale"]>;
const russianLocale = ("default" in ruRU ? ruRU.default : ruRU) as AntLocale;

function subscribeToColorScheme(listener: () => void) {
  const media = window.matchMedia(darkMediaQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getClientDark() {
  return window.matchMedia(darkMediaQuery).matches;
}

function getServerDark() {
  return false;
}

const tabs = {
  classNames: {
    header: "ebobo-tabs-header",
    item: "ebobo-tabs-item",
    indicator: "ebobo-tabs-indicator",
  },
};

export interface UiProviderProps {
  children: ReactNode;
  /** Follow the browser preference or choose an explicit color scheme. */
  colorScheme?: ColorScheme | "system";
  /** Comfortable for forms, compact for dense interfaces. */
  density?: Density;
  /** CSS font-family stack for this project. Defaults to the system stack. */
  fontFamily?: string;
  /** Ant locale used by calendars, pagination and other controls. Defaults to Russian. */
  locale?: ConfigProviderProps["locale"];
}

/** Apply Ebobo UI tokens and the Ant Design component theme at an application boundary. */
export function UiProvider({
  children,
  colorScheme = "system",
  density = "comfortable",
  fontFamily = font.family,
  locale = russianLocale,
}: UiProviderProps) {
  const prefersDark = useSyncExternalStore(subscribeToColorScheme, getClientDark, getServerDark);
  const scheme = colorScheme === "system" ? (prefersDark ? "dark" : "light") : colorScheme;
  const theme = useMemo(() => createUiTheme(scheme, density, fontFamily), [scheme, density, fontFamily]);
  const style = useMemo(
    () => ({
      ...cssVariables(scheme, density),
      "--ebobo-font-family": fontFamily,
      colorScheme: scheme,
    }) as CSSProperties,
    [scheme, density, fontFamily],
  );

  const modal = useMemo(() => ({ styles: { container: style } }), [style]);

  return (
    <ConfigProvider theme={theme} locale={locale} tabs={tabs} modal={modal}>
      <App className="ebobo-root" style={style}>
        {children}
      </App>
    </ConfigProvider>
  );
}
