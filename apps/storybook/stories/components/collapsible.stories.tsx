import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Collapsible",
  id: "компоненты-компоновка-collapsible",
  component: Collapsible,
  parameters: { docs: { description: { component: "Сворачивает один независимый блок. CollapsibleTrigger переключает содержимое.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@ebobo/ui";


export function Example() {
  return (
    <Collapsible className="grid max-w-xs gap-2">
      <CollapsibleTrigger asChild><Button variant="outline">Детали заказа</Button></CollapsibleTrigger>
      <CollapsibleContent className="rounded-lg border p-3 text-sm">Интернет-магазин · 12 000 ₽</CollapsibleContent>
    </Collapsible>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Collapsible className="grid max-w-xs gap-2">
      <CollapsibleTrigger asChild><Button variant="outline">Детали заказа</Button></CollapsibleTrigger>
      <CollapsibleContent className="rounded-lg border p-3 text-sm">Интернет-магазин · 12 000 ₽</CollapsibleContent>
    </Collapsible>
  ),
};
