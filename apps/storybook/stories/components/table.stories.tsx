import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Table",
  id: "компоненты-данные-table",
  component: Table,
  parameters: { docs: { description: { component: "Табличная разметка с горизонтальной прокруткой. Сортировку, пагинацию и состояние строк настраивает приложение.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@ebobo/ui";


export function Example() {
  return (
    <div className="max-w-lg rounded-lg border"><Table>
      <TableHeader><TableRow><TableHead>Заказ</TableHead><TableHead>Статус</TableHead><TableHead className="text-right">Сумма</TableHead></TableRow></TableHeader>
      <TableBody><TableRow><TableCell>№ 1024</TableCell><TableCell>В работе</TableCell><TableCell className="text-right">12 000 ₽</TableCell></TableRow>
        <TableRow><TableCell>№ 1025</TableCell><TableCell>Выполнен</TableCell><TableCell className="text-right">8 500 ₽</TableCell></TableRow></TableBody>
    </Table></div>
  );
}
` } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <div className="max-w-lg rounded-lg border"><Table>
      <TableHeader><TableRow><TableHead>Заказ</TableHead><TableHead>Статус</TableHead><TableHead className="text-right">Сумма</TableHead></TableRow></TableHeader>
      <TableBody><TableRow><TableCell>№ 1024</TableCell><TableCell>В работе</TableCell><TableCell className="text-right">12 000 ₽</TableCell></TableRow>
        <TableRow><TableCell>№ 1025</TableCell><TableCell>Выполнен</TableCell><TableCell className="text-right">8 500 ₽</TableCell></TableRow></TableBody>
    </Table></div>
  ),
};
