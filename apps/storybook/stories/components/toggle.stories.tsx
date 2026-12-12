import { Toggle } from "@ebobo/ui";
import { Pin } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Toggle",
  id: "компоненты-формы-toggle",
  component: Toggle,
  parameters: { docs: { description: { component: "Кнопка с нажимаемым состоянием. Используй aria-label для кнопки с одной иконкой.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Toggle } from "@ebobo/ui";
import { Pin } from "lucide-react";

export function Example() {
  return (
    <Toggle variant="outline" aria-label="Закрепить"><Pin />Закрепить</Toggle>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Toggle variant="outline" aria-label="Закрепить"><Pin />Закрепить</Toggle>
  ),
};
