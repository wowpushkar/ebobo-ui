import { Popover, Button, Tag } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Всплывающая панель с заголовком и содержимым. Поддерживает клик, фокус и наведение. */
const meta = {
  title: "Компоненты/Отображение данных/Popover",
  component: Popover,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Popover
      trigger="click"
      title="Доступ к проекту"
      content={<><Tag>Просмотр</Tag> 3 участника</>}
    >
      <Button variant="outline">Участники</Button>
    </Popover>
  ),
};
