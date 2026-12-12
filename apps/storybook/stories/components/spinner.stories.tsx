import { Button, Spinner } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Spinner",
  id: "компоненты-обратная-связь-spinner",
  component: Spinner,
  parameters: { docs: { description: { component: "Индикатор неопределённой загрузки. Для короткой задачи подходит внутри кнопки.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, Spinner } from "@ebobo/ui";


export function Example() {
  return (
    <Button disabled><Spinner aria-label="Загрузка" />Собираем отчёт</Button>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Button disabled><Spinner aria-label="Загрузка" />Собираем отчёт</Button>
  ),
};
