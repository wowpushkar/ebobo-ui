import { Separator } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Separator",
  id: "компоненты-компоновка-separator",
  component: Separator,
  parameters: { docs: { description: { component: "Разделяет связанные элементы. Поддерживает горизонтальное и вертикальное направление.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Separator } from "@ebobo/ui";


export function Example() {
  return (
    <div className="flex h-8 items-center gap-3 text-sm">Заказы<Separator orientation="vertical" />Отчёты</div>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="flex h-8 items-center gap-3 text-sm">Заказы<Separator orientation="vertical" />Отчёты</div>
  ),
};
