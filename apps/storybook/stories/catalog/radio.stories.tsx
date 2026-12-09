import { Radio } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Одиночный выбор. Поддерживает обычные пункты и кнопки в `Radio.Group`. */
const meta = {
  title: "Компоненты/Ввод данных/Radio",
  component: Radio,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Radio.Group aria-label="Уровень доступа" defaultValue="view">
      <Radio value="view">Просмотр</Radio>
      <Radio value="edit">Редактирование</Radio>
      <Radio value="admin" disabled>Управление</Radio>
    </Radio.Group>
  ),
};
