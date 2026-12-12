import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Input, Label } from "@ebobo/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Компоненты/Dialog",
  id: "компоненты-всплывающие-элементы-dialog",
  component: Dialog,
  parameters: { docs: { description: { component: "Модальная панель для сфокусированной задачи. DialogTitle и DialogDescription задают заголовок и пояснение для скринридера.\n\nИмпорт из `@ebobo/ui`." }, source: { code: `
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Input, Label } from "@ebobo/ui";


export function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button>Редактировать</Button></DialogTrigger>
      <DialogContent><DialogHeader><DialogTitle>Название отчёта</DialogTitle><DialogDescription>Измени название перед выгрузкой.</DialogDescription></DialogHeader>
        <div className="grid gap-2"><Label htmlFor="dialog-name">Название</Label><Input id="dialog-name" defaultValue="Сводка продаж" /></div>
        <DialogFooter><DialogClose asChild><Button>Готово</Button></DialogClose></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
` }, story: { height: "350px" } } },
} satisfies Meta;
export default meta;

export const Example: StoryObj<typeof meta> = {
  name: "Пример",
  render: () => (
    <Dialog>
      <DialogTrigger asChild><Button>Редактировать</Button></DialogTrigger>
      <DialogContent><DialogHeader><DialogTitle>Название отчёта</DialogTitle><DialogDescription>Измени название перед выгрузкой.</DialogDescription></DialogHeader>
        <div className="grid gap-2"><Label htmlFor="dialog-name">Название</Label><Input id="dialog-name" defaultValue="Сводка продаж" /></div>
        <DialogFooter><DialogClose asChild><Button>Готово</Button></DialogClose></DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
