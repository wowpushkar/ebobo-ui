import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Sidebar",
  id: "компоненты-навигация-sidebar",
  component: Sidebar,
  parameters: { docs: { description: { component: "Адаптивная боковая навигация. SidebarProvider управляет состоянием панели, SidebarTrigger её переключает.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@ebobo/ui";


export function Example() {
  return (
    <div className="relative min-h-56 overflow-hidden rounded-lg border [&_[data-slot=sidebar-container]]:absolute [&_[data-slot=sidebar-wrapper]]:min-h-56">
      <SidebarProvider>
        <Sidebar><SidebarHeader>Меридиан</SidebarHeader><SidebarContent><SidebarGroup>
          <SidebarGroupLabel>Операции</SidebarGroupLabel><SidebarGroupContent>
            <SidebarMenu><SidebarMenuItem><SidebarMenuButton isActive>Заказы</SidebarMenuButton></SidebarMenuItem></SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup></SidebarContent></Sidebar>
        <SidebarInset className="flex-row items-start gap-2 p-2"><SidebarTrigger /><span className="p-1 text-sm">Заказы</span></SidebarInset>
      </SidebarProvider>
    </div>
  );
}
` }, story: { height: "350px" } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="relative min-h-56 overflow-hidden rounded-lg border [&_[data-slot=sidebar-container]]:absolute [&_[data-slot=sidebar-wrapper]]:min-h-56">
      <SidebarProvider>
        <Sidebar><SidebarHeader>Меридиан</SidebarHeader><SidebarContent><SidebarGroup>
          <SidebarGroupLabel>Операции</SidebarGroupLabel><SidebarGroupContent>
            <SidebarMenu><SidebarMenuItem><SidebarMenuButton isActive>Заказы</SidebarMenuButton></SidebarMenuItem></SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup></SidebarContent></Sidebar>
        <SidebarInset className="flex-row items-start gap-2 p-2"><SidebarTrigger /><span className="p-1 text-sm">Заказы</span></SidebarInset>
      </SidebarProvider>
    </div>
  ),
};
