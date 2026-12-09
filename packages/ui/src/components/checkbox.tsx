"use client";

import { Checkbox as AntCheckbox, type CheckboxProps as AntCheckboxProps } from "antd";
import type { ComponentRef, Ref } from "react";

export interface CheckboxProps extends Omit<AntCheckboxProps, "onChange"> {
  /** Calls with the new checked state. */
  onCheckedChange?: (checked: boolean) => void;
  ref?: Ref<ComponentRef<typeof AntCheckbox>>;
}

/** Toggles a choice. Use the indeterminate state to represent a partially selected group. */
export function Checkbox({ onCheckedChange, ...props }: CheckboxProps) {
  return <AntCheckbox {...props} onChange={onCheckedChange && ((event) => onCheckedChange(event.target.checked))} />;
}
