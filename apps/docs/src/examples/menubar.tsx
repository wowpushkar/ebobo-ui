import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@ebobo/ui";

export default function Example() {
  return (
    <Menubar className="w-fit">
      <MenubarMenu>
        <MenubarTrigger>Файл</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Создать</MenubarItem>
          <MenubarItem>Экспортировать</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Вид</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>По группам</MenubarItem>
          <MenubarItem>Списком</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
