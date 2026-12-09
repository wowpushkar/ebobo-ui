import { Icon, Button, CheckCircleOutlined, PlusOutlined } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Иконки для действий и статусов. Готовые иконки экспортируются из `@ebobo/ui/icons`. */
const meta = {
  title: "Компоненты/Основы/Icon",
  component: Icon,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="story-row">
      <Button icon={<PlusOutlined />}>Создать проект</Button>
      <CheckCircleOutlined aria-label="Готово" />
      <Icon viewBox="0 0 16 16" aria-label="Избранное">
        <path d="M8 1.5 14.5 8 8 14.5 1.5 8 8 1.5Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </Icon>
    </div>
  ),
};
