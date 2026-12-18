"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { icons, type IconPack } from "@ebobo/tokens";

export type IconSettings = {
  iconPack?: IconPack;
  iconStroke?: number;
};

type IconTheme = Required<IconSettings> & { fromToken: boolean };
const IconContext = createContext<IconTheme>({
  iconPack: icons.pack, iconStroke: icons.stroke, fromToken: true,
});

export function useIconSettings() {
  return useContext(IconContext);
}

type Props = IconSettings & { children: ReactNode };

/** Project width comes from the CSS token. Scoped widths must also work in portals. */
export function IconThemeProvider({ iconPack, iconStroke, children, project = false }: Props & { project?: boolean }) {
  const parent = useIconSettings();
  const pack = iconPack ?? parent.iconPack;
  const stroke = iconStroke ?? parent.iconStroke;
  const fromToken = project || (iconStroke == null && parent.fromToken);
  const value = useMemo(() => ({ iconPack: pack, iconStroke: stroke, fromToken }), [pack, stroke, fromToken]);
  return <IconContext.Provider value={value}>{children}</IconContext.Provider>;
}

export function IconProvider(props: Props) {
  return <IconThemeProvider {...props} />;
}

/** Keep the same tree when an override changes, so inputs and portalled menus keep state. */
export function withIcons(settings: IconSettings, children: ReactNode) {
  return <IconThemeProvider {...settings}>{children}</IconThemeProvider>;
}
