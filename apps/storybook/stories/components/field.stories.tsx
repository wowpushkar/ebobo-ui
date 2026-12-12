import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Field",
  id: "компоненты-формы-field",
  component: Field,
  parameters: { docs: { description: { component: "Оформляет подпись, описание и ошибку поля. Свяжи подсказки с контролом через aria-describedby.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@ebobo/ui";


export function Example() {
  return (
    <Field data-invalid className="max-w-sm">
      <FieldLabel htmlFor="field-amount">Сумма, ₽</FieldLabel>
      <Input id="field-amount" type="number" defaultValue={-4} aria-invalid aria-describedby="field-help field-error" />
      <FieldDescription id="field-help">Укажи сумму в рублях.</FieldDescription>
      <FieldError id="field-error">Сумма должна быть больше нуля.</FieldError>
    </Field>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Field data-invalid className="max-w-sm">
      <FieldLabel htmlFor="field-amount">Сумма, ₽</FieldLabel>
      <Input id="field-amount" type="number" defaultValue={-4} aria-invalid aria-describedby="field-help field-error" />
      <FieldDescription id="field-help">Укажи сумму в рублях.</FieldDescription>
      <FieldError id="field-error">Сумма должна быть больше нуля.</FieldError>
    </Field>
  ),
};
