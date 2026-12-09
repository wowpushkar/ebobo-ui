"use client";

import { Tabs as AntTabs, type TabsProps as AntTabsProps } from "antd";
import type { ComponentRef, Ref } from "react";

export interface TabsProps extends Omit<AntTabsProps, "type" | "activeKey" | "defaultActiveKey" | "onChange"> {
  /** Key of the current panel. */
  value?: string;
  /** Initial panel key when uncontrolled. */
  defaultValue?: string;
  /** Calls with the newly selected panel key. */
  onValueChange?: (key: string) => void;
  /** Pill group or a single underline. */
  variant?: "pill" | "line";
  ref?: Ref<ComponentRef<typeof AntTabs>>;
}

/** Switches between related panels in the same context. */
export function Tabs({
  value,
  defaultValue,
  onValueChange,
  variant = "pill",
  className,
  ...props
}: TabsProps) {
  const classes = [variant === "pill" && "ebobo-tabs--pill", className].filter(Boolean).join(" ");
  return (
    <AntTabs
      {...props}
      type="line"
      className={classes}
      activeKey={value}
      defaultActiveKey={defaultValue}
      onChange={onValueChange}
    />
  );
}
