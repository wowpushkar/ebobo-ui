import { BorderBeam, Card } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Анимирует подсветку вдоль границы элемента. Настраиваются цвет, длина и длительность. */
const meta = {
  title: "Компоненты/Обратная связь/BorderBeam",
  component: BorderBeam,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="catalog-control">
      <BorderBeam duration={5} size={48}>
        <Card title="Идёт синхронизация">Обновляем список задач и участников.</Card>
      </BorderBeam>
    </div>
  ),
};
