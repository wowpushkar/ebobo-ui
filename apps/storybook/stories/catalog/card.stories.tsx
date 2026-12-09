import { Card, Button, Tag } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Контейнер с заголовком, дополнительным действием и содержимым. Есть вкладки и композиция с `Card.Meta`. */
const meta = {
  title: "Компоненты/Отображение данных/Card",
  component: Card,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Card
      className="catalog-control"
      title="Проект «Атлас»"
      extra={<Button variant="ghost" size="sm">Открыть</Button>}
    >
      <p>Обновление кабинета команды поддержки.</p>
      <Tag>В работе</Tag>
    </Card>
  ),
};
