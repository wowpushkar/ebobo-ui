import { ToggleGroup, ToggleGroupItem } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/ToggleGroup",
  id: "компоненты-формы-togglegroup",
  component: ToggleGroup,
  parameters: { docs: { description: { component: "Группа нажимаемых кнопок. type определяет одиночный или множественный выбор.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { ToggleGroup, ToggleGroupItem } from "@ebobo/ui";


export function Example() {
  return (
    <ToggleGroup type="single" variant="outline" defaultValue="revenue" aria-label="Метрика">
      <ToggleGroupItem value="revenue">Выручка</ToggleGroupItem><ToggleGroupItem value="orders">Заказы</ToggleGroupItem>
    </ToggleGroup>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj = {
  name: "Пример",
  render: () => (
    <ToggleGroup type="single" variant="outline" defaultValue="revenue" aria-label="Метрика">
      <ToggleGroupItem value="revenue">Выручка</ToggleGroupItem><ToggleGroupItem value="orders">Заказы</ToggleGroupItem>
    </ToggleGroup>
  ),
};
