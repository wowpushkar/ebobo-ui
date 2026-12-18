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
              <NavigationMenuLink href={import.meta.env.BASE_URL + "meridian.html#overview"}>Продажи</NavigationMenuLink>
              <NavigationMenuLink href={import.meta.env.BASE_URL + "meridian.html#analytics"}>Каналы</NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
