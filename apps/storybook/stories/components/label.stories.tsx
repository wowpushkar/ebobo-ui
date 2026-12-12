import { Input, Label } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Label",
  id: "компоненты-формы-label",
  component: Label,
  parameters: { docs: { description: { component: "Подпись связывается с id поля через htmlFor. Клик по подписи фокусирует поле.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Input, Label } from "@ebobo/ui";


export function Example() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="example-company">Компания</Label><Input id="example-company" placeholder="Название" />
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
      <Label htmlFor="example-company">Компания</Label><Input id="example-company" placeholder="Название" />
    </div>
  ),
};
