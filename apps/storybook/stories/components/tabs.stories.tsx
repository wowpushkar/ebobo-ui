import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Tabs",
  id: "компоненты-навигация-tabs",
  component: Tabs,
  parameters: { docs: { description: { component: "Переключает панели содержимого. Значение вкладки связывает TabsTrigger и TabsContent.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ebobo/ui";


export function Example() {
  return (
    <Tabs defaultValue="orders" className="max-w-sm">
      <TabsList><TabsTrigger value="orders">Заказы</TabsTrigger><TabsTrigger value="channels">Каналы</TabsTrigger></TabsList>
      <TabsContent value="orders" className="p-3 text-sm">Заказы за выбранный период</TabsContent>
      <TabsContent value="channels" className="p-3 text-sm">Интернет-магазин и розница</TabsContent>
    </Tabs>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Tabs defaultValue="orders" className="max-w-sm">
      <TabsList><TabsTrigger value="orders">Заказы</TabsTrigger><TabsTrigger value="channels">Каналы</TabsTrigger></TabsList>
      <TabsContent value="orders" className="p-3 text-sm">Заказы за выбранный период</TabsContent>
      <TabsContent value="channels" className="p-3 text-sm">Интернет-магазин и розница</TabsContent>
    </Tabs>
  ),
};
