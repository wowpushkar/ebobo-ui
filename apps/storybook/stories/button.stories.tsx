import { Button } from "@pushkar/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Button",
  component: Button,
  args: { children: "Сохранить", variant: "primary" },
  parameters: {
    docs: { description: { component: "Действие с явным приоритетом. Для отправки формы используй `htmlType=\"submit\"`." } },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Основное действие" };

export const Variants: Story = {
  name: "Варианты",
  render: () => (
    <div className="story-row">
      <Button>Сохранить</Button>
      <Button variant="secondary">Черновик</Button>
      <Button variant="outline">Отмена</Button>
      <Button variant="ghost">Закрыть</Button>
      <Button variant="link" href="#details">Подробнее</Button>
      <Button variant="destructive">Удалить</Button>
    </div>
  ),
};

export const States: Story = {
  name: "Загрузка и блокировка",
  render: () => (
    <div className="story-row">
      <Button loading>Сохраняем</Button>
      <Button variant="outline" disabled>Недоступно</Button>
    </div>
  ),
};
