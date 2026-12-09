import { Listy } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Список с виртуализацией, группировкой, закреплёнными заголовками и переходом к записи через ref. */
const meta = {
  title: "Компоненты/Отображение данных/Listy",
  component: Listy,
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  name: "Пример",
  render: () => {
    const tasks = Array.from({ length: 250 }, (_, index) => ({
      id: index + 1,
      title: `Задача спринта №${index + 1}`,
    }));

    return (
      <Listy
        aria-label="Задачи спринта"
        className="catalog-control"
        height={200}
        virtual
        rowHoverable
        items={tasks}
        rowKey={(task) => task.id}
        itemRender={(task) => <div className="catalog-list-row">{task.title}</div>}
      />
    );
  },
};
