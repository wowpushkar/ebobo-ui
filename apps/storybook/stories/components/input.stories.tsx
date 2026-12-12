import { Input, Label } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Input",
  id: "компоненты-формы-input",
  component: Input,
  parameters: { docs: { description: { component: "Однострочное поле. Передай ему связанный Label, а для ошибок используй aria-invalid.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Input, Label } from "@ebobo/ui";


export function Example() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="example-email">Рабочая почта</Label>
      <Input id="example-email" type="email" placeholder="name@example.org" autoComplete="email" />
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
      <Label htmlFor="example-email">Рабочая почта</Label>
      <Input id="example-email" type="email" placeholder="name@example.org" autoComplete="email" />
    </div>
  ),
};
