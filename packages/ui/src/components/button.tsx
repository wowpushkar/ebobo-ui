"use client";

import { Button as AntButton, type ButtonProps as AntButtonProps } from "antd";
import type { ComponentRef, Ref } from "react";

export type ControlSize = "sm" | "md" | "lg";

export const antSize = {
  sm: "small",
  md: "middle",
  lg: "large",
} as const;

const appearances = {
  primary: { variant: "solid", color: "primary" },
  secondary: { variant: "filled", color: "default" },
  outline: { variant: "outlined", color: "default" },
  ghost: { variant: "text", color: "default" },
  destructive: { variant: "solid", color: "danger" },
  link: { variant: "link", color: "primary" },
} as const;

export interface ButtonProps extends Omit<AntButtonProps, "variant" | "color" | "type" | "size" | "danger"> {
  /** Visual priority of the action. */
  variant?: keyof typeof appearances;
  /** Height of the control. */
  size?: ControlSize;
  ref?: Ref<ComponentRef<typeof AntButton>>;
}

/** Triggers an action. Use one primary action per action group. */
export function Button({ variant = "primary", size = "md", ...props }: ButtonProps) {
  return <AntButton {...props} {...appearances[variant]} size={antSize[size]} />;
}
