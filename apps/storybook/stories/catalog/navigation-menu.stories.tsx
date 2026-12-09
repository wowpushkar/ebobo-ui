import { NavigationMenu } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Горизонтальная или боковая навигация с выбранным пунктом и вложенными разделами. */
const meta = {
  title: "Компоненты/Навигация/NavigationMenu",
  component: NavigationMenu,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <NavigationMenu
      mode="inline"
      className="catalog-menu"
      defaultSelectedKeys={["active"]}
      defaultOpenKeys={["projects"]}
      items={[
        { key: "overview", label: "Обзор" },
        { key: "projects", label: "Проекты", children: [
          { key: "active", label: "Активные" },
          { key: "archive", label: "Архив" },
        ] },
        { key: "team", label: "Команда" },
      ]}
    />
  ),
};
