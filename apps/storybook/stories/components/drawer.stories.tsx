import { Button, Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Drawer",
  id: "компоненты-всплывающие-элементы-drawer",
  component: Drawer,
  parameters: { docs: { description: { component: "Выдвижная панель со свайпом. Подходит для коротких действий на мобильном экране.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@ebobo/ui";


export function Example() {
  return (
    <Drawer>
      <DrawerTrigger asChild><Button variant="outline">Варианты выгрузки</Button></DrawerTrigger>
      <DrawerContent><DrawerHeader><DrawerTitle>Скачать отчёт</DrawerTitle><DrawerDescription>Выбери формат файла.</DrawerDescription></DrawerHeader>
        <DrawerFooter><DrawerClose asChild><Button>CSV</Button></DrawerClose><DrawerClose asChild><Button variant="outline">JSON</Button></DrawerClose></DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
` }, story: { height: "380px" } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Drawer>
      <DrawerTrigger asChild><Button variant="outline">Варианты выгрузки</Button></DrawerTrigger>
      <DrawerContent><DrawerHeader><DrawerTitle>Скачать отчёт</DrawerTitle><DrawerDescription>Выбери формат файла.</DrawerDescription></DrawerHeader>
        <DrawerFooter><DrawerClose asChild><Button>CSV</Button></DrawerClose><DrawerClose asChild><Button variant="outline">JSON</Button></DrawerClose></DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
};
