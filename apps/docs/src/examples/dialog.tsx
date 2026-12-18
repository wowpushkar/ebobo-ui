import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "@ebobo/ui";

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Редактировать</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Название отчёта</DialogTitle>
          <DialogDescription>Измени название перед выгрузкой.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="dialog-name">Название</Label>
          <Input id="dialog-name" defaultValue="Сводка продаж" />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Готово</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
