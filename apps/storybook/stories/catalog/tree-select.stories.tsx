import { TreeSelect } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Выбор узлов из дерева в выпадающей панели. Поддерживает поиск и выбор по чекбоксам. Тип `TreeSelectProps` доступен из `@ebobo/ui`. */
const meta = {
  title: "Компоненты/Ввод данных/TreeSelect",
  component: TreeSelect,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <TreeSelect
      aria-label="Зоны проекта"
      className="catalog-control"
      placeholder="Выбери зоны проекта"
      treeCheckable
      treeDefaultExpandAll
      treeData={[
        { title: "Дизайн", value: "design", children: [
          { title: "Исследования", value: "research" },
          { title: "Интерфейс", value: "ui" },
        ] },
        { title: "Разработка", value: "engineering" },
      ]}
    />
  ),
};
