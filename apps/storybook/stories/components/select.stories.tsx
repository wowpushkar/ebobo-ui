import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Select",
  id: "компоненты-формы-select",
  component: Select,
  parameters: { docs: { description: { component: "Выбор одного значения из короткого списка. Управляй выбором через value и onValueChange.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ebobo/ui";


export function Example() {
  return (
    <Select defaultValue="week">
      <SelectTrigger aria-label="Период" className="w-44"><SelectValue /></SelectTrigger>
      <SelectContent><SelectItem value="week">Неделя</SelectItem><SelectItem value="month">Месяц</SelectItem><SelectItem value="quarter">Квартал</SelectItem></SelectContent>
    </Select>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Select defaultValue="week">
      <SelectTrigger aria-label="Период" className="w-44"><SelectValue /></SelectTrigger>
      <SelectContent><SelectItem value="week">Неделя</SelectItem><SelectItem value="month">Месяц</SelectItem><SelectItem value="quarter">Квартал</SelectItem></SelectContent>
    </Select>
  ),
};
