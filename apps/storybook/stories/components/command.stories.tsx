import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Command",
  id: "компоненты-навигация-command",
  component: Command,
  parameters: { docs: { description: { component: "Набор команд со встроенным поиском и выбором с клавиатуры.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@ebobo/ui";


export function Example() {
  return (
    <Command className="w-full max-w-xs rounded-lg border">
      <CommandInput aria-label="Поиск команды" placeholder="Найди действие" />
      <CommandList><CommandEmpty>Подходящих действий нет</CommandEmpty>
        <CommandItem>Открыть заказы</CommandItem><CommandItem>Новый отчёт</CommandItem><CommandItem>Настройки</CommandItem>
      </CommandList>
    </Command>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Command className="w-full max-w-xs rounded-lg border">
      <CommandInput aria-label="Поиск команды" placeholder="Найди действие" />
      <CommandList><CommandEmpty>Подходящих действий нет</CommandEmpty>
        <CommandItem>Открыть заказы</CommandItem><CommandItem>Новый отчёт</CommandItem><CommandItem>Настройки</CommandItem>
      </CommandList>
    </Command>
  ),
};
