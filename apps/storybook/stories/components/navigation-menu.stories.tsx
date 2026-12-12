import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/NavigationMenu",
  id: "компоненты-навигация-navigationmenu",
  component: NavigationMenu,
  parameters: { docs: { description: { component: "Группирует ссылки сайта. Триггер раскрывает панель раздела и поддерживает клавиатурную навигацию.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@ebobo/ui";


export function Example() {
  return (
    <NavigationMenu>
      <NavigationMenuList><NavigationMenuItem>
        <NavigationMenuTrigger>Отчёты</NavigationMenuTrigger>
        <NavigationMenuContent><div className="grid w-44 gap-1">
          <NavigationMenuLink href="#sales">Продажи</NavigationMenuLink><NavigationMenuLink href="#channels">Каналы</NavigationMenuLink>
        </div></NavigationMenuContent>
      </NavigationMenuItem></NavigationMenuList>
    </NavigationMenu>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <NavigationMenu>
      <NavigationMenuList><NavigationMenuItem>
        <NavigationMenuTrigger>Отчёты</NavigationMenuTrigger>
        <NavigationMenuContent><div className="grid w-44 gap-1">
          <NavigationMenuLink href="#sales">Продажи</NavigationMenuLink><NavigationMenuLink href="#channels">Каналы</NavigationMenuLink>
        </div></NavigationMenuContent>
      </NavigationMenuItem></NavigationMenuList>
    </NavigationMenu>
  ),
};
