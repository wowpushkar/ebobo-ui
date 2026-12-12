import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/DropdownMenu",
  id: "компоненты-всплывающие-элементы-dropdownmenu",
  component: DropdownMenu,
  parameters: { docs: { description: { component: "Меню действий, открываемое кнопкой. Используй onSelect для действия пункта.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@ebobo/ui";


export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="outline">Действия</Button></DropdownMenuTrigger>
      <DropdownMenuContent align="start"><DropdownMenuItem>Открыть заказ</DropdownMenuItem><DropdownMenuItem>Экспортировать</DropdownMenuItem>
        <DropdownMenuSeparator /><DropdownMenuItem variant="destructive">Удалить</DropdownMenuItem></DropdownMenuContent>
    </DropdownMenu>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="outline">Действия</Button></DropdownMenuTrigger>
      <DropdownMenuContent align="start"><DropdownMenuItem>Открыть заказ</DropdownMenuItem><DropdownMenuItem>Экспортировать</DropdownMenuItem>
        <DropdownMenuSeparator /><DropdownMenuItem variant="destructive">Удалить</DropdownMenuItem></DropdownMenuContent>
    </DropdownMenu>
  ),
};
