import { Badge } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Badge",
  id: "компоненты-обратная-связь-badge",
  component: Badge,
  parameters: { docs: { description: { component: "Короткая текстовая метка для статуса, категории или количества.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Badge } from "@ebobo/ui";


export function Example() {
  return (
    <div className="flex flex-wrap gap-2"><Badge>В работе</Badge><Badge variant="secondary">Новый</Badge>
      <Badge variant="outline">Выполнен</Badge><Badge variant="destructive">Отменён</Badge></div>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="flex flex-wrap gap-2"><Badge>В работе</Badge><Badge variant="secondary">Новый</Badge>
      <Badge variant="outline">Выполнен</Badge><Badge variant="destructive">Отменён</Badge></div>
  ),
};
