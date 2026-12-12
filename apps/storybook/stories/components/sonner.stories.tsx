import { Button, Toaster } from "@ebobo/ui";
import { toast } from "sonner";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Toaster",
  id: "компоненты-обратная-связь-toaster",
  component: Toaster,
  parameters: { docs: { description: { component: "Уведомления о результате действия. Один Toaster на приложение, сообщения отправляются вызовом toast.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, Toaster } from "@ebobo/ui";
import { toast } from "sonner";

export function Example() {
  return (
    <>
      <Button onClick={() => toast.success("Отчёт скачан")}>Показать уведомление</Button>
      <Toaster position="bottom-left" />
    </>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <>
      <Button onClick={() => toast.success("Отчёт скачан")}>Показать уведомление</Button>
      <Toaster position="bottom-left" />
    </>
  ),
};
