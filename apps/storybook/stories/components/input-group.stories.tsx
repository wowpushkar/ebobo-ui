import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/InputGroup",
  id: "компоненты-формы-inputgroup",
  component: InputGroup,
  parameters: { docs: { description: { component: "Поле со встроенным префиксом, единицей измерения или действием.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@ebobo/ui";


export function Example() {
  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput type="number" min={0} placeholder="0" aria-label="Бюджет" />
      <InputGroupAddon align="inline-end"><InputGroupText>₽</InputGroupText></InputGroupAddon>
    </InputGroup>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <InputGroup className="max-w-sm">
      <InputGroupInput type="number" min={0} placeholder="0" aria-label="Бюджет" />
      <InputGroupAddon align="inline-end"><InputGroupText>₽</InputGroupText></InputGroupAddon>
    </InputGroup>
  ),
};
