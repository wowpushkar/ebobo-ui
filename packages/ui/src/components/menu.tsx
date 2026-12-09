"use client";

import { Dropdown, type DropdownProps, type MenuProps as AntMenuProps } from "antd";
import type { ReactElement } from "react";

export type MenuItems = NonNullable<AntMenuProps["items"]>;

export interface MenuProps extends Omit<DropdownProps, "children" | "menu"> {
  /** An accessible trigger element, usually a Button. */
  children: ReactElement;
  /** Items, groups, separators and submenus. */
  items: MenuItems;
  /** Calls with the key of the activated item. */
  onAction?: (key: string) => void;
}

/** Opens a list of actions from a trigger. The default trigger is click or keyboard. */
export function Menu({ children, items, onAction, trigger = ["click"], ...props }: MenuProps) {
  return (
    <Dropdown
      {...props}
      trigger={trigger}
      menu={{ items, onClick: onAction && (({ key }) => onAction(key)) }}
    >
      {children}
    </Dropdown>
  );
}
