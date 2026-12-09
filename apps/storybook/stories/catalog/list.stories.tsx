import { List } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Устаревший список с готовыми элементами. Для новых списков с виртуализацией используй `Listy`. */
const meta = {
  title: "Компоненты/Отображение данных/List",
  component: List,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <List
      className="catalog-control"
      bordered
      dataSource={["Обновить макеты", "Подготовить прототип", "Назначить ревью"]}
      renderItem={(item) => <List.Item>{item}</List.Item>}
    />
  ),
};
