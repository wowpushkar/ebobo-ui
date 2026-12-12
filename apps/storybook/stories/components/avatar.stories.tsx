import { Avatar, AvatarFallback } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Avatar",
  id: "компоненты-данные-avatar",
  component: Avatar,
  parameters: { docs: { description: { component: "Показывает изображение пользователя. AvatarFallback выводит инициалы при его отсутствии.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Avatar, AvatarFallback } from "@ebobo/ui";


export function Example() {
  return (
    <div className="flex items-center gap-3"><Avatar><AvatarFallback>АК</AvatarFallback></Avatar>
      <Avatar size="lg"><AvatarFallback>МП</AvatarFallback></Avatar></div>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="flex items-center gap-3"><Avatar><AvatarFallback>АК</AvatarFallback></Avatar>
      <Avatar size="lg"><AvatarFallback>МП</AvatarFallback></Avatar></div>
  ),
};
