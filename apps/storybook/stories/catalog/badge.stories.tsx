import { Badge, Button } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Счётчик, точка уведомления или статус. Вариант `Badge.Ribbon` накладывается на контейнер. */
const meta = {
  title: "Компоненты/Отображение данных/Badge",
  component: Badge,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="story-row">
      <Badge count={4}><Button variant="outline">Входящие</Button></Badge>
      <Badge status="processing" text="Синхронизация" />
      <Badge color="green" text="Подключено" />
    </div>
  ),
};
