"use client";

import type { ComponentProps, ReactElement } from "react";
import type { LucideIcon, LucideProps } from "lucide-react";
import type { TablerIcon, IconProps as TablerProps } from "@tabler/icons-react";
import { HugeiconsIcon, type HugeiconsIconProps, type IconSvgElement } from "@hugeicons/react";
import { useIconSettings, type IconSettings } from "./icon-provider.js";

export type IconSources = {
  lucide: LucideIcon;
  tabler: TablerIcon;
  hugeicons: IconSvgElement;
};

export type IconProps = IconSettings & Omit<ComponentProps<"svg">, "stroke"> & {
  size?: number | string;
  /** A number sets the width, a string keeps SVG stroke color semantics. */
  stroke?: string | number;
  lucideProps?: LucideProps;
  tablerProps?: TablerProps;
  hugeiconsProps?: Omit<HugeiconsIconProps, "icon">;
};

/** One UI role, three statically imported drawings. Always renders a single SVG. */
export function createIcon(sources: IconSources): (props: IconProps) => ReactElement {
  return function EboboIcon({
    iconPack, iconStroke, stroke, strokeWidth, color,
    lucideProps, tablerProps, hugeiconsProps, ...props
  }) {
    const parent = useIconSettings();
    const pack = iconPack ?? parent.iconPack;
    const local = strokeWidth ?? (typeof stroke === "number" ? stroke : undefined) ?? iconStroke;
    const width = local ?? parent.iconStroke;
    const token = parent.fromToken && local == null ? "" : undefined;
    const ink = typeof stroke === "string" ? stroke : color;
    const native = pack === "tabler" ? tablerProps : pack === "hugeicons" ? hugeiconsProps : lucideProps;
    const labelled = props["aria-label"] || props["aria-labelledby"] || props.role ||
      native?.["aria-label"] || native?.["aria-labelledby"] || native?.role ||
      (pack === "tabler" && tablerProps?.title);
    const hidden = labelled ? undefined : true;
    const common = { "data-ebobo-icon": pack, "aria-hidden": hidden, ...props };

    if (pack === "tabler") {
      const custom = tablerProps?.stroke != null || tablerProps?.strokeWidth != null;
      return (
        <sources.tabler {...common} color={ink} stroke={width}
          data-token-stroke={custom ? undefined : token} {...tablerProps} />
      );
    }
    if (pack === "hugeicons") {
      // Hugeicons writes the width on each path and only accepts a numeric strokeWidth.
      const custom = hugeiconsProps?.strokeWidth != null || hugeiconsProps?.absoluteStrokeWidth;
      return (
        <HugeiconsIcon
          {...common}
          icon={sources.hugeicons}
          color={ink}
          data-token-stroke={custom ? undefined : token}
          strokeWidth={typeof width === "number" ? width : undefined}
          style={typeof width === "string" ? { strokeWidth: width, ...props.style } : props.style}
          {...hugeiconsProps}
        />
      );
    }
    const custom = lucideProps?.strokeWidth != null || lucideProps?.absoluteStrokeWidth;
    return (
      <sources.lucide {...common} color={ink} strokeWidth={width}
        data-token-stroke={custom ? undefined : token} {...lucideProps} />
    );
  };
}
