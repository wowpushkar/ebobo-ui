import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@ebobo/ui";

export default function Example() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Отчёты</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-44 gap-1">
              <NavigationMenuLink href="/meridian.html#overview">Продажи</NavigationMenuLink>
              <NavigationMenuLink href="/meridian.html#analytics">Каналы</NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
