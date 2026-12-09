import { Table, Tag, type TableColumnsType } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

type Project = { id: string; name: string; tasks: number; status: string };
const columns: TableColumnsType<Project> = [
  { title: "Проект", dataIndex: "name" },
  { title: "Задачи", dataIndex: "tasks", sorter: (first, second) => first.tasks - second.tasks },
  { title: "Статус", dataIndex: "status", render: (status: string) => <Tag>{status}</Tag> },
];

/** Таблица Ant Design с сортировкой, фильтрами, выбором строк и прокруткой. Принимает `dataSource` и `columns`. */
const meta = {
  title: "Компоненты/Отображение данных/Table",
  component: Table,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Table
      className="catalog-reading"
      rowKey="id"
      columns={columns}
      dataSource={[
        { id: "atlas", name: "Атлас", tasks: 18, status: "В работе" },
        { id: "nord", name: "Норд", tasks: 9, status: "Готово" },
      ]}
      pagination={false}
    />
  ),
};
