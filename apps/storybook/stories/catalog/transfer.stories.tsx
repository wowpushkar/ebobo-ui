import { useState, type Key } from "react";
import { Transfer } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Переносит выбранные элементы между двумя списками. Есть поиск и пагинация. */
const meta = {
  title: "Компоненты/Ввод данных/Transfer",
  component: Transfer,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: function TransferExample() {
    const [members, setMembers] = useState<Key[]>(["anna"]);

    return (
      <Transfer
        dataSource={[
          { key: "anna", title: "Анна Морозова" },
          { key: "denis", title: "Денис Пушкарь" },
          { key: "olga", title: "Ольга Соколова" },
        ]}
        targetKeys={members}
        onChange={setMembers}
        titles={["Доступны", "В проекте"]}
        render={(item) => item.title}
      />
    );
  },
};
