"use client";

import { AutoComplete, type AutoCompleteProps } from "antd";
import type { ComponentRef, Ref } from "react";
import { antSize, type ControlSize } from "./button.js";

export interface ComboboxProps extends Omit<
  AutoCompleteProps<string>,
  "children" | "value" | "defaultValue" | "onChange" | "size"
> {
  /** Current input text, including text that does not match an option. */
  value?: string;
  /** Initial text when the field is uncontrolled. */
  defaultValue?: string;
  /** Suggestions to display. The input also accepts values outside this list. */
  options?: AutoCompleteProps<string>["options"];
  /** Use a custom filter or turn filtering off for remotely loaded suggestions. */
  showSearch?: AutoCompleteProps<string>["showSearch"];
  /** Calls with the current text after editing, choosing a suggestion or clearing. */
  onValueChange?: (value: string) => void;
  size?: ControlSize;
  ref?: Ref<ComponentRef<typeof AutoComplete>>;
}

/** Accepts free text and shows matching suggestions. Use Select for a fixed choice. */
export function Combobox({
  value,
  defaultValue,
  onValueChange,
  size = "md",
  showSearch,
  ...props
}: ComboboxProps) {
  return (
    <AutoComplete
      {...props}
      value={value}
      defaultValue={defaultValue}
      size={antSize[size]}
      showSearch={showSearch ?? {
        filterOption: (query, option) =>
          String(option?.value ?? "").toLocaleLowerCase().includes(query.toLocaleLowerCase()),
      }}
      onChange={onValueChange && ((nextValue) => onValueChange(nextValue ?? ""))}
    />
  );
}
