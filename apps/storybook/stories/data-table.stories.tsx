import { DataTable, type DataTableColumns } from "@pushkar/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

interface Project {
  id: string;
  name: string;
  status: "Активен" | "Черновик";
}

const rows: Project[] = [
  { id: "a1", name: "Атлас", status: "Активен" },
  { id: "m2", name: "Модуль", status: "Черновик" },
  { id: "s3", name: "Старт", status: "Активен" },
];

const columns: DataTableColumns<Project> = [
  { title: "Проект", dataIndex: "name", key: "name", sorter: (a, b) => a.name.localeCompare(b.name, "ru") },
  {
    title: "Статус",
    dataIndex: "status",
    key: "status",
    filters: [
      { text: "Активен", value: "Активен" },
      { text: "Черновик", value: "Черновик" },
    ],
    onFilter: (value, row) => row.status === value,
  },
];

const meta: Meta<typeof DataTable<Project>> = {
  title: "Компоненты/DataTable",
  component: DataTable,
  args: { rows, columns, rowKey: "id", pagination: false },
  parameters: {
    docs: { description: { component: "Типизированная таблица на Ant Design. `onChange` даёт пагинацию, фильтры, сортировку и причину изменения. Для ошибки доступны `error` и `onRetry`." } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Сортировка и фильтры" };

export const Selectable: Story = { name: "Выбор строк", args: { rowSelection: {} } };

export const Empty: Story = { name: "Без данных", args: { rows: [] } };

export const WithError: Story = {
  name: "Ошибка и повтор",
  render: function ErrorStory(args) {
    const [failed, setFailed] = useState(true);
    return (
      <DataTable
        {...args}
        rows={failed ? [] : args.rows}
        error={failed ? "Проекты не загрузились" : undefined}
        onRetry={() => setFailed(false)}
      />
    );
  },
};
