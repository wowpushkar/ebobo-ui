import { Alert } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Сообщение внутри страницы с заданной важностью. Поддерживает иконку, описание и закрытие. */
const meta = {
  title: "Компоненты/Обратная связь/Alert",
  component: Alert,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="story-stack catalog-reading">
      <Alert title="Настройки сохранены" type="success" showIcon />
      <Alert title="Проверь права доступа" description="Двое гостей смогут видеть новые задачи." type="warning" showIcon closable />
    </div>
  ),
};
