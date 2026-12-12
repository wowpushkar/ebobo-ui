import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Menubar",
  id: "компоненты-навигация-menubar",
  component: Menubar,
  parameters: { docs: { description: { component: "Строка групп команд, например в редакторе. Стрелки переключают меню.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@ebobo/ui";


export function Example() {
  return (
    <Menubar className="w-fit"><MenubarMenu><MenubarTrigger>Файл</MenubarTrigger>
      <MenubarContent><MenubarItem>Создать</MenubarItem><MenubarItem>Экспортировать</MenubarItem></MenubarContent>
    </MenubarMenu><MenubarMenu><MenubarTrigger>Вид</MenubarTrigger>
      <MenubarContent><MenubarItem>По группам</MenubarItem><MenubarItem>Списком</MenubarItem></MenubarContent>
    </MenubarMenu></Menubar>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Menubar className="w-fit"><MenubarMenu><MenubarTrigger>Файл</MenubarTrigger>
      <MenubarContent><MenubarItem>Создать</MenubarItem><MenubarItem>Экспортировать</MenubarItem></MenubarContent>
    </MenubarMenu><MenubarMenu><MenubarTrigger>Вид</MenubarTrigger>
      <MenubarContent><MenubarItem>По группам</MenubarItem><MenubarItem>Списком</MenubarItem></MenubarContent>
    </MenubarMenu></Menubar>
  ),
};
