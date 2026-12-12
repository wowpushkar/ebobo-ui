import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/ContextMenu",
  id: "компоненты-всплывающие-элементы-contextmenu",
  component: ContextMenu,
  parameters: { docs: { description: { component: "Меню команд для конкретного объекта. Открывается правым кликом, долгим нажатием или клавишей контекстного меню.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@ebobo/ui";


export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} className="block w-fit rounded-lg border border-dashed p-6 text-sm">Открой контекстное меню</ContextMenuTrigger>
      <ContextMenuContent><ContextMenuItem>Скопировать номер</ContextMenuItem><ContextMenuItem>Открыть карточку</ContextMenuItem></ContextMenuContent>
    </ContextMenu>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} className="block w-fit rounded-lg border border-dashed p-6 text-sm">Открой контекстное меню</ContextMenuTrigger>
      <ContextMenuContent><ContextMenuItem>Скопировать номер</ContextMenuItem><ContextMenuItem>Открыть карточку</ContextMenuItem></ContextMenuContent>
    </ContextMenu>
  ),
};
