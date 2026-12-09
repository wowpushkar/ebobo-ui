import { Tag } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Метка категории или статуса. Поддерживает цвет, иконку и удаление. `Tag.CheckableTag` работает как переключаемый фильтр. */
const meta = {
  title: "Компоненты/Отображение данных/Tag",
  component: Tag,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <div className="story-row">
      <Tag>Документация</Tag>
      <Tag color="success">Готово</Tag>
      <Tag closable>Спринт 3</Tag>
    </div>
  ),
};
