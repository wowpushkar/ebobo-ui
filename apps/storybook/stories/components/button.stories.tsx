import { Button } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Button",
  id: "компоненты-формы-button",
  component: Button,
  parameters: { docs: { description: { component: "Кнопка действия. `variant` меняет визуальный приоритет, `size` — высоту. Используй `asChild` со ссылкой для переходов.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button } from "@ebobo/ui";


export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Сохранить</Button><Button variant="outline">Отмена</Button>
      <Button variant="destructive">Удалить</Button><Button variant="link" asChild><a href="#details">Подробнее</a></Button>
    </div>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Сохранить</Button><Button variant="outline">Отмена</Button>
      <Button variant="destructive">Удалить</Button><Button variant="link" asChild><a href="#details">Подробнее</a></Button>
    </div>
  ),
};

export const Playground: StoryObj<typeof meta> = {
  name: "Props",
  args: { children: "Сохранить", variant: "default", size: "default", disabled: false },
  parameters: { docs: { source: { code: undefined } } },
  argTypes: {
    variant: { control: "select", options: ["default", "outline", "secondary", "ghost", "destructive", "link"] },
    size: { control: "select", options: ["xs", "sm", "default", "lg", "icon-xs", "icon-sm", "icon", "icon-lg"] },
    disabled: { control: "boolean" },
  },
};
