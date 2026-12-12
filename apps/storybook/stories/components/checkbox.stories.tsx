import { Checkbox, Label } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Checkbox",
  id: "компоненты-формы-checkbox",
  component: Checkbox,
  parameters: { docs: { description: { component: "Независимый выбор. Поддерживает checked, disabled и промежуточное состояние indeterminate.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Checkbox, Label } from "@ebobo/ui";


export function Example() {
  return (
    <div className="flex flex-wrap gap-4">
      <Label><Checkbox defaultChecked />Выполнены</Label><Label><Checkbox />В работе</Label>
      <Label><Checkbox checked="indeterminate" />Часть заказов</Label>
    </div>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Label><Checkbox defaultChecked />Выполнены</Label><Label><Checkbox />В работе</Label>
      <Label><Checkbox checked="indeterminate" />Часть заказов</Label>
    </div>
  ),
};
