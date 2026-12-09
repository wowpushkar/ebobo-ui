import { Space, Button, Input } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Задаёт отступы между элементами. `Space.Compact` соединяет соседние контролы. */
const meta = {
  title: "Компоненты/Компоновка/Space",
  component: Space,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Space vertical size="middle">
      <Space wrap>
        <Button variant="outline">Экспорт</Button>
        <Button variant="outline">Поделиться</Button>
      </Space>
      <Space.Compact>
        <Input aria-label="Код проекта" defaultValue="ATLAS-42" />
        <Button>Найти</Button>
      </Space.Compact>
    </Space>
  ),
};
