import { DatePicker } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Выбор дня, недели, месяца, квартала или года. Есть ввод с клавиатуры и диапазоны. */
const meta = {
  title: "Компоненты/Ввод данных/DatePicker",
  component: DatePicker,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="story-row">
      <DatePicker aria-label="Срок задачи" placeholder="Срок задачи" format="DD.MM.YYYY" />
      <DatePicker aria-label="Отчётный месяц" picker="month" placeholder="Отчётный месяц" />
    </div>
  ),
};
