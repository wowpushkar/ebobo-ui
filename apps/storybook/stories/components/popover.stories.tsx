import { Button, Checkbox, Label, Popover, PopoverContent, PopoverTrigger } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Popover",
  id: "компоненты-всплывающие-элементы-popover",
  component: Popover,
  parameters: { docs: { description: { component: "Небольшая немодальная панель рядом с триггером. Подходит для фильтров и коротких настроек.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, Checkbox, Label, Popover, PopoverContent, PopoverTrigger } from "@ebobo/ui";


export function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild><Button variant="outline">Каналы</Button></PopoverTrigger>
      <PopoverContent align="start" className="grid gap-3">
        <Label><Checkbox defaultChecked />Розница</Label><Label><Checkbox />Партнёры</Label>
      </PopoverContent>
    </Popover>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Popover>
      <PopoverTrigger asChild><Button variant="outline">Каналы</Button></PopoverTrigger>
      <PopoverContent align="start" className="grid gap-3">
        <Label><Checkbox defaultChecked />Розница</Label><Label><Checkbox />Партнёры</Label>
      </PopoverContent>
    </Popover>
  ),
};
