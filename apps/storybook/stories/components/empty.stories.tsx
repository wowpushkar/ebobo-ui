import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@ebobo/ui";
import { Inbox } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Empty",
  id: "компоненты-обратная-связь-empty",
  component: Empty,
  parameters: { docs: { description: { component: "Пустое состояние с заголовком, причиной и следующим действием.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@ebobo/ui";
import { Inbox } from "lucide-react";

export function Example() {
  return (
    <Empty className="max-w-md border"><EmptyHeader><EmptyMedia variant="icon"><Inbox /></EmptyMedia>
      <EmptyTitle>Заказы не найдены</EmptyTitle><EmptyDescription>Попробуй изменить фильтры.</EmptyDescription></EmptyHeader>
      <EmptyContent><Button variant="outline">Сбросить фильтры</Button></EmptyContent></Empty>
  );
}
` }, story: { height: "330px" } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Empty className="max-w-md border"><EmptyHeader><EmptyMedia variant="icon"><Inbox /></EmptyMedia>
      <EmptyTitle>Заказы не найдены</EmptyTitle><EmptyDescription>Попробуй изменить фильтры.</EmptyDescription></EmptyHeader>
      <EmptyContent><Button variant="outline">Сбросить фильтры</Button></EmptyContent></Empty>
  ),
};
