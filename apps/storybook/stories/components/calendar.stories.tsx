import { useState } from "react";
import { Calendar } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

type DateRange = { from: Date | undefined; to?: Date };

const meta = {
  title: "Компоненты/Calendar",
  id: "компоненты-формы-calendar",
  component: Calendar,
  parameters: { docs: { description: { component: "Календарь с поддержкой одиночной даты, нескольких дат и диапазона. Передай locale для подписей месяцев и дней.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { useState } from "react";
import { Calendar } from "@ebobo/ui";
import type { DateRange } from "react-day-picker";

export function Example() {
  const [range, setRange] = useState<DateRange | undefined>();
  return <Calendar mode="range" selected={range} onSelect={setRange} className="rounded-lg border" />;
}
` }, story: { height: "365px" } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: function RangeCalendar() {
    const [range, setRange] = useState<DateRange | undefined>();
    return <Calendar mode="range" selected={range} onSelect={setRange} className="rounded-lg border" />;
  },
};
