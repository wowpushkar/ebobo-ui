import { Empty, Button } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Пустое состояние с иллюстрацией, пояснением и следующим действием. */
const meta = {
  title: "Компоненты/Отображение данных/Empty",
  component: Empty,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="В этом проекте пока нет задач">
      <Button>Создать задачу</Button>
    </Empty>
  ),
};
