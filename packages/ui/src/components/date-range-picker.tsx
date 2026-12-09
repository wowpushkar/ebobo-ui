"use client";

import { DatePicker } from "antd";
import dayjs, { type Dayjs } from "dayjs";
import type { ComponentProps, ReactNode } from "react";
import { antSize, type ControlSize } from "./button.js";

/** A civil date span in YYYY-MM-DD. A null endpoint represents an open end. */
export type DateRange = readonly [start: string | null, end: string | null];

export interface DateRangePreset {
  label: ReactNode;
  /** A fixed or lazily resolved date-only range. */
  value: DateRange | (() => DateRange);
}

type AntRangePickerProps = ComponentProps<typeof DatePicker.RangePicker>;

export interface DateRangePickerProps extends Omit<
  AntRangePickerProps,
  "value" | "defaultValue" | "onChange" | "size" | "showTime" | "picker" | "presets"
> {
  /** Current date range. Use null to clear a controlled field. */
  value?: DateRange | null;
  /** Initial range when uncontrolled. */
  defaultValue?: DateRange | null;
  /** Calls with date-only strings or null when the picker is cleared. */
  onValueChange?: (value: DateRange | null) => void;
  /** Quick selections in the date panel. */
  presets?: DateRangePreset[];
  size?: ControlSize;
}

const civilDateFormat = "YYYY-MM-DD";

function asDay(value: string | null): Dayjs | null {
  if (value === null) return null;
  const day = dayjs(value);
  return day.isValid() && day.format(civilDateFormat) === value ? day : null;
}

function asDayPair([start, end]: DateRange): [Dayjs | null, Dayjs | null] {
  return [asDay(start), asDay(end)];
}

function asDays(value: DateRange | null | undefined): AntRangePickerProps["value"] {
  return value == null ? value : asDayPair(value);
}

function toPickerPreset({ label, value }: DateRangePreset) {
  return { label, value: typeof value === "function" ? () => asDayPair(value()) : asDayPair(value) };
}

/** Selects a range of calendar dates without shifting them across time zones. */
export function DateRangePicker({
  value,
  defaultValue,
  onValueChange,
  format = "DD.MM.YYYY",
  presets,
  size = "md",
  ...props
}: DateRangePickerProps) {
  return (
    <DatePicker.RangePicker
      {...props}
      value={asDays(value)}
      defaultValue={asDays(defaultValue) ?? undefined}
      presets={presets?.map(toPickerPreset)}
      format={format}
      size={antSize[size]}
      onChange={onValueChange && ((days) => onValueChange(days ? [
        days[0]?.format(civilDateFormat) ?? null,
        days[1]?.format(civilDateFormat) ?? null,
      ] : null))}
    />
  );
}
