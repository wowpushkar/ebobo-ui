import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, Button } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/AlertDialog",
  id: "компоненты-всплывающие-элементы-alertdialog",
  component: AlertDialog,
  parameters: { docs: { description: { component: "Подтверждение важного или необратимого действия. Предлагай ясную отмену и действие с явным названием.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, Button } from "@ebobo/ui";


export function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button variant="outline">Отменить заказ</Button></AlertDialogTrigger>
      <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Отменить заказ?</AlertDialogTitle>
        <AlertDialogDescription>Заказ получит статус «Отменён».</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>Вернуться</AlertDialogCancel><AlertDialogAction>Отменить заказ</AlertDialogAction></AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
` }, story: { height: "330px" } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button variant="outline">Отменить заказ</Button></AlertDialogTrigger>
      <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Отменить заказ?</AlertDialogTitle>
        <AlertDialogDescription>Заказ получит статус «Отменён».</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>Вернуться</AlertDialogCancel><AlertDialogAction>Отменить заказ</AlertDialogAction></AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};
