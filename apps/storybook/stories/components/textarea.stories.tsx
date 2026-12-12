import { Label, Textarea } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Textarea",
  id: "компоненты-формы-textarea",
  component: Textarea,
  parameters: { docs: { description: { component: "Многострочное поле. Используй rows для стартовой высоты и maxLength при ограничении длины.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Label, Textarea } from "@ebobo/ui";


export function Example() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="example-note">Комментарий</Label>
      <Textarea id="example-note" rows={3} maxLength={200} placeholder="Уточни детали заказа" />
    </div>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="example-note">Комментарий</Label>
      <Textarea id="example-note" rows={3} maxLength={200} placeholder="Уточни детали заказа" />
    </div>
  ),
};
