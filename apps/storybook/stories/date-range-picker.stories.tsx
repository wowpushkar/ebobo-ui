import { DateRangePicker, type DateRange } from "@pushkar/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta = {
  title: "Компоненты/DateRangePicker",
  component: DateRangePicker,
  args: {
    defaultValue: ["2026-12-01", "2026-12-09"],
    placeholder: ["Начало периода", "Конец периода"],
  },
  parameters: {
    docs: { description: { component: "Диапазон календарных дат. Публичный формат `[start, end]` из строк `YYYY-MM-DD`. Очистка передаёт `null`." } },
  },
} satisfies Meta<typeof DateRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Выбор периода" };

export const Presets: Story = {
  name: "Быстрые периоды",
  render: function PresetsStory(args) {
    const [range, setRange] = useState<DateRange | null>(args.defaultValue ?? null);
    return (
      <div className="story-stack">
        <div>
          <DateRangePicker
            placeholder={args.placeholder}
            value={range}
            onValueChange={setRange}
            presets={[
              { label: "Первая неделя декабря", value: ["2026-12-01", "2026-12-07"] },
              { label: "Декабрь", value: ["2026-12-01", "2026-12-31"] },
            ]}
          />
        </div>
        <span className="story-result" role="status">{range?.join(" — ") ?? "Период сброшен"}</span>
      </div>
    );
  },
};
