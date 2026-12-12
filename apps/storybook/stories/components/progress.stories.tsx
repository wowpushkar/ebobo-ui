import { Progress } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Progress",
  id: "компоненты-обратная-связь-progress",
  component: Progress,
  parameters: { docs: { description: { component: "Определённый прогресс выполнения. По умолчанию value находится в диапазоне от 0 до 100.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Progress } from "@ebobo/ui";


export function Example() {
  return (
    <div className="grid max-w-sm gap-2"><span className="text-sm">Выгрузка отчёта · 68%</span>
      <Progress value={68} aria-label="Выгрузка отчёта" /></div>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="grid max-w-sm gap-2"><span className="text-sm">Выгрузка отчёта · 68%</span>
      <Progress value={68} aria-label="Выгрузка отчёта" /></div>
  ),
};
