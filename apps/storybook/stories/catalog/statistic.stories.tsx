import { Statistic, Card } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Показывает числовой показатель с единицей измерения. `Statistic.Timer` отображает таймер. */
const meta = {
  title: "Компоненты/Отображение данных/Statistic",
  component: Statistic,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Card className="catalog-control">
      <Statistic title="Задачи за спринт" value={24} suffix="из 30" />
    </Card>
  ),
};
