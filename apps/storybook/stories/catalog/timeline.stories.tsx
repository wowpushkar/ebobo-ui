import { Timeline } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Хронология с точками, подписями и состояниями. Поддерживает настройку направления и размещения. */
const meta = {
  title: "Компоненты/Отображение данных/Timeline",
  component: Timeline,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Timeline items={[
      { title: "09 дек", content: "Макеты отправлены на ревью", color: "green" },
      { title: "07 дек", content: "Готов прототип" },
      { title: "04 дек", content: "Проект создан" },
    ]} />
  ),
};
