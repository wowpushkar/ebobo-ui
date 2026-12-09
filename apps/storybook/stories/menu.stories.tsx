import { Button, Menu } from "@pushkar/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta = {
  title: "Компоненты/Menu",
  component: Menu,
  args: {
    children: <Button variant="outline">Действия</Button>,
    items: [
      { key: "copy", label: "Копировать" },
      { key: "rename", label: "Переименовать" },
      { key: "share", label: "Поделиться", disabled: true },
      { type: "divider" },
      { key: "archive", label: "Архивировать", danger: true },
    ],
    placement: "bottomLeft",
  },
  parameters: {
    docs: { description: { component: "Меню действий для текущего объекта. `onAction` получает ключ пункта. Триггером служит доступная кнопка." } },
  },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Действия проекта",
  render: function MenuStory(args) {
    const [action, setAction] = useState("");
    return (
      <div className="story-stack">
        <div><Menu {...args} onAction={setAction} /></div>
        <span className="story-result" role="status">{action && "Выбрано действие " + action}</span>
      </div>
    );
  },
};
