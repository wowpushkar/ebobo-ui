import { Kbd, KbdGroup } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Kbd",
  id: "компоненты-данные-kbd",
  component: Kbd,
  parameters: { docs: { description: { component: "Встроенная подпись клавиши или сочетания.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Kbd, KbdGroup } from "@ebobo/ui";


export function Example() {
  return (
    <div className="flex items-center gap-2 text-sm">Быстрый поиск <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup></div>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="flex items-center gap-2 text-sm">Быстрый поиск <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup></div>
  ),
};
