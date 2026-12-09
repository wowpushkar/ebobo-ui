import { Tabs } from "@pushkar/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Tabs",
  component: Tabs,
  args: {
    defaultValue: "overview",
    items: [
      { key: "overview", label: "Обзор", children: "Обзор проекта" },
      { key: "team", label: "Команда", children: "Участники проекта" },
      { key: "settings", label: "Настройки", children: "Настройки проекта" },
    ],
  },
  parameters: {
    docs: { description: { component: "Переключает панели в пределах текущего раздела. По умолчанию используется группа вкладок в стиле Vega." } },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Группа вкладок" };
export const Underline: Story = { name: "С подчёркиванием", args: { variant: "line" } };
