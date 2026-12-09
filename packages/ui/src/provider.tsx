"use client";

import { App, ConfigProvider, type ConfigProviderProps } from "antd";
import ruRU from "antd/locale/ru_RU.js";
import "dayjs/locale/ru.js";
import { useMemo, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { cssVariables, type ColorScheme, type Density } from "@pushkar/tokens";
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
    header: "pds-tabs-header",
    item: "pds-tabs-item",
    indicator: "pds-tabs-indicator",
  },
};

export interface UiProviderProps {
  children: ReactNode;
  /** Follow the browser preference or choose an explicit color scheme. */
  colorScheme?: ColorScheme | "system";
  /** Comfortable for forms, compact for dense interfaces. */
  density?: Density;
  /** Ant locale used by calendars, pagination and other controls. Defaults to Russian. */
  locale?: ConfigProviderProps["locale"];
}

/** Apply Pushkar UI tokens and the Ant Design component theme at an application boundary. */
export function UiProvider({
  children,
  colorScheme = "system",
  density = "comfortable",
  locale = russianLocale,
}: UiProviderProps) {
  const prefersDark = useSyncExternalStore(subscribeToColorScheme, getClientDark, getServerDark);
  const scheme = colorScheme === "system" ? (prefersDark ? "dark" : "light") : colorScheme;
  const theme = useMemo(() => createUiTheme(scheme, density), [scheme, density]);
  const style = useMemo(
    () => ({ ...cssVariables(scheme, density), colorScheme: scheme }) as CSSProperties,
    [scheme, density],
  );

  const modal = useMemo(() => ({ styles: { container: style } }), [style]);

  return (
    <ConfigProvider theme={theme} locale={locale} tabs={tabs} modal={modal}>
      <App className="pds-root" style={style}>
        {children}
      </App>
    </ConfigProvider>
  );
}
