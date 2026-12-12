import { Label, RadioGroup, RadioGroupItem } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/RadioGroup",
  id: "компоненты-формы-radiogroup",
  component: RadioGroup,
  parameters: { docs: { description: { component: "Выбор одного варианта из постоянно видимой группы.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Label, RadioGroup, RadioGroupItem } from "@ebobo/ui";


export function Example() {
  return (
    <RadioGroup aria-label="Формат экспорта" defaultValue="csv">
      <Label><RadioGroupItem value="csv" />CSV</Label><Label><RadioGroupItem value="json" />JSON</Label>
    </RadioGroup>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <RadioGroup aria-label="Формат экспорта" defaultValue="csv">
      <Label><RadioGroupItem value="csv" />CSV</Label><Label><RadioGroupItem value="json" />JSON</Label>
    </RadioGroup>
  ),
};
