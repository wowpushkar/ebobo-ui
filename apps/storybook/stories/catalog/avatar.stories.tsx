import { Avatar } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/** Представляет участника фотографией, иконкой или инициалами. Группа сворачивает лишние аватары. */
const meta = {
  title: "Компоненты/Отображение данных/Avatar",
  component: Avatar,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Пример",
  render: () => (
    <Avatar.Group max={{ count: 3 }}>
      <Avatar aria-label="Анна Морозова">АМ</Avatar>
      <Avatar aria-label="Денис Пушкарь">ДП</Avatar>
      <Avatar aria-label="Ольга Соколова">ОС</Avatar>
      <Avatar aria-label="Иван Белов">ИБ</Avatar>
    </Avatar.Group>
  ),
};
