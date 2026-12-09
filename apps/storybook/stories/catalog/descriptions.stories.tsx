import { Descriptions, Tag } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Поля с названием и значением для карточек записей. Поддерживает сетку и границы. */
const meta = {
  title: "Компоненты/Отображение данных/Descriptions",
  component: Descriptions,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Descriptions
      className="catalog-reading"
      title="О проекте"
      column={2}
      bordered
      items={[
        { key: "owner", label: "Владелец", children: "Анна Морозова" },
        { key: "status", label: "Статус", children: <Tag>В работе</Tag> },
        { key: "team", label: "Команда", children: "Продукт" },
        { key: "id", label: "Код", children: "ATLAS-42" },
      ]}
    />
  ),
};
