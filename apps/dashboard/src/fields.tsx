import { useId, useState } from "react";
import { ru } from "date-fns/locale";
import type { DateRange } from "react-day-picker";
import { CalendarDays } from "@ebobo/ui/icons";
import {
  Button, Calendar, Label, Popover, PopoverContent, PopoverTrigger, Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from "@ebobo/ui";
import { useIsMobile } from "@ebobo/ui/use-mobile";
import { datePresets, shortDate, snapshotDate, type Range } from "./data";

type Option<Value extends string> = { value: Value; label: string };

export function SelectField<Value extends string>({ label, value, options, onChange }: {
  label: string;
  value: Value;
  options: readonly Option<Value>[];
  onChange: (value: Value) => void;
}) {
  const id = useId();
  return (
    <div className="grid min-w-0 gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={(next) => onChange(next as Value)}>
        <SelectTrigger id={id} className="w-full"><SelectValue /></SelectTrigger>
        <SelectContent>
          {options.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  );
}

function localDate(value: string) {
  return new Date(value + "T12:00:00");
}

function civilDate(value: Date) {
  return [value.getFullYear(), value.getMonth() + 1, value.getDate()].map((part) => String(part).padStart(2, "0")).join("-");
}

const dateLabel = new Intl.DateTimeFormat("ru", { dateStyle: "medium" });

export function DatePicker({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const selected = localDate(value);

  return (
    <div className="grid min-w-0 gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Popover open={open} onOpenChange={setOpen} modal>
        <PopoverTrigger asChild>
          <Button type="button" id={id} variant="outline" className="w-full justify-start"
            aria-label={label + ": " + dateLabel.format(selected)}>
            <CalendarDays />{dateLabel.format(selected)}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" collisionPadding={8} className="period-panel w-auto p-0">
          <Calendar mode="single" required selected={selected} defaultMonth={selected} locale={ru}
            disabled={{ after: localDate(snapshotDate) }} onSelect={(day) => { onChange(civilDate(day)); setOpen(false); }} />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export function PeriodPicker({ value, onChange }: { value: Range; onChange: (value: Range) => void }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<DateRange>();
  const mobile = useIsMobile();

  function choose(range: Range) {
    onChange(range);
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={(next) => {
      if (next) setDraft({ from: localDate(value[0]), to: localDate(value[1]) });
      setOpen(next);
    }}>
      <PopoverTrigger asChild>
        <Button variant="outline" aria-label="Период данных"><CalendarDays />{shortDate(value[0])} — {shortDate(value[1])}</Button>
      </PopoverTrigger>
      <PopoverContent className="period-panel w-auto max-w-[calc(100vw-1rem)] p-2" align="end">
        <div className="period-presets flex flex-wrap gap-1">
          {datePresets.map(({ label, value }) => <Button key={label} variant="ghost" size="sm" onClick={() => choose(value)}>{label}</Button>)}
        </div>
        <Calendar mode="range" selected={draft} onSelect={setDraft} defaultMonth={draft?.from} numberOfMonths={mobile ? 1 : 2}
          locale={ru} disabled={{ after: localDate(snapshotDate) }} />
        <div className="flex justify-end border-t p-2">
          <Button size="sm" disabled={!draft?.from || !draft.to} onClick={() => {
            if (draft?.from && draft.to) choose([civilDate(draft.from), civilDate(draft.to)]);
          }}>Применить период</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
