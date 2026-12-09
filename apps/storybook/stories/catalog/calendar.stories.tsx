import { Calendar, Badge } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Календарная сетка с выбором даты и пользовательским содержимым ячеек. */
const meta = {
  title: "Компоненты/Отображение данных/Calendar",
  component: Calendar,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="catalog-reading">
      <Calendar
        fullscreen={false}
        cellRender={(date, info) => info.type === "date" && [3, 10, 18].includes(date.date()) ? <Badge status="default" /> : info.originNode}
      />
    </div>
  ),
};
