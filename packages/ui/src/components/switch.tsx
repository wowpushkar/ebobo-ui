"use client";

import { Switch as AntSwitch, type SwitchProps as AntSwitchProps } from "antd";
import { useId, type ComponentRef, type ReactNode, type Ref } from "react";

export interface SwitchProps extends Omit<AntSwitchProps, "onChange" | "value" | "defaultValue"> {
  /** Visible label for the switch. */
  label?: ReactNode;
  /** Calls with the new checked state. */
  onCheckedChange?: (checked: boolean) => void;
  ref?: Ref<ComponentRef<typeof AntSwitch>>;
}

/** Toggles an immediately applied setting. */
export function Switch({ label, id, onCheckedChange, ...props }: SwitchProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;

  return (
    <span className="ebobo-switch">
      <AntSwitch {...props} id={switchId} onChange={onCheckedChange} />
      {label != null && <label htmlFor={switchId}>{label}</label>}
    </span>
  );
}
