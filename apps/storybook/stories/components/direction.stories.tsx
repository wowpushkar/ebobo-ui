import { DirectionProvider, Tabs, TabsContent, TabsList, TabsTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Direction",
  component: DirectionProvider,
  parameters: { docs: {
    description: { component: "Задаёт направление для примитивов. Укажи dir на контейнере, чтобы CSS и текст тоже использовали это направление." },
    story: { height: "250px" },
  } },
} satisfies Meta;
export default meta;

export const Example: StoryObj = {
  name: "Пример",
  render: () => (
    <DirectionProvider dir="rtl">
      <div dir="rtl" className="max-w-sm rounded-lg border p-3">
        <Tabs defaultValue="overview">
          <TabsList aria-label="Разделы справа налево">
            <TabsTrigger value="overview">نظرة عامة</TabsTrigger><TabsTrigger value="orders">الطلبات</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="p-2 text-sm">ملخص المبيعات</TabsContent>
          <TabsContent value="orders" className="p-2 text-sm">الطلبات الحديثة</TabsContent>
        </Tabs>
      </div>
    </DirectionProvider>
  ),
};
