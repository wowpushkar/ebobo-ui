import { DirectionProvider, Tabs, TabsContent, TabsList, TabsTrigger } from "@ebobo/ui";

export default function Example() {
  return (
    <DirectionProvider dir="rtl">
      <div dir="rtl" className="max-w-sm rounded-lg border p-3">
        <Tabs defaultValue="overview">
          <TabsList aria-label="Разделы справа налево">
            <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
            <TabsTrigger value="orders">الطلبات</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="p-2 text-sm">
            ملخص المبيعات
          </TabsContent>
          <TabsContent value="orders" className="p-2 text-sm">
            الطلبات الحديثة
          </TabsContent>
        </Tabs>
      </div>
    </DirectionProvider>
  );
}
