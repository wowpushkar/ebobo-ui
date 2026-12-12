import { Label, Switch } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Switch",
  id: "компоненты-формы-switch",
  component: Switch,
  parameters: { docs: { description: { component: "Включает настройку сразу после изменения. Подпись объясняет действие.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Label, Switch } from "@ebobo/ui";


export function Example() {
  return (
    <Label htmlFor="compare-switch"><Switch id="compare-switch" defaultChecked />Сравнить с прошлым периодом</Label>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Label htmlFor="compare-switch"><Switch id="compare-switch" defaultChecked />Сравнить с прошлым периодом</Label>
  ),
};
