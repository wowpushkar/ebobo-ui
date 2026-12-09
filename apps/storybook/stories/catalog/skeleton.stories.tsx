import { Skeleton, Card } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Каркас содержимого на время загрузки. Есть шаблоны для текста, аватаров и контролов. */
const meta = {
  title: "Компоненты/Обратная связь/Skeleton",
  component: Skeleton,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Card className="catalog-control">
      <Skeleton active avatar paragraph={{ rows: 2 }} />
    </Card>
  ),
};
