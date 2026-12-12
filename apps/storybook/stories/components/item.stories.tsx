import { Button, Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Item",
  id: "компоненты-данные-item",
  component: Item,
  parameters: { docs: { description: { component: "Строка с заголовком, описанием и действиями. ItemGroup группирует несколько записей.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@ebobo/ui";


export function Example() {
  return (
    <ItemGroup className="max-w-md">
      <Item variant="outline"><ItemContent><ItemTitle>Ежемесячный отчёт</ItemTitle><ItemDescription>Отдел операций</ItemDescription></ItemContent>
        <ItemActions><Button size="sm" variant="outline">Открыть</Button></ItemActions></Item>
    </ItemGroup>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <ItemGroup className="max-w-md">
      <Item variant="outline"><ItemContent><ItemTitle>Ежемесячный отчёт</ItemTitle><ItemDescription>Отдел операций</ItemDescription></ItemContent>
        <ItemActions><Button size="sm" variant="outline">Открыть</Button></ItemActions></Item>
    </ItemGroup>
  ),
};
