import { Alert, AlertDescription, AlertTitle } from "@ebobo/ui";
import { Info } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Alert",
  id: "компоненты-обратная-связь-alert",
  component: Alert,
  parameters: { docs: { description: { component: "Сообщение внутри интерфейса. variant=destructive выделяет ошибку, требующую внимания.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Alert, AlertDescription, AlertTitle } from "@ebobo/ui";
import { Info } from "lucide-react";

export function Example() {
  return (
    <Alert className="max-w-md"><Info /><AlertTitle>Данные обновлены</AlertTitle><AlertDescription>В отчёт включены последние заказы.</AlertDescription></Alert>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Alert className="max-w-md"><Info /><AlertTitle>Данные обновлены</AlertTitle><AlertDescription>В отчёт включены последние заказы.</AlertDescription></Alert>
  ),
};
