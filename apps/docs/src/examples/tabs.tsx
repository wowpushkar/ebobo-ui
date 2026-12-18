import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ebobo/ui";

export default function Example() {
  return (
    <Tabs defaultValue="orders" className="max-w-sm">
      <TabsList>
        <TabsTrigger value="orders">Заказы</TabsTrigger>
        <TabsTrigger value="channels">Каналы</TabsTrigger>
      </TabsList>
      <TabsContent value="orders" className="p-3 text-sm">
        Заказы за выбранный период
      </TabsContent>
      <TabsContent value="channels" className="p-3 text-sm">
        Интернет-магазин и розница
      </TabsContent>
    </Tabs>
  );
}
