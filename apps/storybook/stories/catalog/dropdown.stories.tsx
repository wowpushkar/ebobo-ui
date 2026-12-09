import { Dropdown, Button } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Всплывающее меню с поддержкой наведения, клика и контекстного меню. Пункты передаются в `menu.items`. */
const meta = {
  title: "Компоненты/Навигация/Dropdown",
  component: Dropdown,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Dropdown
      trigger={["click"]}
      menu={{ items: [
        { key: "share", label: "Скопировать ссылку" },
        { key: "duplicate", label: "Дублировать проект" },
        { type: "divider" },
        { key: "archive", label: "Архивировать", danger: true },
      ] }}
    >
      <Button variant="outline">Действия проекта</Button>
    </Dropdown>
  ),
};
