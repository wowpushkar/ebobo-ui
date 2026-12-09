import { Divider } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Разделяет группы по горизонтали или по вертикали. Может содержать подпись. */
const meta = {
  title: "Компоненты/Компоновка/Divider",
  component: Divider,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="catalog-reading">
      <p>Основные настройки проекта</p>
      <Divider>Доступ</Divider>
      <span>Редактирование</span>
      <Divider vertical />
      <span>Просмотр</span>
    </div>
  ),
};
