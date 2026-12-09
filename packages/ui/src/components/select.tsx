"use client";

import { Select as AntSelect, type SelectProps as AntSelectProps } from "antd";
import type { BaseOptionType, DefaultOptionType } from "antd/es/select/index.js";
import type { ComponentRef, Ref } from "react";
import { antSize, type ControlSize } from "./button.js";

export type SelectOption = DefaultOptionType;

export interface SelectProps<Value = string, Option extends BaseOptionType = DefaultOptionType>
  extends Omit<AntSelectProps<Value, Option>, "onChange" | "size" | "value" | "defaultValue" | "options"> {
  /** Current selection. In multiple and tags mode this value is an array. */
  value?: Value | null;
  /** Initial selection when uncontrolled. */
  defaultValue?: Value;
  /** Available values and display labels. */
  options?: Option[];
  /** Use multiple or tags with an array value. Single selection is the default. */
  mode?: AntSelectProps<Value, Option>["mode"];
  /** Enables search and optionally configures filtering. */
  showSearch?: AntSelectProps<Value, Option>["showSearch"];
  /** Shows the clear action for the current selection. */
  allowClear?: AntSelectProps<Value, Option>["allowClear"];
  /** Calls with the new value and matching option. A cleared single select yields undefined. */
  onValueChange?: (value: Value | undefined, option?: Option | Option[]) => void;
  size?: ControlSize;
  ref?: Ref<ComponentRef<typeof AntSelect>>;
}

/** Selects existing options. The generic value can be an array in multiple mode. */
export function Select<Value = string, Option extends BaseOptionType = DefaultOptionType>({
  onValueChange,
  size = "md",
  ...props
}: SelectProps<Value, Option>) {
  return <AntSelect<Value, Option> {...props} size={antSize[size]} onChange={onValueChange} />;
}
