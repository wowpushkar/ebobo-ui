import { Button, Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Sheet",
  id: "компоненты-всплывающие-элементы-sheet",
  component: Sheet,
  parameters: { docs: { description: { component: "Выдвижная панель с модальным фокусом. side определяет сторону появления.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@ebobo/ui";


export function Example() {
  return (
    <Sheet>
      <SheetTrigger asChild><Button variant="outline">Открыть заказ</Button></SheetTrigger>
      <SheetContent><SheetHeader><SheetTitle>Заказ № 1024</SheetTitle><SheetDescription>В работе · Интернет-магазин</SheetDescription></SheetHeader>
        <p className="px-4 text-sm">Сумма заказа · 12 000 ₽</p>
      </SheetContent>
    </Sheet>
  );
}
` }, story: { height: "350px" } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Sheet>
      <SheetTrigger asChild><Button variant="outline">Открыть заказ</Button></SheetTrigger>
      <SheetContent><SheetHeader><SheetTitle>Заказ № 1024</SheetTitle><SheetDescription>В работе · Интернет-магазин</SheetDescription></SheetHeader>
        <p className="px-4 text-sm">Сумма заказа · 12 000 ₽</p>
      </SheetContent>
    </Sheet>
  ),
};
