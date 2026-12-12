import { ScrollArea } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/ScrollArea",
  id: "компоненты-компоновка-scrollarea",
  component: ScrollArea,
  parameters: { docs: { description: { component: "Область внутренней прокрутки. Ограничь высоту контейнера; содержимое сохранит нативную прокрутку.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { ScrollArea } from "@ebobo/ui";


export function Example() {
  return (
    <ScrollArea className="h-36 w-56 rounded-lg border"><ul className="grid gap-2 p-3 text-sm">
      {Array.from({ length: 10 }, (_, index) => <li key={index}>Заказ № {1024 + index}</li>)}
    </ul></ScrollArea>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <ScrollArea className="h-36 w-56 rounded-lg border"><ul className="grid gap-2 p-3 text-sm">
      {Array.from({ length: 10 }, (_, index) => <li key={index}>Заказ № {1024 + index}</li>)}
    </ul></ScrollArea>
  ),
};
