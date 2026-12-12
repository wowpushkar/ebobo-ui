import { Skeleton } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Skeleton",
  id: "компоненты-обратная-связь-skeleton",
  component: Skeleton,
  parameters: { docs: { description: { component: "Заполнитель на время загрузки. Повторяет размеры будущего содержимого.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Skeleton } from "@ebobo/ui";


export function Example() {
  return (
    <div className="flex items-center gap-3" aria-label="Загрузка профиля" role="status">
      <Skeleton className="size-10 rounded-full" /><div className="grid gap-2"><Skeleton className="h-4 w-36" /><Skeleton className="h-3 w-24" /></div>
    </div>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="flex items-center gap-3" aria-label="Загрузка профиля" role="status">
      <Skeleton className="size-10 rounded-full" /><div className="grid gap-2"><Skeleton className="h-4 w-36" /><Skeleton className="h-3 w-24" /></div>
    </div>
  ),
};
