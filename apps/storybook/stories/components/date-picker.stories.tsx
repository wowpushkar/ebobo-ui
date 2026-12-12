import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { Button, Calendar, Popover, PopoverContent, PopoverTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const dateLabel = new Intl.DateTimeFormat("ru-RU", { dateStyle: "long" });

function DatePickerExample() {
  const [date, setDate] = useState<Date>();
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline"><CalendarDays />{date ? dateLabel.format(date) : "Выбрать дату"}</Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar mode="single" selected={date} defaultMonth={date} onSelect={(value) => {
          setDate(value);
          setOpen(false);
        }} />
      </PopoverContent>
    </Popover>
  );
}

const meta = {
  title: "Компоненты/DatePicker",
  parameters: { docs: {
    description: { component: "Выбор даты из Calendar, открытого через Popover. Для диапазона используй режим range и записывай выбранный диапазон в состоянии приложения." },
    story: { height: "410px" },
  } },
} satisfies Meta;

export default meta;
export const Example: StoryObj = { name: "Пример", render: DatePickerExample };
