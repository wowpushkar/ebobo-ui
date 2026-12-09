import { Breadcrumb } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Отображает путь до текущей страницы. Пункты передаются через `items`. */
const meta = {
  title: "Компоненты/Навигация/Breadcrumb",
  component: Breadcrumb,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Breadcrumb items={[
      { title: "Рабочее пространство", href: "#workspace" },
      { title: "Проекты", href: "#projects" },
      { title: "Атлас" },
    ]} />
  ),
};
