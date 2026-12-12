import { NativeSelect, NativeSelectOption } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/NativeSelect",
  id: "компоненты-формы-nativeselect",
  component: NativeSelect,
  parameters: { docs: { description: { component: "Выбор через системное меню браузера. Поддерживает стандартные атрибуты HTML select.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { NativeSelect, NativeSelectOption } from "@ebobo/ui";


export function Example() {
  return (
    <NativeSelect aria-label="Канал заказов" defaultValue="store">
      <NativeSelectOption value="store">Интернет-магазин</NativeSelectOption>
      <NativeSelectOption value="retail">Розница</NativeSelectOption>
    </NativeSelect>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <NativeSelect aria-label="Канал заказов" defaultValue="store">
      <NativeSelectOption value="store">Интернет-магазин</NativeSelectOption>
      <NativeSelectOption value="retail">Розница</NativeSelectOption>
    </NativeSelect>
  ),
};
