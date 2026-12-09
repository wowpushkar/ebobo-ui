import { Progress } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Показывает выполнение в виде полосы, круга или шкалы. Поддерживает шаги и состояния. */
const meta = {
  title: "Компоненты/Обратная связь/Progress",
  component: Progress,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="story-stack catalog-control">
      <Progress aria-label="Миграция задач" percent={68} />
      <Progress aria-label="Готовность спринта" type="circle" percent={75} size={80} />
      <Progress aria-label="Синхронизация завершена" steps={5} percent={100} status="success" />
    </div>
  ),
};
