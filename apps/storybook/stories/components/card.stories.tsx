import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Card",
  id: "компоненты-компоновка-card",
  component: Card,
  parameters: { docs: { description: { component: "Контейнер для одного показателя или блока действий. CardHeader, CardContent и CardFooter задают структуру.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@ebobo/ui";


export function Example() {
  return (
    <Card className="max-w-sm"><CardHeader><CardTitle>Выручка</CardTitle><CardDescription>Последние 30 дней</CardDescription></CardHeader>
      <CardContent><strong className="text-2xl tabular-nums">692 180 ₽</strong></CardContent>
      <CardFooter><Button variant="outline" size="sm">Открыть отчёт</Button></CardFooter></Card>
  );
}
` }, story: { height: "290px" } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Card className="max-w-sm"><CardHeader><CardTitle>Выручка</CardTitle><CardDescription>Последние 30 дней</CardDescription></CardHeader>
      <CardContent><strong className="text-2xl tabular-nums">692 180 ₽</strong></CardContent>
      <CardFooter><Button variant="outline" size="sm">Открыть отчёт</Button></CardFooter></Card>
  ),
};
